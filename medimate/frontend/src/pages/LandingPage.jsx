import React from 'react';
import { Link } from 'react-router-dom';

function LandingPage() {
  const containerStyle = {
    minHeight: '100vh',
    display: 'flex',
    flexDirection: 'column',
    backgroundColor: '#f8f9fa',
  };

  const headerStyle = {
    padding: '20px 40px',
    backgroundColor: '#ffffff',
    boxShadow: '0 2px 4px rgba(0,0,0,0.1)',
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
  };

  const logoStyle = {
    fontSize: '28px',
    fontWeight: 'bold',
    color: '#646cff',
  };

  const navButtonsStyle = {
    display: 'flex',
    gap: '15px',
  };

  const heroStyle = {
    flex: 1,
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    justifyContent: 'center',
    padding: '60px 20px',
    textAlign: 'center',
    backgroundColor: '#ffffff',
  };

  const heroTitleStyle = {
    fontSize: '48px',
    fontWeight: 'bold',
    marginBottom: '20px',
    color: '#213547',
  };

  const heroSubtitleStyle = {
    fontSize: '20px',
    color: '#666',
    marginBottom: '40px',
    maxWidth: '600px',
  };

  const ctaButtonsStyle = {
    display: 'flex',
    gap: '20px',
    marginBottom: '60px',
  };

  const primaryButtonStyle = {
    padding: '15px 40px',
    fontSize: '18px',
    fontWeight: 'bold',
    backgroundColor: '#646cff',
    color: '#ffffff',
    border: 'none',
    borderRadius: '8px',
    cursor: 'pointer',
    textDecoration: 'none',
    display: 'inline-block',
    transition: 'background-color 0.3s',
  };

  const secondaryButtonStyle = {
    padding: '15px 40px',
    fontSize: '18px',
    fontWeight: 'bold',
    backgroundColor: '#ffffff',
    color: '#646cff',
    border: '2px solid #646cff',
    borderRadius: '8px',
    cursor: 'pointer',
    textDecoration: 'none',
    display: 'inline-block',
    transition: 'background-color 0.3s, color 0.3s',
  };

  const featuresStyle = {
    padding: '60px 20px',
    backgroundColor: '#f8f9fa',
  };

  const featuresTitleStyle = {
    fontSize: '36px',
    fontWeight: 'bold',
    textAlign: 'center',
    marginBottom: '50px',
    color: '#213547',
  };

  const featuresGridStyle = {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
    gap: '30px',
    maxWidth: '1200px',
    margin: '0 auto',
  };

  const featureCardStyle = {
    padding: '30px',
    backgroundColor: '#ffffff',
    borderRadius: '12px',
    boxShadow: '0 4px 6px rgba(0,0,0,0.1)',
    textAlign: 'center',
  };

  const featureIconStyle = {
    fontSize: '48px',
    marginBottom: '15px',
  };

  const featureTitleStyle = {
    fontSize: '22px',
    fontWeight: 'bold',
    marginBottom: '10px',
    color: '#213547',
  };

  const featureDescStyle = {
    fontSize: '16px',
    color: '#666',
    lineHeight: '1.6',
  };

  const footerStyle = {
    padding: '30px 20px',
    backgroundColor: '#213547',
    color: '#ffffff',
    textAlign: 'center',
  };

  const linkStyle = {
    color: '#646cff',
    textDecoration: 'none',
    fontWeight: '500',
  };

  return (
    <div style={containerStyle}>
      <header style={headerStyle}>
        <div style={logoStyle}>MediMate</div>
        <div style={navButtonsStyle}>
          <Link to="/login" style={linkStyle}>
            Login
          </Link>
          <Link to="/register" style={linkStyle}>
            Register
          </Link>
        </div>
      </header>

      <section style={heroStyle}>
        <h1 style={heroTitleStyle}>Welcome to MediMate</h1>
        <p style={heroSubtitleStyle}>
          A comprehensive healthcare management system connecting patients with doctors.
          Schedule appointments, share medical posts, chat with healthcare professionals,
          and manage your health journey all in one place.
        </p>
        <div style={ctaButtonsStyle}>
          <Link
            to="/register"
            style={primaryButtonStyle}
            onMouseEnter={(e) => e.target.style.backgroundColor = '#535bf2'}
            onMouseLeave={(e) => e.target.style.backgroundColor = '#646cff'}
          >
            Get Started
          </Link>
          <Link
            to="/login"
            style={secondaryButtonStyle}
            onMouseEnter={(e) => {
              e.target.style.backgroundColor = '#646cff';
              e.target.style.color = '#ffffff';
            }}
            onMouseLeave={(e) => {
              e.target.style.backgroundColor = '#ffffff';
              e.target.style.color = '#646cff';
            }}
          >
            Login
          </Link>
        </div>
      </section>

      <section style={featuresStyle}>
        <h2 style={featuresTitleStyle}>Key Features</h2>
        <div style={featuresGridStyle}>
          <div style={featureCardStyle}>
            <div style={featureIconStyle}>📅</div>
            <h3 style={featureTitleStyle}>Appointments</h3>
            <p style={featureDescStyle}>
              Easily schedule and manage appointments with healthcare professionals.
              Track appointment status and receive timely notifications.
            </p>
          </div>

          <div style={featureCardStyle}>
            <div style={featureIconStyle}>📝</div>
            <h3 style={featureTitleStyle}>Medical Posts</h3>
            <p style={featureDescStyle}>
              Share health concerns, ask questions, and get expert advice from doctors.
              Browse medical posts and engage with the community.
            </p>
          </div>

          <div style={featureCardStyle}>
            <div style={featureIconStyle}>💬</div>
            <h3 style={featureTitleStyle}>Real-time Chat</h3>
            <p style={featureDescStyle}>
              Communicate directly with doctors through secure messaging.
              Get quick responses to your health queries.
            </p>
          </div>

          <div style={featureCardStyle}>
            <div style={featureIconStyle}>⭐</div>
            <h3 style={featureTitleStyle}>Ratings & Feedback</h3>
            <p style={featureDescStyle}>
              Rate and review your healthcare experiences. Help others make
              informed decisions about their healthcare providers.
            </p>
          </div>

          <div style={featureCardStyle}>
            <div style={featureIconStyle}>🏥</div>
            <h3 style={featureTitleStyle}>Doctor Dashboard</h3>
            <p style={featureDescStyle}>
              Healthcare professionals can manage their appointments, respond to
              patient queries, and track their practice analytics.
            </p>
          </div>

          <div style={featureCardStyle}>
            <div style={featureIconStyle}>👤</div>
            <h3 style={featureTitleStyle}>Patient Portal</h3>
            <p style={featureDescStyle}>
              Access your complete medical history, view appointments, and
              manage your health records in one secure location.
            </p>
          </div>
        </div>
      </section>

      <footer style={footerStyle}>
        <p>© 2024 MediMate - Healthcare Management System | DBMS Project</p>
      </footer>
    </div>
  );
}

export default LandingPage;
