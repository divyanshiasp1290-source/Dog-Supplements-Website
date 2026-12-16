import { useEffect, useRef, useState, type KeyboardEvent, type PointerEvent } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ChevronLeft, ChevronRight } from 'lucide-react';
import type { Product } from '../data/products';
import { TiltStage } from './TiltStage';
import './ProductCarousel.css';

interface ProductCarouselProps {
  products: Product[];
}

export function ProductCarousel({ products }: ProductCarouselProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isDragging, setIsDragging] = useState(false);
  const dragStartX = useRef<number | null>(null);
  const total = products.length;

  useEffect(() => {
    if (isDragging || total <= 1) return;

    const timer = window.setInterval(() => {
      setActiveIndex((current) => (current + 1) % total);
    }, 3200);

    return () => window.clearInterval(timer);
  }, [activeIndex, isDragging, total]);

  const goTo = (nextIndex: number) => {
    setActiveIndex(((nextIndex % total) + total) % total);
  };

  const prevIndex = (activeIndex - 1 + total) % total;
  const nextIndex = (activeIndex + 1) % total;
  const activeProduct = products[activeIndex];

  const handleKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    if (event.key === 'ArrowLeft') {
      event.preventDefault();
      goTo(activeIndex - 1);
    } else if (event.key === 'ArrowRight') {
      event.preventDefault();
      goTo(activeIndex + 1);
    }
  };

  const handlePointerDown = (event: PointerEvent<HTMLDivElement>) => {
    if (event.pointerType === 'mouse' && event.button !== 0) return;
    dragStartX.current = event.clientX;
    setIsDragging(true);
  };

  const handlePointerUp = (event: PointerEvent<HTMLDivElement>) => {
    setIsDragging(false);
    if (dragStartX.current === null) return;
    const delta = event.clientX - dragStartX.current;
    dragStartX.current = null;

    if (Math.abs(delta) >= 44) {
      if (delta < 0) {
        goTo(activeIndex + 1);
      } else {
        goTo(activeIndex - 1);
      }
    }
  };

  const getOffset = (index: number): number => {
    let diff = index - activeIndex;
    if (diff > total / 2) diff -= total;
    if (diff < -total / 2) diff += total;
    return diff;
  };

  return (
    <div
      className="sculpted-carousel"
      role="region"
      aria-roledescription="carousel"
      aria-label="Product Concepts Showcase"
      tabIndex={0}
      onKeyDown={handleKeyDown}
    >
      <div
        className="sculpted-carousel__viewport"
        onPointerDown={handlePointerDown}
        onPointerUp={handlePointerUp}
        onPointerCancel={() => {
          dragStartX.current = null;
          setIsDragging(false);
        }}
      >
        <div className="sculpted-carousel__track">
          {products.map((product, index) => {
            const offset = getOffset(index);
            const isActive = offset === 0;
            const isAdjacent = Math.abs(offset) === 1;
            const stateClass = isActive
              ? 'sculpted-slide--center'
              : offset === -1
                ? 'sculpted-slide--left'
                : offset === 1
                  ? 'sculpted-slide--right'
                  : 'sculpted-slide--hidden';

            return (
              <div
                key={product.id}
                className={`sculpted-slide ${stateClass}`}
                aria-hidden={!isActive && !isAdjacent}
              >
                {isActive ? (
                  <TiltStage className="sculpted-slide__pedestal sculpted-slide__pedestal--active" maxTilt={4}>
                    <div className="sculpted-slide__arch-glow" aria-hidden="true" />
                    <img
                      src={product.image}
                      alt={product.name}
                      className="sculpted-slide__img"
                      draggable={false}
                    />
                  </TiltStage>
                ) : (
                  <button
                    type="button"
                    className="sculpted-slide__pedestal sculpted-slide__pedestal--side"
                    aria-label={`Select ${product.name}`}
                    tabIndex={isAdjacent ? 0 : -1}
                    onClick={() => goTo(index)}
                  >
                    <img
                      src={product.image}
                      alt={product.name}
                      className="sculpted-slide__img"
                      draggable={false}
                    />
                  </button>
                )}
              </div>
            );
          })}
        </div>
      </div>

      {/* Controls & Smoothly Updating Product Detail Panel */}
      <div className="sculpted-carousel__controls-bar">
        <button
          type="button"
          className="carousel-nav-btn"
          aria-label={`Previous product: ${products[prevIndex].name}`}
          onClick={() => goTo(activeIndex - 1)}
        >
          <ChevronLeft size={20} />
        </button>

        <div key={activeProduct.id} className="sculpted-carousel__details" aria-live="polite">
          <span className="sculpted-carousel__counter">
            {String(activeIndex + 1).padStart(2, '0')} / {String(total).padStart(2, '0')} ·{' '}
            {activeProduct.focusArea}
          </span>
          <h3 className="heading-feature sculpted-carousel__title">{activeProduct.name}</h3>
          <p className="sculpted-carousel__desc">{activeProduct.description}</p>
          <Link
            to={`/products#${activeProduct.id}`}
            className="editorial-link editorial-link--porcelain"
          >
            Inspect Concept in Collection
            <ArrowRight size={15} aria-hidden="true" />
          </Link>
        </div>

        <button
          type="button"
          className="carousel-nav-btn"
          aria-label={`Next product: ${products[nextIndex].name}`}
          onClick={() => goTo(activeIndex + 1)}
        >
          <ChevronRight size={20} />
        </button>
      </div>

      <div className="sculpted-carousel__dots" role="tablist" aria-label="Choose product slide">
        {products.map((product, index) => (
          <button
            key={product.id}
            type="button"
            role="tab"
            aria-selected={index === activeIndex}
            aria-label={product.name}
            className={`carousel-dot${index === activeIndex ? ' carousel-dot--active' : ''}`}
            onClick={() => goTo(index)}
          />
        ))}
      </div>
    </div>
  );
}
