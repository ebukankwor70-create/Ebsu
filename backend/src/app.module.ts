import { Module } from "@nestjs/common";
import { FacultiesController } from "./faculties/faculties.controller";
import { HealthController } from "./health/health.controller";
import { ProgrammesController } from "./programmes/programmes.controller";
import { NewsController } from "./news/news.controller";
import { PrismaService } from "./prisma.service";

@Module({
  controllers: [FacultiesController, NewsController, ProgrammesController, HealthController],
  providers: [PrismaService],
})
export class AppModule {}
