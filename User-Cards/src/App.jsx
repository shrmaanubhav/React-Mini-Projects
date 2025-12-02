import React, { useState } from "react";
import "./App.css";

export default function App() {
  const [users, setUsers] = useState([]);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    avatar: "",
  });

  const handleChange = (e) => {
    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.avatar) return;
    setUsers((prev) => [...prev, formData]);
    setFormData({ name: "", email: "", avatar: "" });
  };

  const UserCard = ({ name, email, avatar }) => (
    <div className="user-card">
      <img src={avatar} alt={name} className="avatar" />
      <div className="user-info">
        <h3>{name}</h3>
        <p>{email}</p>
      </div>
    </div>
  );

  return (
    <div className="app">
      <h1>User Directory</h1>

      <form className="user-form" onSubmit={handleSubmit}>
        <input
          type="text"
          name="name"
          placeholder="Enter name"
          value={formData.name}
          onChange={handleChange}
          required
        />
        <input
          type="email"
          name="email"
          placeholder="Enter email"
          value={formData.email}
          onChange={handleChange}
          required
        />
        <input
          type="text"
          name="avatar"
          placeholder="Enter avatar URL"
          value={formData.avatar}
          onChange={handleChange}
          required
        />
        <button type="submit">Add User</button>
      </form>

      <div className="card-grid">
        {users.map((user, index) => (
          <UserCard
            key={index}
            name={user.name}
            email={user.email}
            avatar={user.avatar}
          />
        ))}
      </div>
    </div>
  );
}
