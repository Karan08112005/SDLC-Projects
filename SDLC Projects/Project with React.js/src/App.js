import React from 'react';
import Navbar from './components/Navbar';
import MainPage from './components/MainPage';
import Lottery from './components/Lottery';
import Stacking from './components/Stacking';
import Company from './components/Company';
import Dao from './components/Dao';
import Launchpad from './components/Launchpad';
import Learn from './components/Learn';
import Seed from './components/Seed';
import ThreeCards from './components/ThreeCards';
import Banner from './components/Banner';
import Footer from './components/Footer';

function App() {
  return (
    <div>
      <Navbar />
      <section className="webpage">
        <MainPage />
        <Lottery />
        <Stacking />
        <Company />
        <Dao />
        <Launchpad />
        <Learn />
        <Seed />
        <ThreeCards />
        <Banner />
        <br />
        <br />
        <br />
        <Footer />
      </section>
    </div>
  );
}

export default App;
