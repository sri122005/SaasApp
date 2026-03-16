import React, { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import { projectService } from '../services/projects';
import { userService } from '../services/users';
import { Users, FolderKanban, Activity } from 'lucide-react';
import './Dashboard.css';

const Dashboard = () => {
  const { user } = useAuth();
  const [stats, setStats] = useState({ projects: 0, users: 0 });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchStats = async () => {
      try {
        const [projectsRes, usersRes] = await Promise.all([
          projectService.getAllProjects(),
          userService.getAllUsers()
        ]);
        setStats({
          projects: projectsRes.length,
          users: usersRes.length
        });
      } catch (err) {
        console.error("Failed to fetch dashboard stats", err);
      } finally {
        setLoading(false);
      }
    };
    fetchStats();
  }, []);

  return (
    <div className="dashboard animate-fade-in">
      <div className="page-header">
        <h1 className="page-title">Dashboard</h1>
      </div>
      
      <div className="welcome-banner">
        <h2>Welcome back, {user?.name}!</h2>
        <p>Here's what's happening in your workspace today.</p>
      </div>

      {loading ? (
        <div className="loading-state">Loading dashboard...</div>
      ) : (
        <div className="stats-grid">
          <div className="stat-card">
            <div className="stat-icon bg-primary-light">
              <FolderKanban size={24} className="text-primary" />
            </div>
            <div className="stat-info">
              <h3 className="stat-value">{stats.projects}</h3>
              <p className="stat-label">Total Projects</p>
            </div>
          </div>
          
          <div className="stat-card">
            <div className="stat-icon bg-secondary-light">
              <Users size={24} className="text-secondary" />
            </div>
            <div className="stat-info">
              <h3 className="stat-value">{stats.users}</h3>
              <p className="stat-label">Team Members</p>
            </div>
          </div>
          
          <div className="stat-card">
            <div className="stat-icon bg-warning-light">
              <Activity size={24} className="text-warning" />
            </div>
            <div className="stat-info">
              <h3 className="stat-value">Active</h3>
              <p className="stat-label">System Status</p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Dashboard;
