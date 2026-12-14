import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { BotanicalCrest, BotanicalSprig } from '../components/BotanicalMotifs';
import { Reveal } from '../components/Reveal';
import { FEATURED_PRODUCTS, PRIORITY_PRODUCT, WELLNESS_CATEGORIES } from '../data/products';
import './HomePage.css';

export function HomePage() {
  const [leadFeatured, ...secondaryFeatured] = FEATURED_PRODUCTS;

  return (
    <>
      {/* 1. Deep Evergreen Campaign Hero */}
      <section className="hero-campaign surface--evergreen botanical-texture">
        <BotanicalSprig className="hero-campaign__sprig" />

        <div className="container hero-campaign__grid">
          <div className="hero-campaign__copy">
            <span className="kicker kicker--sage">Alder &amp; Hound Botanical Wellness</span>
            <h1 className="heading-hero hero-campaign__title">
              Better Everyday Care.{' '}
              <span className="serif-italic hero-campaign__accent">
                Happier Days Together.
              </span>
            </h1>
            <p className="lead hero-campaign__subtitle">
              Thoughtfully crafted daily supplement concepts designed to bring calm, consistent
              nutritional support to every season of your dog’s life.
            </p>
            <div className="hero-campaign__actions">
              <Link to="/products" className="btn btn--gold">
                Explore Products
                <ArrowRight size={17} aria-hidden="true" />
              </Link>
              <Link to="/about" className="editorial-link editorial-link--ivory">
                Discover Our Story
                <ArrowRight size={15} aria-hidden="true" />
              </Link>
            </div>
          </div>

          <div className="hero-campaign__collage">
            <div className="hero-campaign__primary-frame">
              <img
                src="/images/hero-dog.jpg"
                alt="Happy golden retriever resting on a sunlit wooden terrace overlooking green gardens"
                className="hero-campaign__primary-img"
              />
            </div>

            <div className="hero-campaign__arch-frame">
              <img
                src="/images/cat-daily-nutrition.jpg"
                alt="Healthy mixed-breed dog resting indoors in morning sunlight"
                className="hero-campaign__arch-img"
              />
            </div>

            <Link
              to="/products#daily-priority"
              className="hero-campaign__bottle-frame"
              aria-label={`Explore ${PRIORITY_PRODUCT.name} (visual reference)`}
            >
              <img
                src={PRIORITY_PRODUCT.image}
                alt={`${PRIORITY_PRODUCT.sourceProductTitle} — visual reference for ${PRIORITY_PRODUCT.name}`}
                className="hero-campaign__bottle-img"
              />
            </Link>
          </div>
        </div>
      </section>

      {/* 2. Asymmetrical Warm Ivory Story Band */}
      <section className="section surface--ivory story-band">
        <div className="container story-band__grid">
          <Reveal className="story-band__visual">
            <div className="story-band__terracotta-block" aria-hidden="true" />
            <div className="story-band__media">
              <img
                src="/images/about-lifestyle.jpg"
                alt="Adult dog resting beside its owner on wide-plank oak floors"
                className="story-band__img"
              />
            </div>
          </Reveal>

          <Reveal className="story-band__content" delayMs={100}>
            <span className="kicker kicker--terracotta">Everyday Philosophy</span>
            <h2 className="heading-editorial story-band__title">
              Care that feels as natural as a morning walk.
            </h2>
            <p className="lead story-band__text">
              Dogs thrive on steady, unhurried rituals—balanced meals, familiar paths outdoors, and
              attentive care that never feels clinical or overwhelming. Alder &amp; Hound brings
              together approachable soft chews, meal-topper powders, and omega-3 liquids crafted
              to belong quietly beside the daily bowl.
            </p>
            <Link to="/about" className="editorial-link editorial-link--evergreen">
              Read Our Story
              <ArrowRight size={15} aria-hidden="true" />
            </Link>
          </Reveal>
        </div>
      </section>

      {/* 3. Midnight Green Wellness Pillars (Arched Botanical Gallery) */}
      <section className="section surface--midnight botanical-texture pillars-band">
        <div className="container">
          <Reveal>
            <div className="pillars-band__head">
              <div>
                <span className="kicker">Four Pillars of Care</span>
                <h2 className="heading-editorial pillars-band__title">
                  Targeted Support for Every Routine
                </h2>
              </div>
              <Link to="/products" className="editorial-link editorial-link--ivory">
                Explore the Full Collection
                <ArrowRight size={15} aria-hidden="true" />
              </Link>
            </div>
          </Reveal>

          <div className="pillars-grid">
            {WELLNESS_CATEGORIES.map((category, index) => (
              <Reveal key={category.title} delayMs={index * 70}>
                <Link to={category.href} className="pillar-arch">
                  <div
                    className={`pillar-arch__media${category.isStudioProduct ? ' pillar-arch__media--studio' : ''}`}
                  >
                    <img
                      src={category.image}
                      alt={category.alt}
                      className={`pillar-arch__img${category.isStudioProduct ? ' pillar-arch__img--contain' : ''}`}
                      loading="lazy"
                    />
                  </div>
                  <div className="pillar-arch__meta">
                    <span className="pillar-arch__numeral">{category.numeral}</span>
                    <h3 className="heading-item pillar-arch__title">{category.title}</h3>
                    <p className="pillar-arch__caption">{category.caption}</p>
                  </div>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 4. Featured Products (1 + 3 Asymmetric Editorial Showcase on Warm Ivory) */}
      <section className="section surface--ivory featured-showcase">
        <div className="container">
          <Reveal>
            <div className="featured-showcase__head">
              <div>
                <span className="kicker kicker--terracotta">Signature Formulations</span>
                <h2 className="heading-editorial featured-showcase__title">
                  Designed for the Daily Bowl
                </h2>
                <p className="featured-showcase__ref-note">
                  Genuine manufacturer supplement packaging shown strictly as category visual
                  references.
                </p>
              </div>
              <Link to="/products" className="editorial-link editorial-link--evergreen">
                View All 10 Products
                <ArrowRight size={15} aria-hidden="true" />
              </Link>
            </div>
          </Reveal>

          {/* Lead Product Wide Feature */}
          {leadFeatured && (
            <Reveal>
              <article className="featured-lead">
                <div className="featured-lead__stage">
                  <img
                    src={leadFeatured.image}
                    alt={`${leadFeatured.sourceProductTitle} — visual reference for ${leadFeatured.name}`}
                    className="featured-lead__img"
                    loading="lazy"
                  />
                </div>
                <div className="featured-lead__body">
                  <span className="kicker kicker--terracotta">Lead Collection Priority</span>
                  <h3 className="heading-feature featured-lead__title">{leadFeatured.name}</h3>
                  <p className="lead featured-lead__desc">{leadFeatured.description}</p>
                  <p className="featured-ref">
                    Reference: {leadFeatured.sourceManufacturer}
                  </p>
                  <Link
                    to={`/products#${leadFeatured.id}`}
                    className="editorial-link editorial-link--evergreen"
                  >
                    Explore Product
                    <ArrowRight size={15} aria-hidden="true" />
                  </Link>
                </div>
              </article>
            </Reveal>
          )}

          {/* Supporting 3 Editorial Products */}
          <div className="featured-trio">
            {secondaryFeatured.map((product, index) => (
              <Reveal key={product.id} delayMs={index * 80}>
                <article
                  className={`featured-item${index === 1 ? ' featured-item--offset' : ''}`}
                >
                  <Link to={`/products#${product.id}`} className="featured-item__stage">
                    <img
                      src={product.image}
                      alt={`${product.sourceProductTitle} — visual reference for ${product.name}`}
                      className="featured-item__img"
                      loading="lazy"
                    />
                  </Link>
                  <div className="featured-item__body">
                    <p className="featured-item__sub">{product.subtitle}</p>
                    <h3 className="heading-item featured-item__title">{product.name}</h3>
                    <p className="featured-item__desc">{product.description}</p>
                    <p className="featured-ref">Reference: {product.sourceManufacturer}</p>
                    <Link
                      to={`/products#${product.id}`}
                      className="editorial-link editorial-link--evergreen"
                    >
                      Explore Product
                      <ArrowRight size={15} aria-hidden="true" />
                    </Link>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 5. Deep Evergreen Brand Philosophy */}
      <section className="section surface--evergreen botanical-texture philosophy-section">
        <BotanicalSprig className="philosophy-section__sprig" />

        <div className="container philosophy-section__grid">
          <Reveal className="philosophy-section__copy">
            <span className="kicker">Our Philosophy</span>
            <h2 className="heading-editorial philosophy-section__title">
              Wellness Is Built Into{' '}
              <span className="serif-italic philosophy-section__italic">
                Every Little Moment.
              </span>
            </h2>
            <p className="lead philosophy-section__text">
              Good care isn’t reserved for special occasions. It lives in unhurried routines—the
              morning scoop beside breakfast, afternoon sunlight on the porch, and quiet habits
              that help keep dogs comfortable and bright through every stage of life.
            </p>
            <Link to="/about" className="btn btn--outline-ivory">
              Explore Our Story
              <ArrowRight size={16} aria-hidden="true" />
            </Link>
          </Reveal>

          <Reveal className="philosophy-section__visual" delayMs={100}>
            <div className="philosophy-section__accent-bar" aria-hidden="true" />
            <div className="philosophy-section__media">
              <img
                src="/images/life-stages.jpg"
                alt="Young Australian Shepherd and senior yellow Labrador resting together on garden lawn"
                className="philosophy-section__img"
                loading="lazy"
              />
            </div>
          </Reveal>
        </div>
      </section>

      {/* 6. Closing Campaign CTA */}
      <section className="section surface--ivory-soft closing-campaign">
        <div className="container closing-campaign__inner">
          <Reveal>
            <BotanicalCrest className="closing-campaign__crest" />
            <h2 className="heading-editorial closing-campaign__title">
              Explore the Complete Ten-Product Range
            </h2>
            <p className="lead closing-campaign__desc">
              Discover our coordinated soft chews, daily gut-health powders, and liquid omega-3
              supplement concepts.
            </p>
            <Link to="/products" className="btn btn--evergreen">
              Explore Products
              <ArrowRight size={17} aria-hidden="true" />
            </Link>
          </Reveal>
        </div>
      </section>
    </>
  );
}
