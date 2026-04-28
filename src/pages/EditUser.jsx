import { useEffect, useState } from "react";
import { getUser } from "../api/userApi";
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

  useEffect(() => {
    const localUsers = JSON.parse(localStorage.getItem("localUsers") || "[]");

    const localUser = localUsers.find((u) => u.id == id);

    if (localUser) {
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setForm(localUser);
    } else {
      getUser(id).then((data) => {
        setForm({
          firstName: data.firstName || "",
          lastName: data.lastName || "",
          email: data.email || "",
          phone: data.phone || "",
          role: data.role || "user",
        });
      });
    }
  }, [id]);

  const handleSubmit = async (e) => {
    e.preventDefault();

    const localUsers = JSON.parse(localStorage.getItem("localUsers") || "[]");

    const isLocal = localUsers.find((u) => u.id == id);

    if (isLocal) {
      // update local user
      const updated = localUsers.map((u) =>
        u.id == id ? { ...form, id: Number(id), isLocal: true } : u,
      );

      localStorage.setItem("localUsers", JSON.stringify(updated));
    } else {
      // ⭐ instead of relying on API → save override locally
      localUsers.unshift({
        ...form,
        id: Number(id),
        isLocal: true,
      });

      localStorage.setItem("localUsers", JSON.stringify(localUsers));
    }

    navigate("/users");
  };

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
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
