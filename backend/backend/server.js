const express = require("express")
const cors = require("cors")
const fs = require("fs")

const app = express()
app.use(cors())
app.use(express.json())

const DATA_FILE = "./tasks.json"

// 🧠 Load tasks from file
function loadTasks() {
  try {
    const data = fs.readFileSync(DATA_FILE, "utf-8")
    return JSON.parse(data)
  } catch {
    return []
  }
}

// 💾 Save tasks to file
function saveTasks(tasks) {
  fs.writeFileSync(DATA_FILE, JSON.stringify(tasks, null, 2))
}

let tasks = loadTasks()

// 🏠 Home
app.get("/", (req, res) => {
  res.send("Backend is running 🚀")
})

// 📌 Get all tasks
app.get("/tasks", (req, res) => {
  tasks = loadTasks()
  res.json(tasks)
})

// ➕ Add task (with priority + deadline)
app.post("/tasks", (req, res) => {
  const newTask = {
    id: Date.now(),
    text: req.body.text,
    done: false,
    priority: req.body.priority || "medium",
    deadline: req.body.deadline || null,
    createdAt: new Date()
  }

  tasks.push(newTask)
  saveTasks(tasks)

  res.json(newTask)
})

// ✔ Toggle done
app.put("/tasks/:id", (req, res) => {
  tasks = loadTasks()

  tasks = tasks.map(t =>
    t.id == req.params.id
      ? { ...t, done: !t.done }
      : t
  )

  saveTasks(tasks)
  res.json({ message: "updated" })
})

// ❌ Delete task
app.delete("/tasks/:id", (req, res) => {
  tasks = loadTasks()

  tasks = tasks.filter(t => t.id != req.params.id)

  saveTasks(tasks)
  res.json({ message: "deleted" })
})

// 📊 Progress API
app.get("/progress", (req, res) => {
  tasks = loadTasks()

  const total = tasks.length
  const completed = tasks.filter(t => t.done).length
  const progress = total === 0 ? 0 : (completed / total) * 100

  res.json({
    total,
    completed,
    progress: Math.round(progress)
  })
})

// 🚀 Start server
app.listen(5000, () => {
  console.log("Backend running on http://localhost:5000")
})