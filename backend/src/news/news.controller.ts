import { Controller, Get, NotFoundException, Param, ParseIntPipe } from "@nestjs/common";
import { PrismaService } from "../prisma.service";

@Controller("news")
export class NewsController {
  constructor(private readonly prisma: PrismaService) {}

  @Get()
  list() {
    return this.prisma.news.findMany({ orderBy: { publishedAt: "desc" }, take: 20 });
  }

  @Get(":id")
  async one(@Param("id", ParseIntPipe) id: number) {
    const story = await this.prisma.news.findUnique({ where: { id } });
    if (!story) throw new NotFoundException("News story not found");
    return story;
  }
}
