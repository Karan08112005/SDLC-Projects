import React from 'react';

const Footer = () => {
  return (
    <section>
      <div className="footer">
        <div className="cont-1">
          <div>
            <h1>ALIHASSAN</h1>
          </div>
          <br />

          <div className="address">
            <h4>Business Address</h4>
            <p>123 Street,Newyork</p>
            <p>USA</p>
          </div>
          <br />
          <div className="email">
            <h4>Email</h4>
            <p>hello@beechain.io</p>
            <p>contact@blockchain.io</p>
          </div>
          <br />
          <br />
        </div>

        <div className="cont-2">
          <div className="docs">
            <h4>Docs</h4>
            <p>FAQs</p>
            <p>White paper</p>
            <p>Rewards</p>
          </div>
        </div>

        <div className="cont-3">
          <div className="letter">
            <h4>News Letter</h4>
            <p>Lorem ipsum dolor sit amet, consectetur adipisicing elit.</p>
            <p>incidunt voluptate quisquam repudiandae.</p>
            <p>Dolores quam.</p>
            <br />
            <p>Lorem ipsum dolor, sit amet consectetur adipisicing elit.</p>
            <br />
            <input type="text" placeholder=" Email Adderss" />
            <i className="fa-solid fa-arrow-right"></i>
          </div>
        </div>
      </div>
      <div className="copy">
        <p>All Rights Reseved@2025</p>
      </div>
    </section>
  );
};

export default Footer;
