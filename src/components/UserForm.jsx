
function UserForm({
  newName,
  setNewName,
  newEmail,
  setNewEmail,
  formError,
  addUser
}) {
  return (
    <>
      <h2>Add New User</h2>

      <form onSubmit={addUser}>
        <input
          type="text"
          placeholder="Enter name"
          value={newName}
          onChange={(e) => setNewName(e.target.value)}
        />

        <br /><br />

        <input
          type="text"
          placeholder="Enter email"
          value={newEmail}
          onChange={(e) => setNewEmail(e.target.value)}
        />

        <br /><br />

        {formError && (
          <p style={{ color: "red" }}>{formError}</p>
        )}

        <button type="submit">Add User</button>
      </form>

      <hr />
    </>
  );
}

export default UserForm;
