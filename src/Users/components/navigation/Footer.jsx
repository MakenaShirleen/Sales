// src/Users/components/navigation/Footer.jsx
import { Link } from 'react-router-dom';
import "./Footer.css";

function Footer() {
    return (
        <footer className="footer">
            <div className="footer-content">
                <div className="footer-section">
                    <h3>Sales Website</h3>
                    <p>Providing quality commodities at affordable prices to our campus community.</p>
                </div>
                
                <div className="footer-section">
                    <h3>Admin Login</h3>
                    <ul>
                        <li>
                            <Link to="/admin/login">Login</Link>
                        </li>
                    </ul>
                </div>
                
                <div className="footer-section">
                    <h3>Contact Us</h3>
                    <p>Email: sales@dkut.ac.ke</p>

                    <h3>Feedback</h3>
                    <a href='https://docs.google.com/forms/d/e/1FAIpQLScYlPIr-f1-Xb_mZigJ-Pe9bBnww9y5s_kU95bxyACyhHFa4w/formResponse' target="_blank" rel="noopener noreferrer">
                        Submit feedback
                    </a>
                </div>
            </div>
            <div className="copyright">
                &copy; {new Date().getFullYear()} Designed and Developed by SDC. All Rights Reserved.
            </div>
        </footer>
    );
}

export default Footer;
