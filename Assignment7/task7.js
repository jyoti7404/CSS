const outputLines = [];
function logResult(label, value) {
const formattedValue = typeof value === "object" ? JSON.stringify(value, null, 2) : value;
  console.log(label, value);
  outputLines.push(`${label}\n${formattedValue}\n`);
 }

const students = [
  { studentId: 201, name: "Tanmay Bhatiya", marks: 85, attendancePercentage: 92 },
  { studentId: 202, name: "Ayushi singh", marks: 58, attendancePercentage: 78 },
  { studentId: 203, name: "Jyoti Bhatt", marks: 74, attendancePercentage: 88 },
  { studentId: 204, name: "Sonam Malik", marks: 91, attendancePercentage: 95 },
  { studentId: 205, name: "Karan Sharma", marks: 49, attendancePercentage: 70 }
];
  logResult("1. All Student Records:", students);


const studentId3 = students.find((student) => student.studentId === 203);
logResult("2. Student with ID 203 (find):", studentId3);

  
const studentNames = students.map((student) => student.name);
logResult("3. Student Names (map):", studentNames);


const highScorers = students.filter((student) => student.marks >= 60);
logResult("4. Students with Marks >= 60 (filter):", highScorers);

    
const nameAndMarksList = [];
  students.forEach((student) => {
const entry = `${student.name}: ${student.marks}`;
  nameAndMarksList.push(entry);
  console.log("5. Name & Marks:", entry);
 });
  outputLines.push(`5. Name and Marks of Each Student (forEach):\n${nameAndMarksList.join("\n")}\n`);

    
const totalMarks = students.reduce((sum, student) => sum + student.marks, 0);
logResult("6. Total Marks (reduce):", totalMarks);

    
const averageMarks = students.reduce((sum, student) => sum + student.marks, 0) / students.length;
logResult("7. Average Marks (reduce):", averageMarks);

  document.getElementById("output").textContent = outputLines.join("\n");