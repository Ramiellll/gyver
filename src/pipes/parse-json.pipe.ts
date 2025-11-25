import { PipeTransform, Injectable, BadRequestException } from '@nestjs/common';

@Injectable()
export class ParseJsonPipe implements PipeTransform {
  transform(value: any) {
    if (!value) {
      throw new BadRequestException('Missing metadata field');
    }

    if (typeof value === 'object') return value; // already parsed

    try {
      return JSON.parse(value);
    } catch (err) {
      throw new BadRequestException('metadata is not valid JSON');
    }
  }
}
