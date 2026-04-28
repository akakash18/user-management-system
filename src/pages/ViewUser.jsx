import { useEffect, useState } from "react";
import { getUser } from "../api/userApi";
import { useParams, useNavigate } from "react-router-dom";
import Layout from "../components/Layout";

export default function ViewUser() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [user, setUser] = useState(null);

  useEffect(() => {
    const localUsers = JSON.parse(localStorage.getItem("localUsers") || "[]");

    const localUser = localUsers.find((u) => u.id == id);

    if (localUser) {
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setUser(localUser);
    } else {
      getUser(id).then(setUser);
    }
  }, [id]);

  if (!user) return <div className="loader"></div>;

  return (
    <Layout>
      <div className="view-container">
        <div className="card view-card">
          <button
            className="btn btn-primary back-btn"
            onClick={() => navigate(-1)}
          >
            ← Back
          </button>

          <h2 className="user-title">
            <>Name:</>
            {user.firstName} {user.lastName}
          </h2>

          <p>
            <b>Email:</b> {user.email}
          </p>
          <p>
            <b>Phone:</b> {user.phone}
          </p>
          <p>
            <b>Role:</b> {user.role || "User"}
          </p>
        </div>
      </div>
    </Layout>
  );
}
