import React from 'react';

const Banner = () => {
  return (
    <>
      <br />
      <br />
      <br />
      <section className="banner">
        <div className="icon center-icon">
          <img src="/Images/Shield icon.png" alt="" width="100px" />
        </div>

        <div className="icon left-top">
          <img src="/Images/Bitcoin-1.png" alt="" width="100px" />
        </div>

        <div className="icon right-top">
          <img src="/Images/M-Coin icon.png" alt="" width="100px" />
        </div>

        <div className="banner-content">
          <p>
            Lorem ipsum dolor sit amet consectetur adipisicing elit. Atque nihil
            ab nostrum animi consequatur quasi
          </p>
          <p>nam dolores tempora aut reprehenderit!</p>
          <br />
          <br />
          <button className="btn btn-danger">Call To Action</button>
        </div>

        <div className="icon left-bottom">
          <img src="/Images/Daimond icon.png" alt="" width="100px" />
        </div>

        <div className="icon right-bottom">
          <img src="/Images/Suitcase icon.png" alt="" width="100px" />
        </div>
      </section>
    </>
  );
};

export default Banner;
