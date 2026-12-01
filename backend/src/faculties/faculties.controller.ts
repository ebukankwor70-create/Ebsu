import { Controller, Get } from "@nestjs/common";
import { PrismaService } from "../prisma.service";

@Controller("faculties")
export class FacultiesController {
  constructor(private readonly prisma: PrismaService) {}

  @Get()
  list() {
    return this.prisma.faculty.findMany({ orderBy: { name: "asc" } });
  }
}
