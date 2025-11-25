import {
  Controller,
  Post,
  UseInterceptors,
  UploadedFile,
  Body,
  HttpCode,
  HttpStatus,
  BadRequestException,
} from '@nestjs/common';
import { FileInterceptor } from '@nestjs/platform-express';
import { memoryStorage } from 'multer';
import { AppService } from './app.service';
import { ParseJsonPipe } from './pipes/parse-json.pipe';
import { MetadataDto } from './dto/metadata.dto';
import { plainToInstance } from 'class-transformer';
import { validateOrReject } from 'class-validator';
import {
  ApiConsumes,
  ApiBody,
  ApiOperation,
  ApiResponse,
  ApiTags,
} from '@nestjs/swagger';
import { ProcessResponseDto } from 'src/dto/process-response.dto';

const MAX_FILE_BYTES = 32 * 1024 * 1024; // 32 MB

@Controller()
@ApiTags('process')
export class AppController {
  constructor(private readonly appService: AppService) {}

  @Post('process')
  @HttpCode(HttpStatus.OK)
  @UseInterceptors(
    FileInterceptor('file', {
      storage: memoryStorage(),
      limits: { fileSize: MAX_FILE_BYTES },
      fileFilter: (req, file, cb) => {
        if (file.mimetype !== 'application/pdf') {
          return cb(
            new BadRequestException('Only PDF files are allowed'),
            false,
          );
        }
        cb(null, true);
      },
    }),
  )
  @ApiOperation({ summary: 'Send a PDF and metadata JSON to ChatGPT' })
  @ApiConsumes('multipart/form-data')
  @ApiBody({
    schema: {
      type: 'object',
      properties: {
        file: {
          type: 'string',
          format: 'binary',
        },
        metadata: {
          type: 'string',
          description: 'JSON string containing metadata',
          example:
            '{"first_name": "Mattia", "last_name": "Zarrelli", "telefono": "+393334445555", "anni_esperienza": "più di 20 anni",}',
        },
        conversation: {
          type: 'string',
          description: 'JSON string containing conversation',
          example:
            '{"messages": [ {"sender": "gyver", "text": "Vedo che hai più di 20 anni di esperienza. Su che tipo di impianti hai lavorato più spesso?"}, {"sender": "candidate", "text": "Eh guarda… di tutto un po’, soprattutto quadri BT e MT, a volte cabine MT/BT quando ero in cantiere"} ]}',
        },
      },
    },
  })
  @ApiResponse({
    status: 200,
    description: 'Risultato elaborazione AI',
    type: ProcessResponseDto,
  })
  async process(
    @UploadedFile() file: Express.Multer.File,
    @Body('metadata', ParseJsonPipe) metadataRaw: any,
    @Body('conversation', ParseJsonPipe) conversationRaw: any,
  ) {
    if (!file) throw new BadRequestException('pdf file is required');

    // Validate metadata shape (optional — adapt to your schema)
    const metadata = plainToInstance(MetadataDto, metadataRaw);
    const conversation = plainToInstance(MetadataDto, conversationRaw);
    try {
      await validateOrReject(metadata, { whitelist: true });
      await validateOrReject(conversation, { whitelist: true });
    } catch (errors) {
      throw new BadRequestException(errors);
    }

    return this.appService.process(file, metadataRaw, conversationRaw);
  }
}
