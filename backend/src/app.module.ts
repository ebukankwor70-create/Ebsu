import { Module } from "@nestjs/common";
import { FacultiesController } from "./faculties/faculties.controller";
import { NewsController } from "./news/news.controller";
import { PrismaService } from "./prisma.service";

@Module({
  controllers: [FacultiesController, NewsController],
  providers: [PrismaService],
})
export class AppModule {}
