export default function Layout({ children }) {
  return (
    <>
      <div className="navbar">
        <h2>User Management</h2>
        <a href="/users">Users</a>
      </div>

      <div className="container">{children}</div>
    </>
  );
}
