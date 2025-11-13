import React, { useEffect } from 'react'
import { useNavigate } from 'react-router-dom';
import './About.css';

const About = () => {
    const navigate = useNavigate();

  useEffect(() => {
      const token = localStorage.getItem("token");
        if (token && token !== "undefined" && token !== ""){
      }
      else{
        navigate("/login")
      }
   // eslint-disable-next-line
    }, [navigate]);
 
  return (
    <div className="about-container">
            <div className="about-header">
                <h1>About SecureNotes</h1>
                <p>Your private, secure space for all your notes and ideas</p>
            </div>
            
            <div className="features-grid">
                <div className="feature-card">
                    <div className="feature-icon">
                        <i className="fas fa-lock"></i>
                    </div>
                    <h3>End-to-End Encryption</h3>
                    <p>All your notes are encrypted before they leave your device, ensuring that only you can access your content.</p>
                </div>
                
                <div className="feature-card">
                    <div className="feature-icon">
                        <i className="fas fa-shield-alt"></i>
                    </div>
                    <h3>Zero-Knowledge Architecture</h3>
                    <p>We use a zero-knowledge system which means we never have access to your encryption keys or the content of your notes.</p>
                </div>
                
                <div className="feature-card">
                    <div className="feature-icon">
                        <i className="fas fa-cloud"></i>
                    </div>
                    <h3>Cloud Sync</h3>
                    <p>Access your notes from any device while maintaining complete security and privacy of your data.</p>
                </div>
            </div>
            
            <div className="security-section">
                <h2>Our Security Features</h2>
                <div className="security-features">
                    <div className="security-feature">
                        <div className="security-icon">
                            <i className="fas fa-check-circle"></i>
                        </div>
                        <div>
                            <h3>Military-Grade Encryption</h3>
                            <p>We use AES-256 encryption, the same standard adopted by governments and security experts worldwide.</p>
                        </div>
                    </div>
                    
                    <div className="security-feature">
                        <div className="security-icon">
                            <i className="fas fa-check-circle"></i>
                        </div>
                        <div>
                            <h3>Two-Factor Authentication</h3>
                            <p>Add an extra layer of security to your account with our built-in 2FA system.</p>
                        </div>
                    </div>
                    
                    <div className="security-feature">
                        <div className="security-icon">
                            <i className="fas fa-check-circle"></i>
                        </div>
                        <div>
                            <h3>Local Data Processing</h3>
                            <p>All encryption and decryption happens locally on your device, keeping your data safe in transit and at rest.</p>
                        </div>
                    </div>
                    
                    <div className="security-feature">
                        <div className="security-icon">
                            <i className="fas fa-check-circle"></i>
                        </div>
                        <div>
                            <h3>Regular Security Audits</h3>
                            <p>Our systems undergo regular independent security audits to ensure your data remains protected.</p>
                        </div>
                    </div>
                </div>
            </div>
            
            <div className="cta-section">
                <h2>Ready to Keep Your Notes Secure?</h2>
                <p>Join thousands of users who trust SecureNotes with their private thoughts and important information.</p>
                <button className="cta-button" onClick={() => navigate('/Home')}>Start Taking Notes</button>
            </div>
        </div>
  )
}

export default About