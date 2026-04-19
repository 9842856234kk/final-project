export const gradePoint = (m) => {
  if (m >= 90) return { grade: "A+", gp: 4.0 };
  if (m >= 80) return { grade: "A", gp: 3.6 };
  if (m >= 70) return { grade: "B+", gp: 3.2 };
  if (m >= 60) return { grade: "B", gp: 2.8 };
  if (m >= 50) return { grade: "C", gp: 2.4 };
  if (m >= 40) return { grade: "D", gp: 2.0 };
  return { grade: "F", gp: 0 };
};
