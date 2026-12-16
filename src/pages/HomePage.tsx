import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { WaveDivider } from '../components/BotanicalMotifs';
import { FaqAccordion, type FaqItem } from '../components/FaqAccordion';
import { ParallaxImage } from '../components/ParallaxMedia';
import { ProductCarousel } from '../components/ProductCarousel';
import { Reveal } from '../components/Reveal';
import { TiltStage } from '../components/TiltStage';
import {
  COLLECTION_PREVIEW_PRODUCTS,
  LAUNCH_PRODUCT,
  PRODUCTS,
} from '../data/products';
import './HomePage.css';

const HOME_FAQ: FaqItem[] = [
  {
    question: 'What is Alder & Hound?',
    answer:
      'Alder & Hound is an informational US dog wellness brand concept focused on straightforward everyday supplements—soft chews, daily meal-topper powders, and liquid omega-3 care designed around simple daily routines.',
  },
  {
    question: 'Which product is planned to launch first?',
    answer:
      'Dog Daily Multivitamin Soft Chews is positioned as the first intended launch product, establishing a daily nutritional foundation before expanding into gut health, mobility, skin and coat, and calming support concepts.',
  },
  {
    question: 'What delivery formats are included in the collection?',
    answer:
      'The proposed ten-product collection spans soft chews, fine meal-topper powders that blend smoothly into food, textured dental chews, and an easy-pump liquid supplement.',
  },
  {
    question: 'Are the ingredients, dosages, or packaging finalized?',
    answer:
      'No. This website is a client demonstration showcasing proposed product concepts. Product photographs are genuine supplier packaging references used strictly to illustrate container formats rather than finalized commercial formulations.',
  },
];

const CAROUSEL_PRODUCTS = PRODUCTS.slice(1);
const FORMAT_INDEX_ITEMS = [PRODUCTS[4], PRODUCTS[2], PRODUCTS[5], PRODUCTS[8]];

export function HomePage() {
  const [activeFormatIndex, setActiveFormatIndex] = useState(0);
  const activeFormatProduct = FORMAT_INDEX_ITEMS[activeFormatIndex];
  return (
    <>
      {/* 1. Full-Bleed Atmospheric Dog Lifestyle Hero */}
      <section className="hero-sculpted">
        <img
          src="/images/real-hero-golden.jpg"
          alt="Happy adult golden retriever outdoors in warm natural sunlight"
          className="hero-sculpted__bg-img hero-bg-in"
          loading="eager"
        />
        <div className="hero-sculpted__scrim" aria-hidden="true" />

        <div className="container hero-sculpted__inner">
          <div className="hero-sculpted__copy">
            <div className="hero-sculpted__rule-row hero-stagger hero-stagger--1">
              <span className="hero-sculpted__copper-rule" aria-hidden="true" />
              <span className="hero-sculpted__brand-line">Alder &amp; Hound</span>
            </div>

            <h1 className="heading-hero hero-sculpted__title">
              <span className="hero-stagger hero-stagger--2">A Little More Wellness</span>{' '}
              <span className="serif-italic hero-sculpted__accent hero-stagger hero-stagger--3">
                in Every Wag.
              </span>
            </h1>

            <p className="lead hero-sculpted__subtitle hero-stagger hero-stagger--4">
              Thoughtfully considered everyday nutrition for the dogs who make life better.
            </p>

            <div className="hero-sculpted__actions hero-stagger hero-stagger--5">
              <Link to="/products" className="btn btn--copper hero-sculpted__cta">
                Explore Our Products
                <ArrowRight size={17} aria-hidden="true" />
              </Link>
              <Link to="/about" className="editorial-link editorial-link--porcelain">
                Discover Our Approach
                <ArrowRight size={15} aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Brand Introduction (Warm Porcelain with Sculpted Circular Crop) */}
      <section className="section surface--porcelain intro-sculpted">
        <div className="container intro-sculpted__grid">
          <Reveal variant="mask" className="intro-sculpted__visual">
            <div className="intro-sculpted__sage-halo" aria-hidden="true" />
            <div className="intro-sculpted__copper-ring" aria-hidden="true" />
            <div className="intro-sculpted__circle">
              <img
                src="/images/real-hero-golden-alt.jpg"
                alt="Golden retriever sitting calmly on a sunlit garden path under green trees"
                className="intro-sculpted__img"
                loading="lazy"
              />
            </div>
          </Reveal>

          <Reveal className="intro-sculpted__copy" delayMs={80}>
            <span className="section-numeral" aria-hidden="true">
              01
            </span>
            <span className="kicker kicker--copper">Brand Philosophy</span>
            <h2 className="heading-editorial intro-sculpted__title">
              Care that feels as natural as a morning walk.
            </h2>
            <p className="lead intro-sculpted__text">
              Dogs thrive on steady, unhurried rituals—nourishing meals, familiar outdoor paths,
              and attentive care that never feels clinical or overwhelming. Alder &amp; Hound brings
              together approachable soft chews, powders, and liquid toppers sculpted around daily
              life.
            </p>
            <Link to="/about" className="editorial-link editorial-link--teal">
              Read Our Story
              <ArrowRight size={15} aria-hidden="true" />
            </Link>
          </Reveal>
        </div>
      </section>

      {/* 3. Featured Launch Product Pedestal Stage (Champagne Sand) */}
      <section className="section surface--sand launch-stage-band">
        <div className="container launch-stage__grid">
          <Reveal className="launch-stage__copy">
            <span className="section-numeral" aria-hidden="true">
              02
            </span>
            <span className="kicker kicker--copper">First Intended Launch Product</span>
            <h2 className="heading-editorial launch-stage__title">{LAUNCH_PRODUCT.name}</h2>
            <p className="launch-stage__sub">{LAUNCH_PRODUCT.subtitle}</p>
            <div className="launch-stage__rule" aria-hidden="true" />
            <p className="lead launch-stage__desc">{LAUNCH_PRODUCT.description}</p>
            <p className="launch-stage__note">
              Presented on our flagship pedestal as the first planned introduction—designed to fit
              comfortably alongside regular meals before expanding into targeted future categories.
            </p>
            <Link to={`/products#${LAUNCH_PRODUCT.id}`} className="btn btn--teal">
              Explore Launch Concept
              <ArrowRight size={17} aria-hidden="true" />
            </Link>
          </Reveal>

          <Reveal variant="mask" className="launch-stage__pedestal-wrap" delayMs={90}>
            <div className="launch-stage__backdrop-arch" aria-hidden="true" />
            <TiltStage className="launch-stage__pedestal" maxTilt={5}>
              <div className="launch-stage__plinth" aria-hidden="true" />
              <img
                src={LAUNCH_PRODUCT.image}
                alt={LAUNCH_PRODUCT.name}
                className="launch-stage__img"
                loading="lazy"
              />
            </TiltStage>
          </Reveal>
        </div>
      </section>

      {/* 4. Interactive Sliding Product Carousel (Deep Ocean) */}
      <section className="section surface--ocean sculpted-grain carousel-band">
        <div className="container">
          <Reveal>
            <div className="carousel-band__head">
              <div>
                <span className="section-numeral section-numeral--light" aria-hidden="true">
                  03
                </span>
                <span className="kicker">Interactive Showcase</span>
                <h2 className="heading-editorial carousel-band__title">
                  Explore the Proposed Collection
                </h2>
              </div>
              <Link to="/products" className="editorial-link editorial-link--porcelain">
                View Complete Collection
                <ArrowRight size={15} aria-hidden="true" />
              </Link>
            </div>
          </Reveal>

          <Reveal delayMs={80}>
            <ProductCarousel products={CAROUSEL_PRODUCTS} />
          </Reveal>
        </div>
      </section>

      {/* 5. Interactive Editorial Format Index Showcase (Warm Porcelain) */}
      <section className="section surface--porcelain format-band">
        <div className="container">
          <Reveal>
            <div className="format-band__head">
              <div>
                <span className="section-numeral" aria-hidden="true">
                  04
                </span>
                <span className="kicker kicker--copper">Sculpted Editorial Pairings</span>
                <h2 className="heading-editorial format-band__title">
                  Varied Formats for Everyday Needs
                </h2>
              </div>
              <Link to="/products" className="editorial-link editorial-link--teal">
                Filter All 10 Concepts
                <ArrowRight size={15} aria-hidden="true" />
              </Link>
            </div>
          </Reveal>

          <div className="format-showcase">
            {/* Left Hairline Editorial Index (Zero Box Cards) */}
            <Reveal className="format-index">
              <div className="format-index__list" role="tablist" aria-label="Select featured format">
                {FORMAT_INDEX_ITEMS.map((product, index) => {
                  const isActive = index === activeFormatIndex;
                  return (
                    <button
                      key={product.id}
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      className={`format-row${isActive ? ' format-row--active' : ''}`}
                      onMouseEnter={() => setActiveFormatIndex(index)}
                      onFocus={() => setActiveFormatIndex(index)}
                      onClick={() => setActiveFormatIndex(index)}
                    >
                      <span className="format-row__num" aria-hidden="true">
                        {String(index + 1).padStart(2, '0')}
                      </span>
                      <div className="format-row__content">
                        <span className="format-row__area">{product.focusArea}</span>
                        <h3 className="heading-item format-row__title">{product.name}</h3>
                        <p className="format-row__desc">{product.description}</p>
                      </div>
                      <ArrowRight
                        size={17}
                        className="format-row__indicator"
                        aria-hidden="true"
                      />
                    </button>
                  );
                })}
              </div>
            </Reveal>

            {/* Right Interactive Sculpted Plinth Stage */}
            <Reveal variant="mask" className="format-stage-col" delayMs={80}>
              <TiltStage className="format-stage" maxTilt={3.5}>
                <div className="format-stage__canvas">
                  <img
                    key={activeFormatProduct.id}
                    src={activeFormatProduct.image}
                    alt={activeFormatProduct.name}
                    className="format-stage__img"
                    loading="lazy"
                  />
                </div>
                <div key={`${activeFormatProduct.id}-meta`} className="format-stage__footer">
                  <div>
                    <span className="format-stage__sub">{activeFormatProduct.subtitle}</span>
                    <p className="format-stage__name">{activeFormatProduct.name}</p>
                  </div>
                  <Link
                    to={`/products#${activeFormatProduct.id}`}
                    className="btn btn--teal format-stage__cta"
                  >
                    Explore Concept
                    <ArrowRight size={16} aria-hidden="true" />
                  </Link>
                </div>
              </TiltStage>
            </Reveal>
          </div>
        </div>
      </section>

      <WaveDivider fillColor="var(--color-teal)" backgroundColor="var(--color-porcelain)" />

      {/* 6. Wide Lifestyle Storytelling (Midnight Teal) */}
      <section className="section surface--teal sculpted-grain lifestyle-band">
        <div className="container">
          <div className="lifestyle-band__grid">
            <Reveal variant="mask" className="lifestyle-band__media-wrap">
              <div className="lifestyle-band__copper-edge" aria-hidden="true" />
              <div className="lifestyle-band__media">
                <ParallaxImage
                  src="/images/real-owner-dog-walk.jpg"
                  alt="Dog and owner walking together along a sunlit countryside path at golden hour"
                  intensity={16}
                />
              </div>
            </Reveal>

            <Reveal className="lifestyle-band__content" delayMs={90}>
              <span className="kicker">Life Together</span>
              <h2 className="heading-editorial lifestyle-band__title">
                Wellness Is Built Into{' '}
                <span className="serif-italic lifestyle-band__italic">
                  Every Little Moment.
                </span>
              </h2>
              <p className="lead lifestyle-band__text">
                Good care isn’t saved for special occasions. It lives in the quiet rhythm of shared
                walks, afternoon sun by the window, and simple daily habits that support comfort and
                vitality from year to year.
              </p>
              <div className="lifestyle-band__preview-strip">
                {COLLECTION_PREVIEW_PRODUCTS.map((item) => (
                  <Link
                    key={item.id}
                    to={`/products#${item.id}`}
                    className="lifestyle-band__mini-chip"
                  >
                    {item.focusArea}
                  </Link>
                ))}
              </div>
              <Link to="/about" className="btn btn--outline-porcelain">
                Read Our Story
                <ArrowRight size={16} aria-hidden="true" />
              </Link>
            </Reveal>
          </div>
        </div>
      </section>

      {/* 7. FAQ Accordion (Champagne Sand) */}
      <section className="section surface--sand faq-band">
        <div className="container faq-band__grid">
          <Reveal className="faq-band__intro">
            <span className="section-numeral" aria-hidden="true">
              05
            </span>
            <span className="kicker kicker--copper">Questions &amp; Context</span>
            <h2 className="heading-editorial faq-band__title">
              Thoughtful Answers About Our Concept
            </h2>
            <p className="lead faq-band__desc">
              Clear details on the Alder &amp; Hound collection roadmap, formats, and demonstration
              scope.
            </p>
          </Reveal>

          <Reveal delayMs={80}>
            <FaqAccordion items={HOME_FAQ} />
          </Reveal>
        </div>
      </section>
    </>
  );
}
