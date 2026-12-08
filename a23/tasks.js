const tasks = ["Leer el enunciado", "Hacer la práctica", "Repasar apuntes"]

function showTasks(title) {
  console.log(`${title} (${tasks.length} tareas):`)
  for (const task of tasks) {
    console.log(`  - ${task}`)
  }
}

function removeTask(fromEnd) {
  if (tasks.length === 0) {
    console.log("No hay tareas que eliminar.")
    return
  }
  const removedTask = fromEnd ? tasks.pop() : tasks.shift()
  console.log(`Eliminada ${fromEnd ? "del final" : "del principio"}: ${removedTask}`)
}

showTasks("Lista inicial")

tasks.push("Subir al repositorio")
showTasks("Tras push")

tasks.unshift("Crear la carpeta")
showTasks("Tras unshift")

removeTask(true)
removeTask(false)

console.log(`Quedan ${tasks.length} tareas.`)
showTasks("Tareas pendientes")
