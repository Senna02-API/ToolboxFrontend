import React from 'react';
import { Zap, Terminal } from 'lucide-react';
import '../css/Hero.css';

const Hero = () => {
  return (
    <section className="hero-section container text-center">
      <div className="promo-badge-wrapper mb-3">
        <span className="promo-badge"><Zap size={14} /> Now in Public Beta</span>
      </div>
      
      <h1 className="hero-title fw-bold text-white mb-4">
        One Key. <span className="text-primary">Infinite Tools.</span>
      </h1>
      
      <p className="lead home-text mx-auto mb-5" style={{ maxWidth: '650px' }}>
        Stop managing 20 subscriptions. Access elite email verification, 
        geo-data, and AI utilities through a single C# powered gateway.
      </p>

      {/* The Interactive Console Shell */}
      <div className="console-box mx-auto">
        <div className="console-nav px-3 py-2 d-flex align-items-center">
          <Terminal size={16} className="me-2 text-muted" />
          <span className="console-file">api-test.sh</span>
        </div>
        <div className="console-body p-4 d-flex gap-2">
          <input type="text" className="form-control console-input" placeholder="test@email.com" />
          <button className="btn btn-primary px-4 fw-bold">Run</button>
        </div>
      </div>
    </section>
  );
};

export default Hero;