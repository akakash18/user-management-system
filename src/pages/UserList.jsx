import { useEffect, useState } from "react";
import { getUsers, deleteUser } from "../api/userApi";
import { Link } from "react-router-dom";
import Layout from "../components/Layout";

export default function UserList() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [roleFilter, setRoleFilter] = useState("all");

  const [page, setPage] = useState(0);
  const limit = 5;

  async () => {
    try {
      const data = await getUsers();
      setUsers(data.users);
    } catch (err) {
      console.error(err);
      alert("Error fetching users");
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (user) => {
    const confirmDelete = window.confirm("Are you sure?");
    if (!confirmDelete) return;

    try {
      if (user.isLocal) {
        const localUsers = JSON.parse(
          localStorage.getItem("localUsers") || "[]",
        );

        const updated = localUsers.filter((u) => u.id !== user.id);

        localStorage.setItem("localUsers", JSON.stringify(updated));

        setUsers((prev) => prev.filter((u) => u.id !== user.id));
      } else {
        await deleteUser(user.id);

        setUsers((prev) => prev.filter((u) => u.id !== user.id));
      }
    } catch (error) {
      console.error(error);
      alert("Error deleting user");
    }
  };

  useEffect(() => {
    const loadData = async () => {
      try {
        const skip = page * limit;

        const res = await fetch(
          `https://dummyjson.com/users?limit=${limit}&skip=${skip}`,
        );

        const data = await res.json();

        let usersData = data.users || [];

        // local users
        const localUsers = JSON.parse(
          localStorage.getItem("localUsers") || "[]",
        );

        usersData = [...localUsers, ...usersData];

        // updated user
        const updatedUser = JSON.parse(
          localStorage.getItem("updatedUser") || "null",
        );

        if (updatedUser) {
          usersData = usersData.map((u) =>
            u.id === updatedUser.id ? updatedUser : u,
          );
          localStorage.removeItem("updatedUser");
        }

        setUsers(usersData);
      } catch (error) {
        console.error(error);
      } finally {
        setLoading(false);
      }
    };

    loadData();
  }, [page]);

  if (loading) return <div className="loader"></div>;

  const filteredUsers = users.filter((user) => {
    const fullName = `${user.firstName} ${user.lastName}`.toLowerCase();

    const matchesSearch = fullName.includes(search.toLowerCase());

    const matchesRole = roleFilter === "all" || user.role === roleFilter;

    return matchesSearch && matchesRole;
  });

  return (
    <Layout>
      <div
        className="search-filter"
        style={{ display: "flex", gap: "10px", margin: "15px 0" }}
      >
        <input
          type="text"
          placeholder="Search by name..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />

        <select
          value={roleFilter}
          onChange={(e) => setRoleFilter(e.target.value)}
        >
          <option value="all">All</option>
          <option value="user">User</option>
          <option value="admin">Admin</option>
        </select>
      </div>

      <div className="header-row">
        <h2>User List</h2>

        <Link to="/users/add">
          <button
            className="btn"
            style={{ backgroundColor: "#4c5465", color: "white" }}
          >
            Add User
          </button>
        </Link>

        <table className="table">
          <thead>
            <tr>
              <th>Name</th>
              <th>Email</th>
              <th>Mobile</th>
              <th>Role</th>
              <th>Actions</th>
            </tr>
          </thead>

          <tbody>
            {filteredUsers.map((user) => (
              <tr key={user.id}>
                <td>
                  {user.firstName} {user.lastName}
                </td>
                <td>{user.email}</td>
                <td>{user.phone}</td>
                <td>{user.role}</td>

                <td className="actions">
                  <Link to={`/users/${user.id}`}>
                    <button className="btn btn-primary">View</button>
                  </Link>

                  <Link to={`/users/edit/${user.id}`}>
                    <button className="btn btn-warning">Edit</button>
                  </Link>

                  <button
                    className="btn btn-danger"
                    onClick={() => handleDelete(user)}
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="mobile-card">
        {filteredUsers.map((user) => (
          <div className="user-card" key={user.id}>
            <h3>
              {user.firstName} {user.lastName}
            </h3>
            <p>{user.email}</p>
            <p>{user.phone}</p>
            <p>{user.role}</p>

            <div className="actions">
              <Link to={`/users/${user.id}`}>
                <button className="btn btn-primary">View</button>
              </Link>

              <Link to={`/users/edit/${user.id}`}>
                <button className="btn btn-warning">Edit</button>
              </Link>

              <button
                className="btn btn-danger"
                onClick={() => handleDelete(user)}
              >
                Delete
              </button>
            </div>
          </div>
        ))}
      </div>

      <div style={{ marginTop: "20px", display: "flex", gap: "10px" }}>
        <button
          className="btn"
          disabled={page === 0}
          onClick={() => setPage((prev) => prev - 1)}
        >
          Prev
        </button>

        <span style={{ padding: "6px 10px" }}>Page {page + 1}</span>

        <button className="btn" onClick={() => setPage((prev) => prev + 1)}>
          Next
        </button>
      </div>
    </Layout>
  );
}
