import { useEffect, useState } from "react";
import { getUser, updateUser } from "../api/userApi";
import { useParams, useNavigate } from "react-router-dom";
import UserForm from "../components/UserForm";

export default function EditUser() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [form, setForm] = useState({
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    role: "user",
  });

  // ✅ Fetch user data properly
  useEffect(() => {
    const fetchUser = async () => {
      const data = await getUser(id);

      setForm({
        firstName: data.firstName || "",
        lastName: data.lastName || "",
        email: data.email || "",
        phone: data.phone || "",
        role: data.role || "user",
      });
    };

    fetchUser();
  }, [id]);

  // ✅ Handle input change
  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  // ✅ Submit update
  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      await updateUser(id, form);

      localStorage.setItem(
        "updatedUser",
        JSON.stringify({ ...form, id: Number(id) }),
      );

      navigate("/users");
    } catch (err) {
      console.error(err);
      alert("Error updating user");
    }
  };

  return (
    <UserForm
      form={form}
      errors={{}}
      handleChange={handleChange}
      handleSubmit={handleSubmit}
      loading={false}
    />
  );
}
