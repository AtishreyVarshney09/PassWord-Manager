"use client";
import { useState } from "react";

export default function Form() {
  const [form, setForm] = useState({ url: "", username: "", password: "" });
  const [data, setData] = useState([]);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const res = await fetch("/api/save", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(form),
    });

    const result = await res.json();
    setData(result.entries);
    setForm({ url: "", username: "", password: "" });
  };

  return (
    <div style={{ maxWidth: "400px", margin: "auto", padding: "20px" }}>
      <h2>Save Account Info</h2>
      <form onSubmit={handleSubmit}>
        <input
          type="text"
          name="url"
          placeholder="Website URL"
          value={form.url}
          onChange={handleChange}
          required
        /><br /><br />
        <input
          type="text"
          name="username"
          placeholder="Username"
          value={form.username}
          onChange={handleChange}
          required
        /><br /><br />
        <input
          type="password"
          name="password"
          placeholder="Password"
          value={form.password}
          onChange={handleChange}
          required
        /><br /><br />
        <button type="submit">Save</button>
      </form>

      <h3>Stored Entries</h3>
      <ul>
        {data.map((item, i) => (
          <li key={i}>
            <b>{item.url}</b> - {item.username} - {item.password}
          </li>
        ))}
      </ul>
    </div>
  );
}
