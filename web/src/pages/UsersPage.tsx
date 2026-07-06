import { useState } from "react";
import { useUsers, useDeleteUser, useUpdateUserEmail } from "../api/users";
import { CreateUserForm } from "../components/CreateUserForm";

export function UsersPage() {
  const { data: users, isLoading, isError } = useUsers();
  const [selectedRoles, setSelectedRoles] = useState<string[]>([]);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [newEmail, setNewEmail] = useState("");
  const [searchTerm, setSearchTerm] = useState("");
  const [favoriteIds, setFavoriteIds] = useState<string[]>([]);
  const deleteUser = useDeleteUser();
  const updateEmail = useUpdateUserEmail();

  function toggleRole(role: string) {
    setSelectedRoles((prev) =>
      prev.includes(role) ? prev.filter((r) => r !== role) : [...prev, role],
    );
  }

  function toggleFavorite(id: string) {
    setFavoriteIds((prev) =>
      prev.includes(id) ? prev.filter((fid) => fid !== id) : [...prev, id],
    );
  }

  // Derive the visible list ONCE here, before the JSX.
  // If no roles are selected, show everyone; otherwise filter.
  const visibleUsers = (users ?? []).filter(
    (u) =>
      (selectedRoles.length === 0 || selectedRoles.includes(u.role)) &&
      (u.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        u.email.toLowerCase().includes(searchTerm.toLowerCase())),
  );
  // Count how many users have each role.
  const roleCounts = (users ?? []).reduce(
    (counts, user) => {
      counts[user.role] = (counts[user.role] || 0) + 1;
      return counts;
    },
    {} as Record<string, number>,
  );

  return (
    <div
      style={{
        fontFamily: "system-ui, sans-serif",
        maxWidth: 860,
        margin: "40px auto",
        padding: "0 20px",
      }}
    >
      <h1 style={{ fontSize: 26 }}>Healthcare Users</h1>
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "1fr 1fr",
          gap: 40,
          alignItems: "start",
        }}
      >
        <section>
          <h2 style={{ fontSize: 18 }}>Users</h2>

          <div style={{ display: "flex", gap: 8, marginBottom: 12 }}>
            {["patient", "advocate", "physician", "internal"].map((role) => {
              const count = roleCounts[role] || 0; // 0 if no users have this role
              return (
                <button
                  key={role}
                  onClick={() => toggleRole(role)}
                  style={{
                    padding: "4px 10px",
                    borderRadius: 6,
                    border: "1px solid #ccc",
                    cursor: "pointer",
                    background: selectedRoles.includes(role)
                      ? "#1f7a5c"
                      : "white",
                    color: selectedRoles.includes(role) ? "white" : "#333",
                  }}
                >
                  {role} ({count})
                </button>
              );
            })}
          </div>
          <div>
            <input
              type="text"
              placeholder="Search by name or email"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              style={{
                padding: "6px 10px",
                borderRadius: 6,
                border: "1px solid #ccc",
                width: "100%",
                boxSizing: "border-box",
                marginBottom: 12,
              }}
            />
          </div>

          {isLoading && <p>Loading…</p>}
          {isError && <p style={{ color: "#c0392b" }}>Failed to load.</p>}

          <ul
            style={{ listStyle: "none", padding: 0, display: "grid", gap: 8 }}
          >
            {visibleUsers.map((u) => (
              <li
                key={u.id}
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                  padding: 12,
                  border: "1px solid #e5e5e5",
                  borderRadius: 8,
                }}
              >
                <div>
                  <strong>{u.name}</strong>{" "}
                  <span
                    style={{
                      fontSize: 12,
                      background: "#eef2ee",
                      color: "#1f7a5c",
                      padding: "2px 8px",
                      borderRadius: 999,
                      fontWeight: 600,
                    }}
                  >
                    {u.role}
                  </span>
                  <div style={{ fontSize: 13, color: "#666" }}>
                    {editingId === u.id ? (
                      <input
                        type="email"
                        value={newEmail}
                        onChange={(e) => setNewEmail(e.target.value)}
                        style={{
                          padding: "4px 8px",
                          borderRadius: 4,
                          border: "1px solid #ccc",
                          fontSize: 13,
                        }}
                      />
                    ) : (
                      u.email
                    )}
                  </div>
                  <div style={{ fontSize: 13, color: "#666" }}>{u.phone}</div>
                </div>
                <div style={{ display: "flex", gap: 8 }}>
                  {editingId === u.id ? (
                    <>
                      <button
                        onClick={() => {
                          updateEmail.mutate({ id: u.id, email: newEmail });
                          setEditingId(null);
                        }}
                        disabled={updateEmail.isPending || newEmail === u.email}
                        style={{
                          background: "#1f7a5c",
                          border: "none",
                          borderRadius: 6,
                          padding: "6px 10px",
                          cursor: "pointer",
                          color: "white",
                          ...(updateEmail.isPending || newEmail === u.email
                            ? {
                                background: "#ccc",
                                cursor: "not-allowed",
                                opacity: 0.6,
                              }
                            : {}),
                        }}
                      >
                        Save
                      </button>
                      <button
                        onClick={() => setEditingId(null)}
                        style={{
                          background: "none",
                          border: "1px solid #ddd",
                          borderRadius: 6,
                          padding: "6px 10px",
                          cursor: "pointer",
                        }}
                      >
                        Cancel
                      </button>
                    </>
                  ) : (
                    <>
                      <button
                        onClick={() => {
                          setEditingId(u.id);
                          setNewEmail(u.email);
                        }}
                        style={{
                          background: "none",
                          border: "1px solid #ddd",
                          borderRadius: 6,
                          padding: "6px 10px",
                          cursor: "pointer",
                        }}
                      >
                        Edit Email
                      </button>
                      <button
                        onClick={() => deleteUser.mutate(u.id)}
                        disabled={deleteUser.isPending}
                        style={{
                          background: "none",
                          border: "1px solid #ddd",
                          borderRadius: 6,
                          padding: "6px 10px",
                          cursor: "pointer",
                          color: "#c0392b",
                        }}
                      >
                        Delete
                      </button>
                      <button
                        style={{
                          background: "none",
                          border: "1px solid #ddd",
                          borderRadius: 6,
                          padding: "6px 10px",
                          cursor: "pointer",
                          fontSize: 16,
                        }}
                        onClick={() => toggleFavorite(u.id)}
                      >
                        {favoriteIds.includes(u.id) ? "★" : "☆"}
                      </button>
                    </>
                  )}
                </div>
              </li>
            ))}
          </ul>
        </section>

        <section>
          <CreateUserForm />
        </section>
        <section>
          <h1 style={{ fontSize: 26 }}>Favorites</h1>
          <ul
            style={{ listStyle: "none", padding: 0, display: "grid", gap: 8 }}
          >
            {favoriteIds.map((id) => {
              const user = users && users.find((u) => u.id === id);
              if (!user) return null;
              return (
                <li
                  key={id}
                  style={{
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center",
                    padding: 12,
                    border: "1px solid #e5e5e5",
                    borderRadius: 8,
                  }}
                >
                  <div>
                    <strong>{user.name}</strong>{" "}
                    <span
                      style={{
                        fontSize: 12,
                        background: "#eef2ee",
                        color: "#1f7a5c",
                        padding: "2px 8px",
                        borderRadius: 999,
                        fontWeight: 600,
                      }}
                    >
                      {user.role}
                    </span>
                    <div style={{ fontSize: 13, color: "#666" }}>
                      {user.email}
                    </div>
                    <div style={{ fontSize: 13, color: "#666" }}>
                      {user.phone}
                    </div>
                  </div>
                </li>
              );
            })}
          </ul>
        </section>
      </div>
    </div>
  );
}
const btnDisabled: React.CSSProperties = {
  background: "#ccc",
  cursor: "not-allowed",
  opacity: 0.6,
};

const btn: React.CSSProperties = {
  padding: "10px 14px",
  borderRadius: 6,
  border: "none",
  background: "#1f7a5c",
  color: "white",
  fontWeight: 600,
  cursor: "pointer",
};
