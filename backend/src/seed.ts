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
const departments: Record<string, string[]> = {
  Agriculture: ["Crop Science", "Animal Science"],
  Education: ["Arts Education", "Science Education"],
  Engineering: ["Civil Engineering", "Electrical Engineering"],
  "Management Sciences": ["Accounting", "Business Administration"],
  Science: ["Computer Science", "Biology"],
  "Social Sciences": ["Economics", "Sociology"],
};
const news = [
  ["Sample announcement", "Orientation week schedule", "A placeholder story about welcoming new students."],
  ["Sample research", "Student teams present projects", "A placeholder story about research and innovation."],
  ["Sample event", "Library study skills workshop", "A placeholder story about an upcoming academic event."],
];

async function main() {
  for (const [name, description] of faculties) {
    const slug = name.toLowerCase().replace(/ /g, "-");
    const faculty = await prisma.faculty.upsert({
      where: { slug }, update: { name, description }, create: { name, description, slug },
    });
    for (const subject of departments[name]) {
      const department = await prisma.department.upsert({
        where: { facultyId_name: { facultyId: faculty.id, name: subject } },
        update: {},
        create: { name: subject, facultyId: faculty.id },
      });
      for (const level of ["UNDERGRADUATE", "POSTGRADUATE"] as const) {
        const key = { departmentId: department.id, name: subject, level };
        await prisma.programme.upsert({ where: { departmentId_name_level: key }, update: {}, create: key });
      }
    }
  }
  for (const [category, title, summary] of news) {
    await prisma.news.upsert({ where: { title }, update: { category, summary }, create: { category, title, summary } });
  }
}

main().finally(() => prisma.$disconnect());
