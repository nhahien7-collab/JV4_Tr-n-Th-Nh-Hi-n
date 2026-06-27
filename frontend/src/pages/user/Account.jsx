function Account({ user }) {
  if (!user) return null;

  return (
    <div className="account-page">
      <div className="account-card">
        <h1><span>moore</span> account</h1>

        <h2>My Info</h2>

        <div className="account-row">
          <div>
            <p>Email</p>
            <h3>{user.email}</h3>
          </div>
        </div>

        <div className="account-row">
          <div>
            <p>Nickname</p>
            <h3>{user.fullName || "Member"}</h3>
          </div>
          <button>Change</button>
        </div>

        <div className="account-row">
          <div>
            <p>Name</p>
            <h3>{user.fullName || "Chưa cập nhật"}</h3>
          </div>
          <button>Change</button>
        </div>

        <div className="account-row">
          <div>
            <p>Password</p>
            <h3>••••••••••</h3>
          </div>
          <button>Change</button>
        </div>

        <div className="account-row">
          <div>
            <p>Country/Region of Residence</p>
            <h3>Viet Nam</h3>
            <small>You can change this setting only once every 30 days.</small>
          </div>
          <button>Change</button>
        </div>
      </div>
    </div>
  );
}

export default Account;