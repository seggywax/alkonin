import React, { useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { MY_WORKS } from '../data/works';
import './WorkDetail.css';

// Импорт стилей PhotoSwipe
import 'photoswipe/dist/photoswipe.css';
import { Gallery, Item } from 'react-photoswipe-gallery';

const WorkDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const work = MY_WORKS.find(w => w.id === id);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [id]);

  if (!work) return <div>Work not found</div>;

  return (
    <div className="work-detail-page">
      <button 
        className="back-btn" 
        onClick={() => {
          navigate('/');
          setTimeout(() => {
            const element = document.getElementById('gallery');
            if (element) {
              element.scrollIntoView({ behavior: 'auto' });
            }
          }, 50);
        }}
      >
        Back to gallery
      </button>
      
      <div className="work-layout">
        <div className="work-info-col">
          <h1>{work.title}</h1>
          <div className="meta">
            <p><strong>Year:</strong> {work.year}</p>
            <p><strong>Size:</strong> {work.size}</p>
            <p><strong>Category:</strong> {work.category}</p>
          </div>
          <p className="desc">{work.description}</p>
        </div>

        <div className="work-images-col">
          {/* Оборачиваем все изображения в общую галерею */}
          <Gallery options={{ bgOpacity: 0.88, showHideAnimationType: 'fade', bgClickAction: 'close' }}>
            <div className="images-slider">
              
              {/* Главная картинка */}
              <Item
                original={work.images.full}
                thumbnail={work.images.full} // или preview, если есть
                width="2209" // Библиотеке нужны размеры для расчета зума
                height="3142"
              >
                {({ ref, open }) => (
                  <div className="slide">
                    <img 
                      ref={ref} 
                      onClick={open} 
                      src={work.images.full} 
                      alt={work.title} 
                      className="detail-img" 
                      style={{ cursor: 'zoom-in' }}
                    />
                  </div>
                )}
              </Item>
              
              {/* Дополнительные детали */}
              {work.details.map(detail => (
                <Item
                  key={detail.id}
                  original={detail.full}
                  thumbnail={detail.full}
                  width="1350"
                  height="1920"
                >
                  {({ ref, open }) => (
                    <div className="slide">
                      <img 
                        ref={ref} 
                        onClick={open} 
                        src={detail.full} 
                        alt="Detail" 
                        className="detail-img" 
                        style={{ cursor: 'zoom-in' }}
                      />
                    </div>
                  )}
                </Item>
              ))}
            </div>
          </Gallery >
        </div>
      </div>
    </div>
  );
};

export default WorkDetail;