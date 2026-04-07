import { useEffect, useState } from "react";
import { supabase } from "../services/supabase";

export default function Login({ onLogin }) {
  const [accounts, setAccounts] = useState([]);
  const [selected, setSelected] = useState("");
  const [pin, setPin] = useState("");

  async function fetchAccounts() {
    const { data } = await supabase.from("accounts").select("*");

    setAccounts(data || []);
  }
  useEffect(() => {
    fetchAccounts();
  }, []);

  async function login() {
    const account = accounts.find((a) => a.id === selected);

    if (!account) return;

    const { data } = await supabase.rpc("provjeri_pin", {
      account_name: account.name,
      plain_pin: pin,
    });

    if (data) {
      onLogin(account);
    } else {
      alert("Pogrešan PIN");
    }
  }

  return (
    <div>
      <h2>Login</h2>

      <select value={selected} onChange={(e) => setSelected(e.target.value)}>
        <option value="">Odaberi profil</option>

        {accounts.map((acc) => (
          <option key={acc.id} value={acc.id}>
            {acc.name}
          </option>
        ))}
      </select>

      <input
        type="password"
        placeholder="PIN"
        value={pin}
        onChange={(e) => setPin(e.target.value)}
      />

      <button onClick={login}>Login</button>
    </div>
  );
}
