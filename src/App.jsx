import { useState } from "react"

export default function App() {
  const [tasks, setTasks] = useState([
    { text: "Complete DBMS Assignment", done: false },
    { text: "Revise Operating System", done: false },
    { text: "Practice DSA Questions", done: false }
  ])

  const [input, setInput] = useState("")

  // Add task
  function addTask() {
    if (input.trim() === "") return
    setTasks([...tasks, { text: input, done: false }])
    setInput("")
  }

  // Toggle done
  function toggleTask(index) {
    const updated = [...tasks]
    updated[index].done = !updated[index].done
    setTasks(updated)
  }

  // Delete task
  function deleteTask(index) {
    setTasks(tasks.filter((_, i) => i !== index))
  }

  // Progress calculation
  const completed = tasks.filter(t => t.done).length
  const progress = tasks.length === 0 ? 0 : (completed / tasks.length) * 100

  return (
    <div style={{
      minHeight: "100vh",
      background: "linear-gradient(to right, #0f172a, #1e1b4b)",
      color: "white",
      fontFamily: "Arial",
      padding: "40px"
    }}>

      {/* Title */}
      <h1 style={{
        fontSize: "40px",
        marginBottom: "10px"
      }}>
        📚 Student Productivity App
      </h1>

      <p style={{ color: "#94a3b8" }}>
        Track tasks, stay focused, and boost productivity 🚀
      </p>

      {/* Progress Bar */}
      <div style={{
        marginTop: "20px",
        background: "#334155",
        borderRadius: "20px",
        height: "18px",
        overflow: "hidden"
      }}>
        <div style={{
          width: progress + "%",
          background: "limegreen",
          height: "100%",
          transition: "0.3s"
        }} />
      </div>

      <p style={{ marginTop: "10px" }}>
        {Math.round(progress)}% Completed
      </p>

      {/* Input Section */}
      <div style={{ marginTop: "20px" }}>
        <input
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Enter a new task..."
          style={{
            padding: "10px",
            width: "250px",
            borderRadius: "8px",
            border: "none",
            outline: "none"
          }}
        />

        <button
          onClick={addTask}
          style={{
            padding: "10px 15px",
            marginLeft: "10px",
            borderRadius: "8px",
            border: "none",
            background: "#6366f1",
            color: "white",
            cursor: "pointer"
          }}
        >
          Add Task
        </button>
      </div>

      {/* Task List */}
      <div style={{ marginTop: "25px" }}>
        {tasks.map((task, i) => (
          <div
            key={i}
            style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              background: "#1f2937",
              padding: "12px",
              marginTop: "10px",
              borderRadius: "12px",
              transition: "0.2s"
            }}
          >

            {/* Task text */}
            <span style={{
              textDecoration: task.done ? "line-through" : "none",
              color: task.done ? "#9ca3af" : "white"
            }}>
              {task.text}
            </span>

            {/* Buttons */}
            <div style={{ display: "flex", gap: "10px" }}>

              {/* Tick button */}
              <button
                onClick={() => toggleTask(i)}
                style={{
                  background: task.done ? "green" : "#374151",
                  color: "white",
                  border: "none",
                  padding: "6px 10px",
                  borderRadius: "6px",
                  cursor: "pointer"
                }}
              >
                ✔
              </button>

              {/* Delete button */}
              <button
                onClick={() => deleteTask(i)}
                style={{
                  background: "red",
                  color: "white",
                  border: "none",
                  padding: "6px 10px",
                  borderRadius: "6px",
                  cursor: "pointer"
                }}
              >
                ❌
              </button>

            </div>
          </div>
        ))}
      </div>

    </div>
  )
}