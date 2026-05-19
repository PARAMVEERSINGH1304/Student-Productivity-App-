import { useEffect, useState } from "react"
import { motion } from "framer-motion"

const API = "http://localhost:5000"

export default function App() {
  const [tasks, setTasks] = useState([])
  const [input, setInput] = useState("")

  useEffect(() => {
    fetch(`${API}/tasks`)
      .then(res => res.json())
      .then(data => setTasks(data))
  }, [])

  async function addTask() {
    if (!input) return

    const res = await fetch(`${API}/tasks`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ text: input })
    })

    const newTask = await res.json()
    setTasks([...tasks, newTask])
    setInput("")
  }

  async function toggleTask(id) {
    await fetch(`${API}/tasks/${id}`, { method: "PUT" })

    setTasks(tasks.map(t =>
      t.id === id ? { ...t, done: !t.done } : t
    ))
  }

  async function deleteTask(id) {
    await fetch(`${API}/tasks/${id}`, { method: "DELETE" })

    setTasks(tasks.filter(t => t.id !== id))
  }

  const completed = tasks.filter(t => t.done).length
  const progress = tasks.length ? (completed / tasks.length) * 100 : 0

  return (
    <div style={{
      minHeight: "100vh",
      background: "linear-gradient(135deg,#0f172a,#111827,#1e1b4b)",
      color: "white",
      padding: "30px",
      fontFamily: "Arial"
    }}>

      {/* HEADER */}
      <h1 style={{ textAlign: "center", fontSize: "40px" }}>
        📚 StudySync Pro
      </h1>

      {/* PROGRESS BAR */}
      <div style={{
        width: "60%",
        margin: "20px auto",
        background: "#1f2937",
        height: "12px",
        borderRadius: "20px",
        overflow: "hidden"
      }}>
        <div style={{
          width: `${progress}%`,
          background: "linear-gradient(90deg,#22c55e,#06b6d4)",
          height: "100%",
          transition: "0.5s"
        }} />
      </div>

      <p style={{ textAlign: "center" }}>
        {Math.round(progress)}% Completed 🚀
      </p>

      {/* INPUT */}
      <div style={{
        display: "flex",
        justifyContent: "center",
        gap: "10px",
        marginTop: "20px"
      }}>
        <input
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Add a new task..."
          style={{
            padding: "12px",
            width: "300px",
            borderRadius: "10px",
            border: "none"
          }}
        />

        <button
          onClick={addTask}
          style={{
            padding: "12px 20px",
            background: "#22c55e",
            border: "none",
            borderRadius: "10px",
            cursor: "pointer",
            fontWeight: "bold"
          }}
        >
          ➕ Add
        </button>
      </div>

      {/* TASKS */}
      <div style={{ marginTop: "30px" }}>
        {tasks.map(task => (
          <motion.div
            key={task.id}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            style={{
              background: "rgba(255,255,255,0.08)",
              margin: "10px auto",
              width: "60%",
              padding: "15px",
              borderRadius: "15px",
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              backdropFilter: "blur(10px)"
            }}
          >

            <span style={{
              textDecoration: task.done ? "line-through" : "none",
              fontSize: "18px"
            }}>
              {task.text}
            </span>

            <div style={{ display: "flex", gap: "10px" }}>
              <button
                onClick={() => toggleTask(task.id)}
                style={{
                  background: "#3b82f6",
                  border: "none",
                  padding: "8px 12px",
                  borderRadius: "8px",
                  cursor: "pointer"
                }}
              >
                ✔
              </button>

              <button
                onClick={() => deleteTask(task.id)}
                style={{
                  background: "#ef4444",
                  border: "none",
                  padding: "8px 12px",
                  borderRadius: "8px",
                  cursor: "pointer"
                }}
              >
                ❌
              </button>
            </div>

          </motion.div>
        ))}
      </div>

    </div>
  )
}