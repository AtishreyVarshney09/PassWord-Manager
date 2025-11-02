"use client";
import React, { useState, ChangeEvent, FormEvent } from "react";

interface Entry {
  url: string;
  username: string;
  password: string;
}

export default function Page() {
  const [form, setForm] = useState<Entry>({
    url: "",
    username: "",
    password: "",
  });

  const [data, setData] = useState<Entry[]>([]);

  const handleChange = (e: ChangeEvent<HTMLInputElement>) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: FormEvent) => {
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
    <main
      style={{
        backgroundColor: "#0d1117",
        color: "#e6edf3",
        minHeight: "100vh",
        fontFamily: "Arial, sans-serif",
        padding: "40px 20px",
      }}
    >
      <div style={{ maxWidth: "800px", margin: "0 auto" }}>
        <h1 style={{ color: "#58a6ff", textAlign: "center" }}>
          🔐 ATITECH PASSWORD MANAGER
        </h1>

        {/* --- Form Section --- */}
        <form
          onSubmit={handleSubmit}
          style={{
            display: "flex",
            flexDirection: "column",
            gap: "12px",
            marginTop: "30px",
            background: "#161b22",
            padding: "20px",
            borderRadius: "10px",
            boxShadow: "0 2px 10px rgba(255,255,255,0.05)",
          }}
        >
          <input
            type="text"
            name="url"
            placeholder="Website URL"
            value={form.url}
            onChange={handleChange}
            required
            style={inputStyle}
          />
          <input
            type="text"
            name="username"
            placeholder="Username"
            value={form.username}
            onChange={handleChange}
            required
            style={inputStyle}
          />
          <input
            type="password"
            name="password"
            placeholder="Password"
            value={form.password}
            onChange={handleChange}
            required
            style={inputStyle}
          />

          <button
            type="submit"
            style={buttonStyle}
            onMouseOver={(e) =>
              ((e.target as HTMLButtonElement).style.backgroundColor = "#1f11e6ff")
            }
            onMouseOut={(e) =>
              ((e.target as HTMLButtonElement).style.backgroundColor = "#1f11e6ff")
            }
          >
            Save
          </button>
        </form>

        {/* --- Table Section --- */}
        <h2 style={{ marginTop: "40px", textAlign: "center", color: "#58a6ff" }}>
          Stored Entries
        </h2>

        {data.length === 0 ? (
          <p style={{ textAlign: "center", color: "#8b949e" }}>
            No data stored yet.
          </p>
        ) : (
          <table style={tableStyle}>
            <thead>
              <tr style={{ background: "#21262d", color: "#58a6ff" }}>
                <th style={thStyle}>#</th>
                <th style={thStyle}>Website URL</th>
                <th style={thStyle}>Username</th>
                <th style={thStyle}>Password</th>
              </tr>
            </thead>
            <tbody>
              {data.map((item, index) => (
                <tr
                  key={index}
                  style={{
                    background: index % 2 === 0 ? "#0d1117" : "#161b22",
                  }}
                >
                  <td style={tdStyle}>{index + 1}</td>
                  <td style={tdStyle}>{item.url}</td>
                  <td style={tdStyle}>{item.username}</td>
                  <td style={tdStyle}>{item.password}</td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </main>
  );
}

// ----- Styling -----
const inputStyle: React.CSSProperties = {
  padding: "10px",
  borderRadius: "6px",
  border: "1px solid #30363d",
  background: "#0d1117",
  color: "#e6edf3",
  outline: "none",
};

const buttonStyle: React.CSSProperties = {
  backgroundColor: "#238636",
  color: "white",
  border: "none",
  padding: "10px",
  borderRadius: "6px",
  cursor: "pointer",
  fontWeight: "bold",
  transition: "0.3s",
};

const tableStyle: React.CSSProperties = {
  width: "100%",
  borderCollapse: "collapse",
  marginTop: "20px",
  background: "#161b22",
  borderRadius: "10px",
  overflow: "hidden",
  boxShadow: "0 2px 10px rgba(255,255,255,0.05)",
};

const thStyle: React.CSSProperties = {
  padding: "12px",
  borderBottom: "1px solid #30363d",
  textAlign: "left",
};

const tdStyle: React.CSSProperties = {
  padding: "12px",
  borderBottom: "1px solid #30363d",
};
