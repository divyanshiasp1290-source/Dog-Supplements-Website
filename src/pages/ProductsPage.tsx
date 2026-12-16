import { useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Eye } from 'lucide-react';
import { ProductQuickView } from '../components/ProductQuickView';
import { Reveal } from '../components/Reveal';
import { TiltStage } from '../components/TiltStage';
import {
  CARE_CALM_PRODUCTS,
  GUT_PRODUCTS,
  JOINT_COAT_PRODUCTS,
  LAUNCH_PRODUCT,
  PRODUCTS,
  type Product,
  type ProductGroup,
} from '../data/products';
import './ProductsPage.css';

type CategoryFilter = 'all' | ProductGroup;

const FILTER_OPTIONS: { key: CategoryFilter; label: string; count: number }[] = [
  { key: 'all', label: 'All Concepts', count: PRODUCTS.length },
  { key: 'launch', label: 'First Launch', count: 1 },
  { key: 'gut', label: 'Gut Health & Digestion', count: GUT_PRODUCTS.length },
  { key: 'joint-coat', label: 'Joint & Coat', count: JOINT_COAT_PRODUCTS.length },
  { key: 'care-calm', label: 'Dental, Calm & Immune', count: CARE_CALM_PRODUCTS.length },
];

function CatalogCard({
  product,
  onQuickView,
}: {
  product: Product;
  onQuickView: (product: Product) => void;
}) {
  return (
    <article id={product.id} className="catalog-card">
      <button
        type="button"
        className="catalog-card__stage"
        aria-label={`Quick view ${product.name}`}
        onClick={() => onQuickView(product)}
      >
        <img
          src={product.image}
          alt={product.name}
          className="catalog-card__img"
          loading="lazy"
        />
      </button>

      <div className="catalog-card__body">
        <p className="catalog-card__sub">{product.subtitle}</p>
        <h3 className="heading-item catalog-card__title">{product.name}</h3>
        <p className="catalog-card__desc">{product.description}</p>
        <button
          type="button"
          className="quick-view-trigger"
          onClick={() => onQuickView(product)}
        >
          <Eye size={15} aria-hidden="true" />
          Quick View
        </button>
      </div>
    </article>
  );
}

export function ProductsPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const initialParam = searchParams.get('category') as CategoryFilter | null;
  const activeFilter: CategoryFilter =
    initialParam && FILTER_OPTIONS.some((opt) => opt.key === initialParam)
      ? initialParam
      : 'all';

  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);

  const handleSelectFilter = (next: CategoryFilter) => {
    if (next === 'all') {
      setSearchParams({});
    } else {
      setSearchParams({ category: next });
    }
  };

  const showLaunch = activeFilter === 'all' || activeFilter === 'launch';
  const showGut = activeFilter === 'all' || activeFilter === 'gut';
  const showJointCoat = activeFilter === 'all' || activeFilter === 'joint-coat';
  const showCareCalm = activeFilter === 'all' || activeFilter === 'care-calm';

  return (
    <>
      {/* 1. Full-Bleed Background Photography Collection Hero */}
      <section className="products-hero">
        <img
          src="/images/real-active-dog.jpg"
          alt="Healthy happy dog trotting across a sunlit green lawn"
          className="products-hero__bg-img"
          loading="eager"
        />
        <div className="products-hero__scrim" aria-hidden="true" />

        <div className="container products-hero__inner">
          <div className="products-hero__copy">
            <span className="kicker kicker--sage hero-stagger hero-stagger--1">
              The Botanical Apothecary
            </span>
            <h1 className="heading-hero products-hero__title">
              <span className="hero-stagger hero-stagger--2">Ten Everyday Concepts for</span>{' '}
              <span className="serif-italic products-hero__italic hero-stagger hero-stagger--3">
                Lifelong Care.
              </span>
            </h1>
            <p className="lead products-hero__desc hero-stagger hero-stagger--4">
              Led by our intended Daily Multivitamin launch and expanding across gut balance,
              mobility, coat nourishment, oral hygiene, calming, and seasonal support.
            </p>
          </div>
        </div>
      </section>

      {/* Interactive Category Filter Bar */}
      <div className="filter-bar surface--porcelain">
        <div
          className="container filter-bar__inner"
          role="tablist"
          aria-label="Filter product concepts"
        >
          {FILTER_OPTIONS.map((option) => {
            const isActive = activeFilter === option.key;
            return (
              <button
                key={option.key}
                type="button"
                role="tab"
                aria-selected={isActive}
                className={`filter-pill${isActive ? ' filter-pill--active' : ''}`}
                onClick={() => handleSelectFilter(option.key)}
              >
                <span>{option.label}</span>
                <span className="filter-pill__count">{option.count}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Unified Warm Porcelain Product Catalog */}
      <div key={activeFilter} className="catalog-filter-view surface--porcelain catalog-wrap">
        <div className="container">
          {/* First Intended Launch Priority */}
          {showLaunch && (
            <section id="daily-priority" className="catalog-section catalog-section--priority">
              <Reveal>
                <article id={LAUNCH_PRODUCT.id} className="priority-feature">
                  <TiltStage className="priority-feature__tilt" maxTilt={3.5}>
                    <button
                      type="button"
                      className="priority-feature__stage"
                      aria-label={`Quick view ${LAUNCH_PRODUCT.name}`}
                      onClick={() => setSelectedProduct(LAUNCH_PRODUCT)}
                    >
                      <img
                        src={LAUNCH_PRODUCT.image}
                        alt={LAUNCH_PRODUCT.name}
                        className="priority-feature__img"
                      />
                    </button>
                  </TiltStage>

                  <div className="priority-feature__content">
                    <span className="launch-tag">First Intended Launch Product</span>
                    <h2 className="heading-editorial priority-feature__title">
                      {LAUNCH_PRODUCT.name}
                    </h2>
                    <p className="priority-feature__sub">{LAUNCH_PRODUCT.subtitle}</p>
                    <div className="priority-feature__rule" aria-hidden="true" />
                    <p className="lead priority-feature__desc">{LAUNCH_PRODUCT.description}</p>
                    <p className="priority-feature__note">
                      Positioned as our foundational initial release—designed to pair naturally
                      with daily meals before expanding into targeted future categories.
                    </p>
                    <button
                      type="button"
                      className="btn btn--teal priority-feature__btn"
                      onClick={() => setSelectedProduct(LAUNCH_PRODUCT)}
                    >
                      <Eye size={16} aria-hidden="true" />
                      Inspect Concept Details
                    </button>
                  </div>
                </article>
              </Reveal>
            </section>
          )}

          {/* Gut Health & Digestion (Products 2-4) */}
          {showGut && (
            <section id="gut-health-digestion" className="catalog-section">
              <Reveal>
                <div className="catalog-head">
                  <div>
                    <span className="kicker kicker--copper">Gut Health &amp; Digestion</span>
                    <h2 className="heading-editorial catalog-head__title">
                      Daily Digestive Harmony
                    </h2>
                  </div>
                  <p className="catalog-head__desc">
                    Three chew and fine powder concepts tailored for steady digestive balance and
                    easy mealtime mixing.
                  </p>
                </div>
              </Reveal>

              <div className="catalog-grid">
                {GUT_PRODUCTS.map((product, index) => (
                  <Reveal key={product.id} delayMs={index * 70}>
                    <CatalogCard product={product} onQuickView={setSelectedProduct} />
                  </Reveal>
                ))}
              </div>
            </section>
          )}

          {/* Joint & Coat Support (Products 5-7) */}
          {showJointCoat && (
            <section id="joint-coat-support" className="catalog-section">
              <Reveal>
                <div className="catalog-head">
                  <div>
                    <span className="kicker kicker--copper">Joint Mobility &amp; Coat Care</span>
                    <h2 className="heading-editorial catalog-head__title">
                      Mobility &amp; Skin Nourishment
                    </h2>
                  </div>
                  <p className="catalog-head__desc">
                    Daily soft chews and an omega-3 liquid meal topper supporting active movement
                    and healthy-looking coats.
                  </p>
                </div>
              </Reveal>

              <div className="catalog-grid">
                {JOINT_COAT_PRODUCTS.map((product, index) => (
                  <Reveal key={product.id} delayMs={index * 70}>
                    <CatalogCard product={product} onQuickView={setSelectedProduct} />
                  </Reveal>
                ))}
              </div>
            </section>
          )}

          {/* Dental, Calm & Immune Support (Products 8-10) */}
          {showCareCalm && (
            <section id="care-calm-support" className="catalog-section">
              <Reveal>
                <div className="catalog-head">
                  <div>
                    <span className="kicker kicker--copper">Dental, Calm &amp; Immune</span>
                    <h2 className="heading-editorial catalog-head__title">
                      Oral Hygiene, Calm &amp; Seasonal Balance
                    </h2>
                  </div>
                  <p className="catalog-head__desc">
                    Three supportive daily chew concepts created for fresher breath, household
                    composure, and seasonal comfort.
                  </p>
                </div>
              </Reveal>

              <div className="catalog-grid">
                {CARE_CALM_PRODUCTS.map((product, index) => (
                  <Reveal key={product.id} delayMs={index * 70}>
                    <CatalogCard product={product} onQuickView={setSelectedProduct} />
                  </Reveal>
                ))}
              </div>
            </section>
          )}

          <p className="products-footnote">
            Note: All ten items presented above are proposed Alder &amp; Hound product concepts.
            Packaging photographs shown serve strictly as visual format references and do not
            represent finalized formulations.
          </p>
        </div>
      </div>

      <ProductQuickView
        product={selectedProduct}
        onClose={() => setSelectedProduct(null)}
      />
    </>
  );
}
