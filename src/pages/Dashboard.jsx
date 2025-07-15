import React from "react";
import "../styles/Dashboard.css"; 

function Dashboard() {
  return (
    <div className="dashboard-container">
      {/* Sidebar */}
      <div className="sidebar">
        <div className="user-info">
          <img
            src="https://via.placeholder.com/50"
            alt="avatar"
            className="avatar"
          />
          <span>User Name</span>
        </div>
        <input type="text" className="search" placeholder="Search..." />

        <div className="workspace-section">
          <p>
            Workspace <button className="add-btn">+</button>
          </p>
          <select className="privacy-select">
            <option value="private">Private</option>
            <option value="public">Public</option>
          </select>
          <p className="my-ws">
            My Workspaces <span className="badge">3</span>
          </p>
        </div>
      </div>

      {/* Header */}
      <div className="dashboard-header">
        <div className="left-header">
          <h2>Dashboard</h2>
        </div>
        <div className="right-header">
          <button className="create-btn">Create</button>
          <div className="user-icon">👤</div>
        </div>
      </div>

      {/* Main Content */}
      <div className="workspace-main">
        <h3>My Workspaces</h3>
        <table className="workspace-table">
          <thead>
            <tr>
              <th>Name</th>
              <th>Status</th>
              <th>Integration</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>Project A</td>
              <td>Active</td>
              <td><span className="integration-chip">Slack</span></td>
            </tr>
            <tr>
              <td>Project B</td>
              <td>In Progress</td>
              <td><span className="integration-chip">GitHub</span></td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default Dashboard;
