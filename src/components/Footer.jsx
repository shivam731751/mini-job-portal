
function Footer() {
  return (
    <footer className="footer">
      <div className="footer-content">
        <div className="footer-brand">
          <h2>Mini<span>Job</span></h2>
          <p>Find opportunities. Build your future.</p>
        </div>

        <div className="footer-links">
          <a href="/">Latest Jobs</a>
          <a href="/add-job">Add a Job</a>
          <a href="/my-applications">My Applications</a>
        </div>
      </div>

      <div className="footer-bottom">
        <p>
          © {new Date().getFullYear()} MiniJob. All rights reserved.
        </p>
        <p>Made with React & MERN Stack</p>
      </div>
    </footer>
  );
}

export default Footer;
