import {
  BadRequestException,
  INestApplication,
  Logger,
  ValidationPipe,
} from "@nestjs/common";
import { NestFactory } from "@nestjs/core";
import { SwaggerModule, DocumentBuilder } from "@nestjs/swagger";
import { AppModule } from "./app.module.js";

export function setupApp(app: INestApplication) {
  app.useGlobalPipes(
    new ValidationPipe({
      transform: true,
      exceptionFactory: (errors) =>
        // just throw the error_code, need to add more error details for further approvement.
        new BadRequestException({
          successful: false,
          error_code: "INVALID_PAYLOAD",
          data: null,
        }),
    }),
  );
}

async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  setupApp(app);

  const config = new DocumentBuilder()
    .setTitle("Encrypt/descrypt API")
    .setDescription("This API is used to encrypt/descript data")
    .setVersion("1.0")
    .build();
  const documentFactory = () => SwaggerModule.createDocument(app, config);
  const docs = "api-docs";
  SwaggerModule.setup(docs, app, documentFactory);

  const port = process.env.PORT ?? 3000;

  await app.listen(process.env.PORT ?? 3000, "0.0.0.0");
  Logger.log(
    `Listening on ${port}. API docs: http://localhost:${port}/${docs}`,
    "Bootstrap",
  );
}
await bootstrap();
