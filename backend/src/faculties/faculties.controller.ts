import { Controller, Get, NotFoundException, Param } from "@nestjs/common";
import { PrismaService } from "../prisma.service";

@Controller("faculties")
export class FacultiesController {
  constructor(private readonly prisma: PrismaService) {}

  @Get()
  list() {
    return this.prisma.faculty.findMany({ orderBy: { name: "asc" } });
  }

  @Get(":slug")
  async one(@Param("slug") slug: string) {
    const faculty = await this.prisma.faculty.findUnique({
      where: { slug },
      include: {
        departments: {
          orderBy: { name: "asc" },
          include: { programmes: { orderBy: [{ level: "asc" }, { name: "asc" }] } },
        },
      },
    });
    if (!faculty) throw new NotFoundException("Faculty not found");
    return faculty;
  }
}
