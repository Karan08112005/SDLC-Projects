import React from 'react';

const NFTCard = ({ icon, title, description, linkText }) => {
  return (
    <div className="nft">
      <img src={icon} alt="" width="60px" />
      <h4>{title}</h4>
      <p>{description}</p>
      <h6>
        {linkText}<i className="fa-solid fa-arrow-right"></i>
      </h6>
    </div>
  );
};

const ThreeCards = () => {
  const cards = [
    {
      icon: '/Images/Lucky block nft.png',
      title: 'Buy your lucky block NFT',
      description:
        'Lorem ipsum dolor sit, amet consectetur adipisicing elit. Provident esse pariatur molestiae, officia et error quidem dolorum harum dignissimos debitis.',
      linkText: 'view competitions',
    },
    {
      icon: '/Images/Crypto Rewards.png',
      title: 'Earn Crypto Rewards',
      description:
        'Lorem ipsum dolor sit, amet consectetur adipisicing elit. Provident esse pariatur molestiae, officia et error quidem dolorum harum dignissimos debitis.',
      linkText: 'view all',
    },
    {
      icon: '/Images/Win Prizes.png',
      title: 'Win prizes',
      description:
        'Lorem ipsum dolor sit, amet consectetur adipisicing elit. Provident esse pariatur molestiae, officia et error quidem dolorum harum dignissimos debitis.',
      linkText: 'view all',
    },
  ];

  return (
    <section className="three">
      {cards.map((card, index) => (
        <NFTCard
          key={index}
          icon={card.icon}
          title={card.title}
          description={card.description}
          linkText={card.linkText}
        />
      ))}
    </section>
  );
};

export default ThreeCards;
