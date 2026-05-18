import { useState } from "react"

export default function App() {
  const [tasks, setTasks] = useState([
    "Complete DBMS Assignment",
    "Revise Operating System",
    "Practice DSA Questions"
  ])

  const [input, setInput] = useState("")

  function addTask() {
    if (input.trim() === "") return
    setTasks([...tasks, input])
    setInput("")
  }

  function deleteTask(index) {
    const newTasks = tasks.filter((_, i) => i !== index)
    setTasks(newTasks)
  }

  return (
    <div style={{
      minHeight: "100vh",
      background: "linear-gradient(to right, #0f172a, #1e1b4b)",
      color: "white",
      fontFamily: "Arial",
      padding: "40px"
    }}>
      
      <h1 style={{ fontSize: "40px" }}>
        📚 Student Productivity App
      </h1>

      <p style={{ color: "#94a3b8" }}>
        Add and manage your daily tasks 🚀
      </p>

      {/* Input Section */}
      <div style={{ marginTop: "20px" }}>
        <input
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Enter a task..."
          style={{
            padding: "10px",
            width: "300px",
            borderRadius: "10px",
            border: "none",
            marginRight: "10px"
          }}
        />

        <button
          onClick={addTask}
          style={{
            padding: "10px 20px",
            borderRadius: "10px",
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
      <div style={{ marginTop: "30px" }}>
        {tasks.map((task, index) => (
          <div
            key={index}
            style={{
              background: "#1f2937",
              padding: "15px",
              borderRadius: "15px",
              marginBottom: "10px",
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center"
            }}
          >
            <span>{task}</span>

            <button
              onClick={() => deleteTask(index)}
              style={{
                background: "red",
                border: "none",
                color: "white",
                padding: "5px 10px",
                borderRadius: "8px",
                cursor: "pointer"
              }}
            >
              Delete
            </button>
          </div>
        ))}
      </div>

    </div>
  )
}