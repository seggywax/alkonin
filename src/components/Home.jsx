import React from 'react';
import PhotoAvatar from '../assets/mainph.png';
import AboutImg from '../assets/aboutimg.png';
import Gallery from './Gallery';
import Contact from './Contact';

const Home = () => {
  return (
    <main>
      <section className="hero" id="home">
        <div className="hero-content">
          <div className="hero-text">
            <h1>ALEXANDER<br />ALKONIN</h1>
            <p>Contemporary artist</p>
          </div>
          <div className="hero-image">
            <img src={PhotoAvatar} alt="MyPhoto" className="profile-img" />
          </div>
        </div>      
      </section>

      <section className="about" id="about">
        <div className="about-image">
          <img src={AboutImg} alt="AboutImg" className="AboutImg" />
        </div>
        <div className="about-text">
          <h2>About</h2>
          <p>Description</p>
        </div>
      </section>

      {/* Твоя галерея-барабан теперь живет здесь */}
      <section id="gallery">
        <Gallery />
      </section>

      <section className="contact" id="contact">
        <Contact/>
      </section>
    </main>
  );
};

export default Home;