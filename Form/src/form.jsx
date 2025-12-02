import "./App.css";
import React, { useState } from "react";

export default function BasicForm() {
  const [formData, setFormData] = useState({
    name: "",
    Feedback: "",
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    localStorage.setItem("basicFormData", JSON.stringify(formData));
    alert("Form Submitted Successfully");
  };

  return (
    <div>
      <input type="text" placeholder="Enter your name" />

      <input type="text" placeholder="Leave Your Feedback here" />

      <button className="btn" onClick={handleSubmit} type="submit">
        Submit
      </button>
    </div>
  );
}
