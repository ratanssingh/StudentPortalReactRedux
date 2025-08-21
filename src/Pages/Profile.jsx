function Profile() {
  const user = localStorage.getItem("token");
  return (
    <div>
      <h2>Profile Page</h2>
      <p>
        Logged in as: <strong>{user}</strong>
      </p>
    </div>
  );
}

export default Profile;