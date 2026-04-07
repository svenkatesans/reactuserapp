"use client";

import { useState, useEffect } from "react";

export default function Home() {
  // 🔹 State
  const [users, setUsers] = useState([]);
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);

  // 🔹 Fetch users
  useEffect(() => {
    fetch("https://jsonplaceholder.typicode.com/users")
      .then((res) => res.json())
      .then((data) => {
        setUsers(data);
        setLoading(false);
      });
  }, []);

  // 🔹 Filter users
  const filteredUsers = users.filter((user) =>
    user.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div style={{ padding: "20px" }}>
      <h1>User Search</h1>

      {/* 🔍 Search Input */}
      <input
        type="text"
        placeholder="Search users..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      {/* ⏳ Loading */}
      {loading && <p>Loading...</p>}

      {/* ❌ No results */}
      {!loading && filteredUsers.length === 0 && (
        <p>No users found</p>
      )}

      {/* ✅ User List */}
      {!loading &&
        filteredUsers.map((user) => (
          <div key={user.id}>
            <p>
              {user.name} - {user.email}
            </p>
          </div>
        ))}
    </div>
  );
}
