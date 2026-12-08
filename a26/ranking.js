const participants = [
  { name: "Luis", score: 87 },
  { name: "Ana", score: 95 },
  { name: "Marta", score: 72 },
  { name: "Pablo", score: 91 },
  { name: "Eva", score: 64 },
  { name: "Iván", score: 80 },
]

function buildRanking(participantList) {
  return [...participantList]
    .sort((first, second) => second.score - first.score)
    .map((participant, index) => `${index + 1}. ${participant.name} - ${participant.score} puntos`)
}

const rankingLines = buildRanking(participants)

console.log(rankingLines.join("\n"))
console.log("Original sin modificar:", participants.map((participant) => participant.name).join(", "))
console.log("Ranking de lista vacía:", buildRanking([]))
