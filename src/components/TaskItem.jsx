import { useState } from "react";
import { supabase } from "../services/supabase";

export default function TaskItem({ task, tasks, setTasks }) {
  const [details, setDetails] = useState(task.detalji || "");

  const [show, setShow] = useState(false);

  async function toggleDone() {
    await supabase
      .from("tasks")
      .update({
        obavljen: !task.obavljen,
      })
      .eq("id", task.id);

    setTasks(
      tasks.map((t) =>
        t.id === task.id
          ? {
              ...t,
              obavljen: !t.obavljen,
            }
          : t,
      ),
    );
  }

  async function removeTask() {
    await supabase.from("tasks").delete().eq("id", task.id);

    setTasks(tasks.filter((t) => t.id !== task.id));
  }

  async function saveDetails() {
    await supabase
      .from("tasks")
      .update({
        detalji: details,
      })
      .eq("id", task.id);
  }

  return (
    <div style={{ marginBottom: 10 }}>
      <input type="checkbox" checked={task.obavljen} onChange={toggleDone} />

      <span
        style={{
          textDecoration: task.obavljen ? "line-through" : "none",
        }}
      >
        {task.tekst}
      </span>

      <button onClick={removeTask}>X</button>

      <button onClick={() => setShow(!show)}>Info</button>

      {show && (
        <div>
          <textarea
            value={details}
            onChange={(e) => setDetails(e.target.value)}
          />

          <button onClick={saveDetails}>Save</button>
        </div>
      )}
    </div>
  );
}
