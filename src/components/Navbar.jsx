import React from 'react';
import { Link } from 'react-router-dom';
import { Box } from 'lucide-react';
import '../css/Navbar.css';

const Navbar = () => {
  return (
    <nav className="navbar-wrapper container-fluid d-flex justify-content-center">
      <div className="navbar-island d-flex justify-content-between align-items-center">
        
        {/* Brand */}
        <Link to="/" className="nav-brand d-flex align-items-center text-decoration-none">
          <div className="logo-icon d-flex align-items-center justify-content-center">
            <Box size={20} color="white" />
          </div>
          <span className="brand-name ms-2">Toolbox<span className="accent">.</span></span>
        </Link>

        {/* Links - Hidden on small screens using Bootstrap's d-none d-md-flex */}
        <div className="nav-links d-none d-md-flex align-items-center">
          <Link to="/apis" className="nav-link mx-3">APIs</Link>
          <Link to="/docs" className="nav-link mx-3">Docs</Link>
          <Link to="/pricing" className="nav-link mx-3">Pricing</Link>
        </div>

        {/* Actions */}
        <div className="nav-actions">
          <button className="btn-custom">Get Access</button>
        </div>
        
      </div>
    </nav>
  );
};

export default Navbar;