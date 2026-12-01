import { BadRequestException, Controller, Get, Query } from "@nestjs/common";
import { Level } from "@prisma/client";
import { PrismaService } from "../prisma.service";

@Controller("programmes")
export class ProgrammesController {
  constructor(private readonly prisma: PrismaService) {}

  @Get()
  list(@Query("level") level?: string) {
    if (level !== undefined && !Object.values(Level).includes(level as Level)) {
      throw new BadRequestException("level must be UNDERGRADUATE or POSTGRADUATE");
    }
    return this.prisma.programme.findMany({
      where: { level: level as Level | undefined },
      orderBy: [{ name: "asc" }, { level: "asc" }],
      include: { department: { include: { faculty: true } } },
    });
  }
}
