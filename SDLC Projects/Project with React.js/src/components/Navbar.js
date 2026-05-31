import React from 'react';

const Navbar = () => {
  return (
    <section className="nav-bar">
      <nav className="navbar navbar-expand-lg navbar-dark bg-dark px-4">
        <a className="navbar-brand fw-bold" href="#" style={{ color: 'white' }}>
          ALIHASSAN
        </a>

        <button
          className="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#navbarNav"
          aria-controls="navbarNav"
          aria-expanded="false"
          aria-label="Toggle navigation"
        >
          <span className="navbar-toggler-icon"></span>
        </button>

        <div className="collapse navbar-collapse" id="navbarNav">
          <ul className="navbar-nav mx-auto mb-2 mb-lg-0">
            <li className="nav-item">
              <a className="nav-link" href="#">
                Home
              </a>
            </li>
            <li className="nav-item">
              <a className="nav-link" href="#">
                Eco System
              </a>
            </li>
            <li className="nav-item">
              <a className="nav-link" href="#">
                About Us
              </a>
            </li>
            <li className="nav-item">
              <a className="nav-link" href="#">
                Contact Us
              </a>
            </li>
            <li className="nav-item">
              <a className="nav-link" href="#">
                Winners
              </a>
            </li>
          </ul>

          <div className="nav-btn ms-lg-3">
            <button type="button" className="btn btn-warning">
              Launch App
              <img src="/Images/launch App bell.png" alt="" width="25" height="25" />
            </button>
          </div>
        </div>
      </nav>
    </section>
  );
};

export default Navbar;
