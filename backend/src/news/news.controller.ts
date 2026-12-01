import { Controller, Get } from "@nestjs/common";
import { PrismaService } from "../prisma.service";

@Controller("news")
export class NewsController {
  constructor(private readonly prisma: PrismaService) {}

  @Get()
  list() {
    return this.prisma.news.findMany({ orderBy: { publishedAt: "desc" }, take: 20 });
  }
}
