import '../styles/Footer.css'

function Footer() {
  return (
    <footer className="footer">
      <div className="footer-content">
        <div className="footer-links">
          <a href="#about">About</a>
          <a href="#terms">Terms of Service</a>
          <a href="#privacy">Privacy Policy</a>
          <a href="#contact">Contact</a>
          <a href="#help">Help Center</a>
        </div>
        <div className="footer-info">
          <p>&copy; 2025 Netclix. All rights reserved.</p>
          <p>Made with React and The Movie Database API</p>
        </div>
      </div>
    </footer>
  )
}

export default Footer