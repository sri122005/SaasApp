import React from 'react';
import { useAuth } from '../context/AuthContext';
import { UserCircle } from 'lucide-react';
import './Navbar.css';

const Navbar = () => {
  const { user } = useAuth();

  return (
    <header className="navbar">
      <div className="navbar-search">
        {/* Placeholder for future global search */}
      </div>
      <div className="navbar-user">
        <div className="user-info">
          <span className="user-name">{user?.name}</span>
          <span className="user-role">{user?.role}</span>
        </div>
        <div className="avatar">
          <UserCircle size={32} />
        </div>
      </div>
    </header>
  );
};

export default Navbar;
