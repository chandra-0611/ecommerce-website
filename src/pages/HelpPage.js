import React from 'react';
import { Link } from 'react-router-dom';
import { HelpCircle, ArrowLeft } from 'lucide-react';
import './HelpPage.css';

const HelpPage = () => {
  return (
    <div className="help-page">
      <div className="container">
        <div className="help-header">
          <Link to="/" className="back-link">
            <ArrowLeft size={20} />
            Back to Home
          </Link>
          <h1>Help & Support</h1>
        </div>
        
        <div className="help-content">
          <div className="help-card">
            <HelpCircle size={60} />
            <h2>How can we help you?</h2>
            <p>Our support team is here to assist you with any questions or concerns.</p>
            <div className="contact-info">
              <p>📧 Email: support@techstore.com</p>
              <p>📞 Phone: +91 98765 43210</p>
              <p>🕒 Hours: Mon-Fri 9AM-6PM IST</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default HelpPage; 