import { useEffect, useState } from "react";
import { supabase } from "../services/supabase";
import TaskItem from "./TaskItem";

export default function TaskList({ account }) {
  const [tasks, setTasks] = useState([]);
  const [text, setText] = useState("");

  async function fetchTasks() {
    const { data } = await supabase
      .from("tasks")
      .select("*")
      .eq("profile_id", account.id)
      .order("poredak");

    setTasks(data || []);
  }
  useEffect(() => {
    fetchTasks();
  }, []);

  async function addTask() {
    if (!text.trim()) return;

    const { data } = await supabase
      .from("tasks")
      .insert({
        profile_id: account.id,
        tekst: text,
        obavljen: false,
        detalji: "",
        poredak: tasks.length,
      })
      .select()
      .single();

    setTasks([...tasks, data]);
    setText("");
  }

  return (
    <div>
      <h2>{account.name}</h2>

      <input value={text} onChange={(e) => setText(e.target.value)} />

      <button onClick={addTask}>Add task</button>

      {tasks.map((task) => (
        <TaskItem key={task.id} task={task} tasks={tasks} setTasks={setTasks} />
      ))}
    </div>
  );
}
