import { useEffect } from 'react';
import { createPortal } from 'react-dom';
import { X } from 'lucide-react';
import type { Product } from '../data/products';
import './ProductQuickView.css';

interface ProductQuickViewProps {
  product: Product | null;
  onClose: () => void;
}

export function ProductQuickView({ product, onClose }: ProductQuickViewProps) {
  useEffect(() => {
    if (!product) return undefined;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [product, onClose]);

  if (!product) return null;

  return createPortal(
    <div
      className="quick-view-backdrop"
      role="dialog"
      aria-modal="true"
      aria-labelledby="quick-view-title"
      onClick={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <div className="quick-view-modal">
        <button
          type="button"
          className="quick-view-modal__close"
          aria-label="Close product details"
          onClick={onClose}
        >
          <X size={20} />
        </button>

        <div className="quick-view-modal__grid">
          <div className="quick-view-modal__stage">
            <img
              src={product.image}
              alt={product.name}
              className="quick-view-modal__img"
            />
          </div>

          <div className="quick-view-modal__body">
            <span
              className={`quick-view-modal__badge${
                product.isLaunchPriority ? ' quick-view-modal__badge--launch' : ''
              }`}
            >
              {product.stageLabel}
            </span>

            <h2 id="quick-view-title" className="heading-feature quick-view-modal__title">
              {product.name}
            </h2>
            <p className="quick-view-modal__sub">{product.subtitle}</p>
            <p className="lead quick-view-modal__desc">{product.description}</p>

            <dl className="quick-view-modal__meta">
              <div className="quick-view-modal__meta-row">
                <dt>Focus Area</dt>
                <dd>{product.focusArea}</dd>
              </div>
              <div className="quick-view-modal__meta-row">
                <dt>Delivery Format</dt>
                <dd>{product.subtitle}</dd>
              </div>
              <div className="quick-view-modal__meta-row">
                <dt>Concept Status</dt>
                <dd>{product.stageLabel}</dd>
              </div>
            </dl>

            <p className="quick-view-modal__disclaimer">
              Informational concept overview only. Packaging photograph shown as a format
              reference; final Alder &amp; Hound formulations are not represented here.
            </p>
          </div>
        </div>
      </div>
    </div>,
    document.body,
  );
}
