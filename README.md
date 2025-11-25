## OpenAI

- Set `OPENAI_API_KEY`
MacOS/Linux

```bash
export OPENAI_API_KEY="your_api_key_here"
```
Windows
```powershell
setx OPENAI_API_KEY "your_api_key_here"
```

## Installation

```bash
$ npm install
```

## Running the app

```bash
# development
$ npm run start

# watch mode
$ npm run start:dev

# production mode
$ npm run start:prod
```

## Test

```bash
# unit tests
$ npm run test

# e2e tests
$ npm run test:e2e

# test coverage
$ npm run test:cov
```

## Support

Nest is an MIT-licensed open source project. It can grow thanks to the sponsors and support by the amazing backers. If you'd like to join them, please [read more here](https://docs.nestjs.com/support).

## Stay in touch

- Author - [Kamil Myśliwiec](https://kamilmysliwiec.com)
- Website - [https://nestjs.com](https://nestjs.com/)
- Twitter - [@nestframework](https://twitter.com/nestframework)

## License

Nest is [MIT licensed](LICENSE).

## Docker

Build
```bash
docker build -t gyver:latest .
```

Run
```bash
docker run -e OPENAI_API_KEY="sk-..." -p 3000:3000 gyver:latest
```

## How to try

Import Gyver.postman_collection.json to Postman or any other API client