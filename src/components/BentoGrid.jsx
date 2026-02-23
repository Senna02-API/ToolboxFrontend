import React from 'react';
import { Mail, MapPin, QrCode, CloudSun, Database, ShieldCheck } from 'lucide-react';
import '../css/BentoGrid.css';

const BentoGrid = () => {
  return (
    <section className="bento-section container pb-5">
      <div className="row g-4">
        
        {/* Large Feature: Email Verifier */}
        <div className="col-lg-8 col-md-12">
          <div className="bento-card bento-main">
            <div className="card-content">
              <div className="icon-box blue-bg"><Mail size={24} /></div>
              <h3 className="mt-4">Email Guard Pro</h3>
              <p className="home-text">The flagship. Real-time MX record probing and burner domain detection. Protect your SaaS from junk signups instantly.</p>
              <div className="placeholder-ui">
                <div className="ui-line"></div>
                <div className="ui-line short"></div>
              </div>
            </div>
          </div>
        </div>

        {/* Small Feature: Geo Location */}
        <div className="col-lg-4 col-md-6">
          <div className="bento-card h-100">
            <div className="icon-box purple-bg"><MapPin size={24} /></div>
            <h3 className="mt-4">Geo-Data</h3>
            <p className="home-text">Identify visitor origin with city-level accuracy and ISP detection.</p>
          </div>
        </div>

        {/* Small Feature: QR Generator */}
        <div className="col-lg-4 col-md-6">
          <div className="bento-card h-100">
            <div className="icon-box orange-bg"><QrCode size={24} /></div>
            <h3 className="mt-4">QR Engine</h3>
            <p className="home-text">Generate dynamic, high-res QR codes via a single endpoint.</p>
          </div>
        </div>

        {/* Medium Feature: Weather Wrapper */}
        <div className="col-lg-8 col-md-12">
          <div className="bento-card bento-wide d-flex flex-column flex-md-row align-items-center">
            <div className="flex-grow-1">
              <div className="icon-box green-bg"><CloudSun size={24} /></div>
              <h3 className="mt-4">Atmosphere API</h3>
              <p className="home-text">Global weather, humidity, and historical climate data curated from premium sources.</p>
            </div>
            <div className="weather-stat ms-md-4 mt-4 mt-md-0">
              <span className="temp">22°C</span>
              <span className="location">Budapest</span>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
};

export default BentoGrid;