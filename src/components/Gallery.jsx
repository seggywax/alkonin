import React, { useState, useRef, useEffect } from 'react';
import { MY_WORKS } from '../data/works';
import './Gallery.css';
import { Link } from 'react-router-dom';

const Gallery = () => {
  const arrowRef = useRef(null);
  const [activeWork, setActiveWork] = useState(MY_WORKS[0]);
  const listRef = useRef(null);
  const itemHeight = 40;

  const loopedWorks = [...MY_WORKS, ...MY_WORKS, ...MY_WORKS, ...MY_WORKS, ...MY_WORKS, ...MY_WORKS];
  
  // МОДИФИЦИРОВАННЫЙ useEffect: восстановление позиции
  useEffect(() => {
    if (listRef.current) {
      // Проверяем, есть ли сохраненная позиция
      const savedScroll = localStorage.getItem('gallery-scroll-pos');
      
      if (savedScroll) {
        listRef.current.scrollTop = parseFloat(savedScroll);
      } else {
        // Если нет — ставим дефолтную середину
        const startPosition = MY_WORKS.length * itemHeight;
        listRef.current.scrollTop = startPosition;
      }
    }
  }, []);

  const handleScroll = () => {
    const container = listRef.current;
    if (!container) return;

    const { scrollTop, offsetHeight } = container;

    // СОХРАНЯЕМ ТЕКУЩИЙ СКРОЛЛ в память при каждом движении
    localStorage.setItem('gallery-scroll-pos', scrollTop);

    // ТЕЛЕПОРТАЦИЯ (оставляем без изменений)
    const totalHeight = MY_WORKS.length * itemHeight;
    if (scrollTop <= 1) {
      container.scrollTop = totalHeight;
      return; 
    } else if (scrollTop + offsetHeight >= container.scrollHeight - 5) {
      container.scrollTop = scrollTop - totalHeight;
      return;
    }

    // МАТЕМАТИЧЕСКИЙ РАСЧЕТ АКТИВНОГО ЭЛЕМЕНТА (оставляем твой код)
    const relativeCenter = scrollTop + (offsetHeight / 2);
    const currentIndex = Math.floor(relativeCenter / itemHeight);
    const targetWork = MY_WORKS[currentIndex % MY_WORKS.length];

    if (targetWork && activeWork.id !== targetWork.id) {
      setActiveWork(targetWork);
    }
  };

  return (
    <section className="gallery">
      <h2>Gallery</h2>
      <div className="gallery-wrapper">        
       <div className="gallery-preview">
          <img 
            key={activeWork.id} 
            src={activeWork.images.preview} // ПОМЕНЯЛ: на твой новый путь к превью
            alt={activeWork.title} 
            className="preview-image" 
          />
        </div>
        <div className="gallery-list-container">
          <div className="fixed-arrow-chevron" ref={arrowRef}></div>

          <div className="gallery-list" ref={listRef} onScroll={handleScroll}>
            {loopedWorks.map((work, index) => (
              /* ПОМЕНЯЛ: div на Link и добавил путь к странице работы */
              <Link 
                to={`/work/${work.id}`} 
                key={`${work.id}-${index}`}
                className={`gallery-item ${activeWork.id === work.id ? 'active' : ''}`}
                style={{ textDecoration: 'none', color: 'inherit' }} // Чтобы убрать синий цвет ссылки
              >
                <span className="gallery-work-title">{work.title}</span>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Gallery;