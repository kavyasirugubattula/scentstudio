import { useEffect, useState } from "react";
import { Search, Trash2, Users, UserRound } from "lucide-react";

function ManageUsers() {
  const [users, setUsers] = useState([]);
  const [search, setSearch] = useState("");

  useEffect(() => {
    try {
      const savedUsers = JSON.parse(
        localStorage.getItem("scentstudioUsers") || "[]",
      );

      setUsers(Array.isArray(savedUsers) ? savedUsers : []);
    } catch {
      setUsers([]);
    }
  }, []);

  const deleteUser = (email) => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this customer?",
    );

    if (!confirmDelete) return;

    const updatedUsers = users.filter((user) => user.email !== email);

    localStorage.setItem("scentstudioUsers", JSON.stringify(updatedUsers));

    setUsers(updatedUsers);
  };

  const filteredUsers = users.filter((user) =>
    `${user.name || ""} ${user.email || ""}`
      .toLowerCase()
      .includes(search.toLowerCase()),
  );

  const styles = {
    page: {
      minHeight: "100vh",
      background: "#f8f5f0",
      fontFamily: "Arial, sans-serif",
      color: "#3d3028",
    },
    content: {
      padding: "35px",
      maxWidth: "1450px",
      margin: "0 auto",
      boxSizing: "border-box",
    },
    header: {
      display: "flex",
      justifyContent: "space-between",
      alignItems: "center",
      flexWrap: "wrap",
      gap: "15px",
      marginBottom: "30px",
    },
    card: {
      background: "#fff",
      padding: "25px",
      borderRadius: "8px",
      boxShadow: "0 3px 15px rgba(0,0,0,0.04)",
    },
    search: {
      width: "100%",
      maxWidth: "350px",
      padding: "12px",
      border: "1px solid #d8cfc5",
      borderRadius: "5px",
      outline: "none",
      marginBottom: "22px",
      boxSizing: "border-box",
    },
    tableWrapper: {
      overflowX: "auto",
    },
    table: {
      width: "100%",
      borderCollapse: "collapse",
      minWidth: "600px",
    },
    th: {
      textAlign: "left",
      padding: "15px",
      background: "#f3eee8",
      fontSize: "13px",
      color: "#725b4b",
    },
    td: {
      padding: "16px 15px",
      borderBottom: "1px solid #eee8e1",
      fontSize: "14px",
    },
    deleteButton: {
      background: "#fff0ed",
      color: "#b33b2e",
      border: "none",
      padding: "9px",
      cursor: "pointer",
      borderRadius: "5px",
    },
  };

  return (
    <div style={styles.page}>
      <main style={styles.content}>
        <div style={styles.header}>
          <div>
            <h1 style={{ fontSize: "30px", margin: "0 0 8px" }}>
              Manage Users
            </h1>

            <p style={{ color: "#8a786a", margin: 0 }}>
              View and manage registered customers.
            </p>
          </div>
        </div>

        <div style={styles.card}>
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: "12px",
              marginBottom: "25px",
            }}
          >
            <Users size={25} color="#89664f" />

            <div>
              <h3 style={{ margin: 0, fontSize: "20px" }}>Customer List</h3>

              <p style={{ margin: "5px 0 0", color: "#8a786a" }}>
                Total registered users: {users.length}
              </p>
            </div>
          </div>

          <div style={{ position: "relative" }}>
            <Search
              size={18}
              color="#927d6d"
              style={{
                position: "absolute",
                left: "12px",
                top: "13px",
              }}
            />

            <input
              type="text"
              placeholder="Search by name or email..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              style={{
                ...styles.search,
                paddingLeft: "40px",
              }}
            />
          </div>

          <div style={styles.tableWrapper}>
            <table style={styles.table}>
              <thead>
                <tr>
                  <th style={styles.th}>CUSTOMER</th>
                  <th style={styles.th}>EMAIL ADDRESS</th>
                  <th style={styles.th}>ACTION</th>
                </tr>
              </thead>

              <tbody>
                {filteredUsers.length > 0 ? (
                  filteredUsers.map((user, index) => (
                    <tr key={user.email || index}>
                      <td style={styles.td}>
                        <div
                          style={{
                            display: "flex",
                            alignItems: "center",
                            gap: "10px",
                          }}
                        >
                          <UserRound size={18} color="#89664f" />
                          {user.name}
                        </div>
                      </td>

                      <td style={styles.td}>{user.email}</td>

                      <td style={styles.td}>
                        <button
                          style={styles.deleteButton}
                          onClick={() => deleteUser(user.email)}
                          title="Delete customer"
                        >
                          <Trash2 size={17} />
                        </button>
                      </td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td
                      colSpan="3"
                      style={{
                        ...styles.td,
                        textAlign: "center",
                        padding: "35px",
                        color: "#927d6d",
                      }}
                    >
                      No customers found.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>
      </main>
    </div>
  );
}

export default ManageUsers;
