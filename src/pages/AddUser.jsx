import { useState } from "react";
import { addUser } from "../api/userApi";
import { useNavigate } from "react-router-dom";

export default function AddUser() {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    role: "user",
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (form.firstName.length < 3) {
      return alert("First name must be at least 3 characters");
    }

    try {
      await addUser(form);

      const existingUsers = JSON.parse(
        localStorage.getItem("localUsers") || "[]",
      );

      existingUsers.unshift({
        ...form,
        id: Date.now(),
      });

      localStorage.setItem("localUsers", JSON.stringify(existingUsers));

      alert("User added successfully");
      navigate("/users");
    } catch (err) {
      alert("Error adding user " + err);
    }
  };

  return (
    <div className="form-container">
      <form onSubmit={handleSubmit} className="card">
        <h2>Add User</h2>

        <div className="form-group">
          <input
            name="firstName"
            placeholder="First Name"
            onChange={handleChange}
            required
          />
        </div>

        <div className="form-group">
          <input
            name="lastName"
            placeholder="Last Name"
            onChange={handleChange}
            required
          />
        </div>

        <div className="form-group">
          <input
            name="email"
            placeholder="Email"
            onChange={handleChange}
            required
          />
        </div>

        <div className="form-group">
          <input
            name="phone"
            placeholder="Phone"
            onChange={handleChange}
            required
          />
        </div>

        <div className="form-group">
          <select name="role" onChange={handleChange}>
            <option value="user">User</option>
            <option value="admin">Admin</option>
          </select>
        </div>

        <button
          className="btn btn-primary btn-center"
          type="submit"
          style={{
            display: "flex",
            margin: "auto",
            width: "100%",
            justifyContent: "center",
            alignItems: "center",
          }}
        >
          Add User
        </button>
      </form>
    </div>
  );
}
