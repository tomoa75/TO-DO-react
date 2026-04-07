import { useState } from "react";
import Login from "./components/Login";
import TaskList from "./components/TaskList";

export default function App() {
  const [account, setAccount] = useState(null);

  return (
    <div>
      {!account ? (
        <Login onLogin={setAccount} />
      ) : (
        <TaskList account={account} />
      )}
    </div>
  );
}
