
function UserList({ users, editUser, deleteUser }) {
  return (
    <div className="table-container">
      <h2>Student List</h2>

      {users.length === 0 ? (
        <p className="empty-message">No users found.</p>
      ) : (
        <table className="student-table">
          <thead>
            <tr>
              <th>ID</th>
              <th>Student Name</th>
              <th>Email Address</th>
              <th>Actions</th>
            </tr>
          </thead>

          <tbody>
            {users.map((user, index) => (
              <tr key={user.id}>
                <td>{index + 1}</td>

                <td className="student-name">
                  {user.name}
                </td>

                <td>{user.email}</td>

                <td className="action-buttons">
                  <button
                    className="edit-btn"
                    onClick={() => editUser(user.id)}
                  >
                    Edit
                  </button>

                  <button
                    className="delete-btn"
                    onClick={() => deleteUser(user.id)}
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}

export default UserList;
