import React from 'react';
import { Box, Github, Twitter, Linkedin } from 'lucide-react';
import '../css/Footer.css';

const Footer = () => {
  return (
    <footer className="footer-section">
      <div className="container">
        {/* Subtle separator line with a glow */}
        <div className="footer-divider mb-5"></div>
        
        <div className="row gy-4 text-center text-md-start">
          {/* Brand and Description */}
          <div className="col-md-4">
            <div className="footer-brand d-flex align-items-center justify-content-center justify-content-md-start mb-3">
              <Box className="text-primary" size={24} />
              <span className="ms-2 fw-bold fs-4 text-white">Toolbox<span className="text-primary">.</span></span>
            </div>
            <p className="footer-text small">
              The ultimate micro-API hub for modern developers. 
              One subscription, infinite possibilities.
            </p>
          </div>

          {/* Quick Links */}
          <div className="col-md-2 offset-md-2">
            <h6 className="text-white fw-bold mb-3">Product</h6>
            <ul className="list-unstyled footer-links">
              <li><a href="#apis">All APIs</a></li>
              <li><a href="#pricing">Pricing</a></li>
              <li><a href="#docs">Documentation</a></li>
            </ul>
          </div>

          {/* Company/Legal */}
          <div className="col-md-2">
            <h6 className="text-white fw-bold mb-3">Support</h6>
            <ul className="list-unstyled footer-links">
              <li><a href="mailto:hello@toolbox.dev">Contact</a></li>
              <li><a href="#terms">Terms of Service</a></li>
              <li><a href="#privacy">Privacy</a></li>
            </ul>
          </div>

          {/* Socials */}
          <div className="col-md-2">
            <h6 className="text-white fw-bold mb-3">Connect</h6>
            <div className="d-flex gap-3 justify-content-center justify-content-md-start">
              <a href="#" className="social-icon"><Github size={20} /></a>
              <a href="#" className="social-icon"><Twitter size={20} /></a>
              <a href="#" className="social-icon"><Linkedin size={20} /></a>
            </div>
          </div>
        </div>

        <div className="row mt-5">
          <div className="col text-center">
            <p className="copyright-text footer-text">
              © {new Date().getFullYear()} Toolbox API Hub. Built by a human for humans.
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;