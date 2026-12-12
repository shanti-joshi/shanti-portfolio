import './App.css';

function App() {
  return (
    <div className="portfolio">
      {/* Navigation Bar */}
      <nav className="navbar">
        <h2 className="logo">Shanti Nannaram Joshi</h2>
        <div className="nav-links">
          <a href="#about">About</a>
          <a href="#skills">Skills</a>
          <a href="#education">Education</a>
          <a href="#contact">Contact</a>
        </div>
      </nav>

      {/* Hero Section */}
      {/* Hero Section */}
      <header className="hero">
        <h1>Hi, I'm Shanti Nannaram Joshi</h1>
        <p className="subtitle">M.Com (Advanced Accountancy) Student | Accounts & Admin</p>
        <p className="intro">
          Postgraduate commerce student with hands-on experience in office administration,
          Tally.ERP 9, GST fundamentals, and financial record management.
        </p>
        <div className="hero-buttons">
          <a href="#contact" className="btn">Get in Touch</a>
          <a
            href="/Shanti N Joshi - Resume.pdf"
            target="_blank"
            rel="noreferrer"
            className="btn btn-outline"
          >
            View Resume
          </a>
          <a
            href="/Shanti N Joshi - Resume.pdf"
            download="Shanti N Joshi - Resume.pdf"
            className="btn btn-outline"
          >
            Download Resume
          </a>
        </div>
      </header>

      {/* About Section */}
      <section id="about" className="section">
        <h2>About Me</h2>
        <p>
          I am currently pursuing my Master of Commerce (M.Com) in Advanced Accountancy
          at the University of Mumbai while working in school and junior college
          administration. I enjoy organizing financial data, preparing accurate accounts,
          and continuously sharpening my skills in taxation, Tally, and Excel.
        </p>
      </section>

      {/* Skills Section */}
      <section id="skills" className="section bg-light">
        <h2>Core Skills</h2>
        <div className="skills-grid">
          <div className="card">
            <h3>Accounting & Finance</h3>
            <p>Journal Entries, Ledgers, Bank Reconciliation, Balance Sheets, Cost Accounting</p>
          </div>
          <div className="card">
            <h3>Taxation</h3>
            <p>Direct & Indirect Taxes, GST Activation & Fundamentals, Input Tax Credit</p>
          </div>
          <div className="card">
            <h3>Software & Tools</h3>
            <p>Tally.ERP 9, Microsoft Excel (Formulas & Data Tracking), Google Sheets</p>
          </div>
          <div className="card">
            <h3>Office Administration</h3>
            <p>Record Keeping, Documentation, Data Entry, Academic & Office Coordination</p>
          </div>
        </div>
      </section>

      {/* Education Section */}
      <section id="education" className="section">
        <h2>Education</h2>
        <div className="edu-item">
          <h3>Master of Commerce (M.Com) — Advanced Accountancy</h3>
          <p className="edu-meta">University of Mumbai | 2026 – Present</p>
          <p>Key Subjects: Advanced Accountancy, Direct & Indirect Taxation (GST), Cost & Management Accounting, Research Methodology.</p>
        </div>
        <div className="edu-item">
          <h3>Bachelor of Commerce (B.Com)</h3>
          <p className="edu-meta">Completed</p>
          <p>Focused on Financial Accounting, Business Economics, and Auditing.</p>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="section bg-light">
        <h2>Contact Me</h2>
        <p>Open to Account Assistant, Accounting, and Office Administration roles.</p>
        <div className="contact-info">
          <p>
            <strong>Email:</strong>{' '}
            <a href="mailto:Shantijoshi113@gmail.com">Shantijoshi113@gmail.com</a>
          </p>
          <p><strong>Location:</strong> Vasai-Virar, Maharashtra, India</p>
          <p>
            <strong>LinkedIn:</strong>{' '}
            <a href="https://linkedin.com/in/yourprofile" target="_blank" rel="noreferrer">
              linkedin.com/in/yourprofile
            </a>
          </p>
        </div>
      </section>

      {/* Footer */}
      <footer className="footer">
        <p>© 2026 Shanti Nannaram Joshi. Built with React & Vite.</p>
      </footer>
    </div>
  );
}

export default App;