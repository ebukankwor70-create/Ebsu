// All content is invented sample text for a fictional university.
export const nav = [
  ["About", "/about"], ["Admissions", "/admissions"], ["Faculties", "/faculties"],
  ["News", "/#news"], ["Campus Life", "/#campus"], ["Contact", "#contact"],
] as const;

export const faculties = [
  ["Agriculture", "Crop science, animal science and agricultural economics."],
  ["Education", "Teacher training across arts and science subjects."],
  ["Engineering", "Civil, electrical and mechanical engineering."],
  ["Management Sciences", "Accounting, banking and business administration."],
  ["Science", "Computer science, biology, chemistry and physics."],
  ["Social Sciences", "Economics, sociology and political science."],
] as const;

export const news = [
  ["Sample announcement", "Orientation week schedule", "A placeholder story about welcoming new students."],
  ["Sample research", "Student teams present projects", "A placeholder story about research and innovation."],
  ["Sample event", "Library study skills workshop", "A placeholder story about an upcoming academic event."],
] as const;
