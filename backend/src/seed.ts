import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

// Invented sample data for a fictional university.
const faculties = [
  ["Agriculture", "Crop science, animal science and agricultural economics."],
  ["Education", "Teacher training across arts and science subjects."],
  ["Engineering", "Civil, electrical and mechanical engineering."],
  ["Management Sciences", "Accounting, banking and business administration."],
  ["Science", "Computer science, biology, chemistry and physics."],
  ["Social Sciences", "Economics, sociology and political science."],
];
const news = [
  ["Sample announcement", "Orientation week schedule", "A placeholder story about welcoming new students."],
  ["Sample research", "Student teams present projects", "A placeholder story about research and innovation."],
  ["Sample event", "Library study skills workshop", "A placeholder story about an upcoming academic event."],
];

async function main() {
  for (const [name, description] of faculties) {
    await prisma.faculty.upsert({ where: { name }, update: { description }, create: { name, description } });
  }
  for (const [category, title, summary] of news) {
    await prisma.news.upsert({ where: { title }, update: { category, summary }, create: { category, title, summary } });
  }
}

main().finally(() => prisma.$disconnect());
