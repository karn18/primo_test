import { Module } from "@nestjs/common";

import { DataController } from "./data/data.controller.ts";
import { DataService } from "./data/data.service.ts";
import { AesService } from "./data/aes.service.ts";

@Module({
  imports: [],
  controllers: [DataController],
  providers: [DataService, AesService],
})
export class AppModule {}
