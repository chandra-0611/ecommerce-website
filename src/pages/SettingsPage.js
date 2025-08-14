import React from 'react';
import { Link } from 'react-router-dom';
import { Settings, ArrowLeft } from 'lucide-react';
import './SettingsPage.css';

const SettingsPage = () => {
  return (
    <div className="settings-page">
      <div className="container">
        <div className="settings-header">
          <Link to="/" className="back-link">
            <ArrowLeft size={20} />
            Back to Home
          </Link>
          <h1>Settings</h1>
        </div>
        
        <div className="settings-content">
          <div className="settings-card">
            <Settings size={60} />
            <h2>Settings Coming Soon</h2>
            <p>We're working on bringing you more customization options!</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SettingsPage; 