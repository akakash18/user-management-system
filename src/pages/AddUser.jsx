import { useState } from "react";
import { addUser } from "../api/userApi";
import { useNavigate } from "react-router-dom";

export default function AddUser() {
  const navigate = useNavigate();
  const [errors, setErrors] = useState({});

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

    if (!validate()) return;

    try {
      await addUser(form);

      const existingUsers = JSON.parse(
        localStorage.getItem("localUsers") || "[]",
      );

      existingUsers.unshift({
        ...form,
        // eslint-disable-next-line react-hooks/purity
        id: Date.now(),
      });

      localStorage.setItem("localUsers", JSON.stringify(existingUsers));

      alert("User added successfully");
      navigate("/users");
    } catch (err) {
      alert("Error adding user " + err);
    }
  };

  const validate = () => {
    let newErrors = {};

    // First Name
    if (!form.firstName) {
      newErrors.firstName = "First name is required";
    } else if (form.firstName.length < 3) {
      newErrors.firstName = "Minimum 3 characters required";
    }

    // Last Name
    if (!form.lastName) {
      newErrors.lastName = "Last name is required";
    }

    // Email (NO REGEX)
    if (!form.email) {
      newErrors.email = "Email is required";
    } else if (!form.email.includes("@") || !form.email.includes(".")) {
      newErrors.email = "Invalid email format";
    }

    // Phone (NO REGEX)
    if (!form.phone) {
      newErrors.phone = "Phone is required";
    } else if (form.phone.length !== 10 || isNaN(form.phone)) {
      newErrors.phone = "Phone must be exactly 10 digits";
    }

    // Role
    if (!form.role) {
      newErrors.role = "Role is required";
    } else if (form.role !== "user" && form.role !== "admin") {
      newErrors.role = "Role must be User or Admin";
    }

    setErrors(newErrors);

    return Object.keys(newErrors).length === 0;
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
            value={form.firstName}
          />
          <p className="error">{errors.firstName}</p>
        </div>

        <div className="form-group">
          <input
            name="lastName"
            placeholder="Last Name"
            onChange={handleChange}
            value={form.lastName}
          />
          <p className="error">{errors.lastName}</p>
        </div>

        <div className="form-group">
          <input
            name="email"
            placeholder="Email"
            onChange={handleChange}
            value={form.email}
          />
          <p className="error">{errors.email}</p>
        </div>

        <div className="form-group">
          <input
            name="phone"
            placeholder="Phone"
            onChange={handleChange}
            value={form.phone}
          />
          <p className="error">{errors.phone}</p>
        </div>

        <div className="form-group">
          <select name="role" onChange={handleChange} value={form.role}>
            <option value="user">User</option>
            <option value="admin">Admin</option>
          </select>
          <p className="error">{errors.role}</p>
        </div>

        <button
          className="btn btn-primary btn-center"
          type="submit"
          disabled={Object.keys(errors).length > 0}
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
