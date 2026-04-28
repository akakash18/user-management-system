import { useState } from "react";
import { addUser } from "../api/userApi";
import { useNavigate } from "react-router-dom";
import UserForm from "../components/UserForm";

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

  const validate = () => {
    let newErrors = {};

    if (!form.firstName) {
      newErrors.firstName = "First name is required";
    } else if (form.firstName.length < 3) {
      newErrors.firstName = "Minimum 3 characters required";
    }

    if (!form.lastName) {
      newErrors.lastName = "Last name is required";
    }

    if (!form.email) {
      newErrors.email = "Email is required";
    } else if (!form.email.includes("@") || !form.email.includes(".")) {
      newErrors.email = "Invalid email format";
    }

    if (!form.phone) {
      newErrors.phone = "Phone is required";
    } else if (form.phone.length !== 10 || isNaN(form.phone)) {
      newErrors.phone = "Phone must be exactly 10 digits";
    }

    if (!form.role) {
      newErrors.role = "Role is required";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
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
        id: Date.now(),
        isLocal: true, 
      });

      localStorage.setItem("localUsers", JSON.stringify(existingUsers));

      alert("User added successfully");
      navigate("/users");
    } catch (err) {
      alert("Error adding user " + err);
    }
  };

  return (
    <UserForm
      form={form}
      errors={errors}
      handleChange={handleChange}
      handleSubmit={handleSubmit}
    />
  );
}
