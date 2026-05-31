import React from 'react';

const LotteryCard = () => {
  return (
    <div className="mon-crd">
      <div className="crd">
        <div className="hm">
          <p>ALIHASSAN</p>
        </div>
        <div className="load">
          <img src="/Images/Loading.png" alt="" />
          <p style={{ color: 'red' }}>NFTs remaining</p>
        </div>
      </div>

      <div>
        <img src="/Images/Frame 69.png" alt="" />
      </div>
      <br />
      <div>
        <button type="button" className="btn btn-light">
          Prices
        </button>
        <button type="button" className="btn btn-danger">
          Buy Now
        </button>
      </div>
    </div>
  );
};

const Lottery = () => {
  return (
    <section className="lottery">
      <div className="lottery-head">
        <h1>Lottery</h1>
        <br />
        <p>
          Lorem ipsum dolor, sit amet consectetur adipisicing elit. Aspernatur
          pariatur, itaque similique, quaerat fuga eligendi placeat, dolor illum
          reiciendis error
        </p>
        <p>
          repellendus dignissimos rerum impedit veritatis fugit eaque? Ipsam,
          repudiandae quis.
        </p>
      </div>
      <br />
      <br />
      <div className="lottery-crd">
        <LotteryCard />
        <LotteryCard />
        <LotteryCard />
      </div>
    </section>
  );
};

export default Lottery;
