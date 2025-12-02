import { useState } from "react";
import "./App.css";

function App() {
  const [feedback, setFeedback] = useState("");
  const [name, setName] = useState("");
  const [search, setSearch] = useState("");
  const [ans, setAns] = useState("");
  const [showActions, setShowActions] = useState(false);
  const [editedFeedback, setEditedFeedback] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    const data = { user: name, feedback: feedback };

    try {
      const res = await fetch("http://localhost:3000/write", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });

      if (res.ok) {
        window.alert("User Registered!");
        setName("");
        setFeedback("");
      } else {
        window.alert("Failed to Register user.");
      }
    } catch (error) {
      console.log(error);
      window.alert("Server error.");
    }
  };

  const handleDelete = async (e) => {
    e.preventDefault();
    if (!search.trim()) {
      window.alert("Please enter a username to delete.");
      return;
    }

    try {
      const res = await fetch("http://localhost:3000/delete", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ user: search }),
      });

      if (res.ok) {
        window.alert("User deleted successfully.");
        setAns("");
      } else {
        const msg = await res.json();
        window.alert(`${msg.message}`);
      }
    } catch (error) {
      console.log(error);
      window.alert("Server error.");
    }
  };

  const handleUpdate = async () => {
    if (!search.trim() || !editedFeedback.trim()) {
      window.alert("Username required.");
      return;
    }

    try {
      const res = await fetch("http://localhost:3000/update", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ user: search, feedback: editedFeedback }),
      });

      if (res.ok) {
        window.alert("User updated successfully.");
        setAns(editedFeedback);
        setShowActions(false);
      } else {
        const msg = await res.json();
        window.alert(msg.message);
      }
    } catch (error) {
      console.log(error);
      window.alert("Server error.");
    }
  };

  const handleSearch = async (e) => {
    e.preventDefault();
    const data = { user: search };

    try {
      const res = await fetch("http://localhost:3000/find", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });

      if (res.ok) {
        const result = await res.json();
        setAns(result.feedback);
        setEditedFeedback(result.feedback);
        setShowActions(true);
      } else {
        setAns("No user found.");
        setShowActions(false);
      }
    } catch (error) {
      console.log(error);
      setAns("Server error.");
      setShowActions(false);
    }
  };

  return (
    <div style={{ textAlign: "center", marginTop: "50px", color: "white" }}>
      <h2>Enter Feedback</h2>
      <form onSubmit={handleSubmit}>
        <input
          type="text"
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="Username"
        />
        <input
          name="email"
          type="email"
          placeholder="Email"
          onChange={handleChange}
          required
        />
        <input
          name="password"
          type="password"
          placeholder="Password"
          onChange={handleChange}
          required
        />

        <button type="submit">Submit</button>
      </form>

      <h2>Find Feedback</h2>
      <form onSubmit={handleSearch}>
        <input
          type="text"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Search username"
        />
        <button type="submit">Search</button>
      </form>

      {ans && (
        <div style={{ marginTop: "20px" }}>
          <strong>Feedback:</strong>
          <textarea
            value={editedFeedback}
            onChange={(e) => setEditedFeedback(e.target.value)}
            rows={4}
            cols={50}
            disabled={!showActions}
          />
          {showActions && (
            <div style={{ marginTop: "10px" }}>
              <button onClick={handleUpdate}>Update</button>
              <button onClick={handleDelete} style={{ marginLeft: "10px" }}>
                Delete
              </button>
            </div>
          )}
        </div>
      )}
    </div>
  );
}

export default App;
