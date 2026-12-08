const students = [
  { name: "Ana", grade: 8.5 },
  { name: "Luis", grade: 4 },
  { name: "Marta", grade: 10 },
  { name: "Pablo", grade: 6.25 },
  { name: "Eva", grade: 3.5 },
  { name: "Iván", grade: 7 },
]

const PASSING_GRADE = 5
const MIN_GRADE = 0
const MAX_GRADE = 10

const gradesSum = students.reduce((accumulatedSum, student) => accumulatedSum + student.grade, 0)
const averageGrade = students.length > 0 ? gradesSum / students.length : null
const passedStudents = students.filter((student) => student.grade >= PASSING_GRADE)
const studentNames = students.map((student) => student.name)
const hasPerfectGrade = students.some((student) => student.grade === MAX_GRADE)
const allGradesInRange = students.every((student) => student.grade >= MIN_GRADE && student.grade <= MAX_GRADE)
const highestGrade = students.reduce(
  (currentHighest, student) => (student.grade > currentHighest ? student.grade : currentHighest),
  -Infinity
)

console.log(`Nota media: ${averageGrade === null ? "sin datos" : averageGrade.toFixed(2)}`)
console.log("Aprobados:", passedStudents.map((student) => student.name).join(", "))
console.log("Nombres:", studentNames.join(", "))
console.log(`¿Alguien tiene un 10? ${hasPerfectGrade}`)
console.log(`¿Todas las notas están entre 0 y 10? ${allGradesInRange}`)
console.log(`Nota máxima: ${students.length > 0 ? highestGrade : "sin datos"}`)
console.log("Array original sin modificar:", students)

