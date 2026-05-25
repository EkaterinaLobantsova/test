import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import './App.css';
import './index.css';
import slide1 from './assets/image06.jpg';
import slide2 from './assets/image07.jpg';
import slide3 from './assets/image08.webp';
import slide4 from './assets/image09.webp';

function Home() {
  const images = [slide1, slide2, slide3, slide4];

  const [currentSlide, setCurrentSlide] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev === images.length - 1 ? 0 : prev + 1));
    }, 3000);

    return () => clearInterval(interval);
  }, []);

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev === images.length - 1 ? 0 : prev + 1));
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev === 0 ? images.length - 1 : prev - 1));
  };

  return (
    <div className='home'>
      <header className='header'>
        <div className='nav-links'>
          <Link to='/login'>Вход</Link>
          <Link to='/'>Регистрация</Link>
        </div>
      </header>

      <div className='slider'>
        <button className='slider-btn' onClick={prevSlide}>
          ◀
        </button>

        <img src={images[currentSlide]} alt='slide' className='slider-image' />

        <button className='slider-btn' onClick={nextSlide}>
          ▶
        </button>
      </div>
    </div>
  );
}

export default Home;
