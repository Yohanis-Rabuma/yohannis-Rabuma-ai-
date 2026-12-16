
import {
  useEffect,
  useMemo,
  useState,
  useCallback
} from "react";

import { Routes, Route, Navigate } from "react-router-dom";

import Header from "./components/Header.jsx";
import UserForm from "./components/UserForm.jsx";
import UserList from "./components/UserList.jsx";
import Sidebar from "./components/Sidebar.jsx";
import ProtectedRoute from "./components/ProtectedRoute.jsx";
import ErrorBoundary from "./components/ErrorBoundary.jsx";

import Login from "./pages/Login.jsx";
import NotFound from "./pages/NotFound.jsx";
import useAuth from "./hooks/useAuth.js";

import { getUsers } from "./services/userService.js";

import "./App.css";

function App() {
  // Load saved users from localStorage
  const [users, setUsers] = useState(() => {
    try {
      const savedUsers = localStorage.getItem("student_management_users");

      if (savedUsers !== null) {
        const parsedUsers = JSON.parse(savedUsers);
        return Array.isArray(parsedUsers) ? parsedUsers : [];
      }

      return [];
    } catch {
      localStorage.removeItem("student_management_users");
      return [];
    }
  });

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const [search, setSearch] = useState("");
  const [sortOrder, setSortOrder] = useState("A-Z");
  const [currentPage, setCurrentPage] = useState(1);

  const [newName, setNewName] = useState("");
  const [newEmail, setNewEmail] = useState("");
  const [formError, setFormError] = useState("");
  const [successMessage, setSuccessMessage] = useState("");

  const { isAuthenticated, login, logout } = useAuth();

  // Load saved users or fetch from API
  useEffect(() => {
    let isMounted = true;

    const savedUsers = localStorage.getItem("student_management_users");

    if (savedUsers !== null) {
      setLoading(false);
      return;
    }

    getUsers()
      .then((data) => {
        if (isMounted) {
          setUsers(data);
          setLoading(false);
          setError("");
        }
      })
      .catch(() => {
        if (isMounted) {
          setError("Could not load users. Please try again.");
          setLoading(false);
        }
      });

    return () => {
      isMounted = false;
    };
  }, []);

  // Save users to localStorage
  useEffect(() => {
    if (!loading && !error) {
      localStorage.setItem(
        "student_management_users",
        JSON.stringify(users)
      );
    }
  }, [users, loading, error]);

  // Add user
  const addUser = useCallback((e) => {
    e.preventDefault();

    setSuccessMessage("");
    setFormError("");

    if (newName.trim() === "" || newEmail.trim() === "") {
      setFormError("Please fill in all fields!");
      return;
    }

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailPattern.test(newEmail.trim())) {
      setFormError("Please enter a valid email address!");
      return;
    }

    const newUser = {
      id: Date.now(),
      name: newName.trim(),
      email: newEmail.trim()
    };

    setUsers((previousUsers) => [...previousUsers, newUser]);

    setNewName("");
    setNewEmail("");
    setFormError("");
    setCurrentPage(1);
    setSuccessMessage("User added successfully!");
  }, [newName, newEmail]);

  // Delete user
  const deleteUser = useCallback((userId) => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this user?"
    );

    if (confirmDelete) {
      setUsers((previousUsers) =>
        previousUsers.filter((user) => user.id !== userId)
      );

      setSuccessMessage("User deleted successfully!");
      setFormError("");
    }
  }, []);

  // Edit user
  const editUser = useCallback((userId) => {
    const selectedUser = users.find((user) => user.id === userId);

    if (!selectedUser) return;

    const updatedName = prompt("Enter new name:", selectedUser.name);

    if (updatedName === null || updatedName.trim() === "") return;

    const updatedEmail = prompt("Enter new email:", selectedUser.email);

    if (updatedEmail === null || updatedEmail.trim() === "") return;

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailPattern.test(updatedEmail.trim())) {
      alert("Please enter a valid email address!");
      return;
    }

    setUsers((previousUsers) =>
      previousUsers.map((user) =>
        user.id === userId
          ? {
              ...user,
              name: updatedName.trim(),
              email: updatedEmail.trim()
            }
          : user
      )
    );

    setSuccessMessage("User updated successfully!");
    setFormError("");
  }, [users]);

  // Filter users
  const filteredUsers = useMemo(() => {
    const searchText = search.trim().toLowerCase();

    return users.filter((user) =>
      user.name.toLowerCase().includes(searchText) ||
      user.email.toLowerCase().includes(searchText)
    );
  }, [users, search]);

  // Sort users
  const sortedUsers = useMemo(() => {
    return [...filteredUsers].sort((a, b) => {
      if (sortOrder === "A-Z") {
        return a.name.localeCompare(b.name);
      }

      return b.name.localeCompare(a.name);
    });
  }, [filteredUsers, sortOrder]);

  // Pagination
  const usersPerPage = 5;
  const totalPages = Math.ceil(sortedUsers.length / usersPerPage);
  const startIndex = (currentPage - 1) * usersPerPage;

  const currentUsers = sortedUsers.slice(
    startIndex,
    startIndex + usersPerPage
  );

  // Dashboard
  const dashboardPage = (
    <>
      <Header />

      <div style={{ display: "flex", justifyContent: "flex-end" }}>
        <button onClick={logout}>Logout</button>
      </div>

      <h2>Dashboard Summary</h2>

      <div className="summary-cards">
        <div className="summary-card">
          <h3>Total Users</h3>
          <p>{users.length}</p>
        </div>

        <div className="summary-card">
          <h3>Current Page</h3>
          <p>{currentPage}</p>
        </div>

        <div className="summary-card">
          <h3>Total Pages</h3>
          <p>{totalPages || 1}</p>
        </div>
      </div>

      <h2>Search Users</h2>

      <input
        type="text"
        placeholder="Search by name or email..."
        value={search}
        onChange={(e) => {
          setSearch(e.target.value);
          setCurrentPage(1);
        }}
      />

      <br /><br />

      <label>Sort Users: </label>

      <select
        value={sortOrder}
        onChange={(e) => setSortOrder(e.target.value)}
      >
        <option value="A-Z">A-Z</option>
        <option value="Z-A">Z-A</option>
      </select>

      <hr />

      <UserForm
        newName={newName}
        setNewName={setNewName}
        newEmail={newEmail}
        setNewEmail={setNewEmail}
        formError={formError}
        addUser={addUser}
      />

      {successMessage && (
        <p className="success-message" role="status">
          {successMessage}
        </p>
      )}

      {loading && <p>Loading users...</p>}
      {error && <p style={{ color: "red" }}>{error}</p>}

      {!loading && !error && (
        <>
          <UserList
            users={currentUsers}
            editUser={editUser}
            deleteUser={deleteUser}
          />

          <button
            onClick={() => setCurrentPage((page) => page - 1)}
            disabled={currentPage === 1}
          >
            Previous
          </button>

          {" "}
          Page {currentPage} of {totalPages || 1}
          {" "}

          <button
            onClick={() => setCurrentPage((page) => page + 1)}
            disabled={currentPage >= totalPages}
          >
            Next
          </button>
        </>
      )}
    </>
  );

  return (
    <ErrorBoundary>
      <Routes>
        <Route
          path="/login"
          element={
            isAuthenticated
              ? <Navigate to="/" replace />
              : <Login onLogin={login} />
          }
        />

        <Route
          path="/"
          element={
            <ProtectedRoute isAuthenticated={isAuthenticated}>
              <div className="dashboard-layout">
                <Sidebar />
                <main className="main-content">
                  {dashboardPage}
                </main>
              </div>
            </ProtectedRoute>
          }
        />

        <Route
          path="/students"
          element={
            <ProtectedRoute isAuthenticated={isAuthenticated}>
              <div className="dashboard-layout">
                <Sidebar />
                <main className="main-content">
                  <Header />
                  <button onClick={logout}>Logout</button>
                  <h2>Students</h2>

                  {successMessage && (
                    <p className="success-message" role="status">
                      {successMessage}
                    </p>
                  )}

                  {loading && <p>Loading students...</p>}
                  {error && <p>{error}</p>}

                  {!loading && !error && (
                    <UserList
                      users={users}
                      editUser={editUser}
                      deleteUser={deleteUser}
                    />
                  )}
                </main>
              </div>
            </ProtectedRoute>
          }
        />

        <Route
          path="/reports"
          element={
            <ProtectedRoute isAuthenticated={isAuthenticated}>
              <div className="dashboard-layout">
                <Sidebar />
                <main className="main-content">
                  <Header />
                  <button onClick={logout}>Logout</button>
                  <h2>Reports</h2>
                  <p>Reports page is coming soon.</p>
                  <p>Total Users: {users.length}</p>
                </main>
              </div>
            </ProtectedRoute>
          }
        />

        <Route
          path="/settings"
          element={
            <ProtectedRoute isAuthenticated={isAuthenticated}>
              <div className="dashboard-layout">
                <Sidebar />
                <main className="main-content">
                  <Header />
                  <button onClick={logout}>Logout</button>
                  <h2>Settings</h2>
                  <p>Settings page is coming soon.</p>
                </main>
              </div>
            </ProtectedRoute>
          }
        />

        <Route path="*" element={<NotFound />} />
      </Routes>
    </ErrorBoundary>
  );
}

export default App;
