import React from 'react';

const brandData = [
  { name: 'ABBC', image: '/Images/ABBC.png' },
  { name: 'XPA', image: '/Images/xpa.png' },
  { name: 'Binance BUSD', image: '/Images/busd.png' },
  { name: 'Etherium', image: '/Images/etherium.png' },
  { name: 'Amber', image: '/Images/amber.png' },
  { name: 'Bitcoin', image: '/Images/bitcoin.png' },
  { name: 'Blockport', image: '/Images/blackport.png' },
  { name: 'Bibox', image: '/Images/bibox.png' },
  { name: 'Bluezelle', image: '/Images/bluezelle.png' },
  { name: 'KUCOIN', image: '/Images/kucoin.png' },
  { name: 'TRX', image: '/Images/TRX.png' },
  { name: 'All Sports', image: '/Images/all sports.png' },
];

const Company = () => {
  return (
    <section className="company">
      <div className="company-slider">
        <div className="slide-track">
          {/* First set of brands */}
          {brandData.map((brand, index) => (
            <div key={index} className="brand">
              <p>
                <img src={brand.image} alt={brand.name} />
                {brand.name}
              </p>
            </div>
          ))}
          {/* Duplicate for smooth infinite loop */}
          {brandData.map((brand, index) => (
            <div key={`dup-${index}`} className="brand">
              <p>
                <img src={brand.image} alt={brand.name} />
                {brand.name}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Company;
