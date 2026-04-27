import Layout from "./Layout";

export default function UserForm({
  form,
  errors = {},
  handleChange,
  handleSubmit,
}) {
  return (
    <Layout>
      <form onSubmit={handleSubmit} className="card">
        <h2>User Form</h2>

        <div className="form-group">
          <input
            name="firstName"
            placeholder="First Name"
            value={form.firstName || ""}
            onChange={handleChange}
          />
          <p className="error">{errors.firstName}</p>
        </div>

        <div className="form-group">
          <input
            name="lastName"
            placeholder="Last Name"
            value={form.lastName || ""}
            onChange={handleChange}
          />
          <p className="error">{errors.lastName}</p>
        </div>

        <div className="form-group">
          <input
            name="email"
            placeholder="Email"
            value={form.email || ""}
            onChange={handleChange}
          />
          <p className="error">{errors.email}</p>
        </div>

        <div className="form-group">
          <input
            name="phone"
            placeholder="Phone"
            value={form.phone || ""}
            onChange={handleChange}
          />
          <p className="error">{errors.phone}</p>
        </div>

        <div className="form-group">
          <select
            name="role"
            value={form.role || "user"}
            onChange={handleChange}
          >
            <option value="user">User</option>
            <option value="admin">Admin</option>
            <option value="moderator">Moderator</option>
          </select>
        </div>

        <button
          className="btn btn-primary"
          style={{
            display: "flex",
            margin: "auto",
            width: "100%",
            justifyContent: "center",
            alignItems: "center",
          }}
        >
          Submit
        </button>
      </form>
    </Layout>
  );
}
