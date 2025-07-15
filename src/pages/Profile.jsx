import React, { useState } from "react";
import "../styles/Profile.css"; // ✅ FIXED PATH

const Profile = () => {
  const [showDropdown, setShowDropdown] = useState(false);

  const toggleDropdown = () => {
    setShowDropdown(!showDropdown);
  };

  const handleLogout = () => {
    alert("Logged out successfully!");
    window.location.href = "/";
  };

  return (
    <div className="profile-container">
      {/* Top Header */}
      <header className="profile-header">
        <h2 className="brand">SLATE</h2>

        <div className="top-user-section">
          <img
            src="https://cdn-icons-png.flaticon.com/512/3135/3135715.png"
            alt="User"
            className="user-icon"
            onClick={toggleDropdown}
          />
          {showDropdown && (
            <div className="dropdown-menu">
              <div className="user-info">
                <strong>Avinash avi</strong>
                <p className="email">aavi5596@gmail.com</p>
              </div>
              <hr />
              <div className="dropdown-links">
                <p className="link">Your settings</p>
                <p className="link logout" onClick={handleLogout}>Log out</p>
              </div>
            </div>
          )}
        </div>
      </header>

      {/* Sidebar */}
      <aside className="sidebar">
        <div className="sidebar-top">
          <img
            src="https://cdn-icons-png.flaticon.com/512/3135/3135715.png"
            alt="User"
            className="sidebar-avatar"
          />
          <span>AVINASH ⌄</span>
        </div>

        <div className="nav-section">
          <h4>Slate</h4>
          <input className="search" type="text" placeholder="🔍 Search" />

          <div className="workspace-section">
            <p>🗂 Workspaces <button className="plus-btn">+</button></p>
            <select>
              <option>Private</option>
            </select>
            <p className="my-workspaces">My Workspaces <span className="badge">1</span></p>
          </div>
        </div>
      </aside>

      {/* Main Workspace */}
      <main className="main-content">
        <h3>My Workspaces</h3>
        <table className="workspace-table">
          <thead>
            <tr>
              <th>Name</th>
              <th>Responses</th>
              <th>Completion</th>
              <th>Updated</th>
              <th>Integrations</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>My new form</td>
              <td>—</td>
              <td>—</td>
              <td>28 May 2025</td>
              <td>—</td>
            </tr>
          </tbody>
        </table>
      </main>
    </div>
  );
};

export default Profile;
