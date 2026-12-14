import { ArrowUpRight } from 'lucide-react';
import { BotanicalCrest, BotanicalSprig } from '../components/BotanicalMotifs';
import { Reveal } from '../components/Reveal';
import {
  GUT_PRODUCTS,
  PRIORITY_PRODUCT,
  TARGETED_PRODUCTS,
  type Product,
} from '../data/products';
import './ProductsPage.css';

function SourceReference({
  product,
  dark = false,
}: {
  product: Product;
  dark?: boolean;
}) {
  return (
    <p className={`source-ref${dark ? ' source-ref--dark' : ''}`}>
      Visual reference: {product.sourceManufacturer} ·{' '}
      <a
        href={product.sourceUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="source-ref__link"
      >
        {product.sourceProductTitle}
        <ArrowUpRight size={13} aria-hidden="true" />
      </a>
    </p>
  );
}

function GalleryProduct({
  product,
  variant = 'ivory',
}: {
  product: Product;
  variant?: 'dark' | 'ivory' | 'sage';
}) {
  return (
    <article id={product.id} className={`gallery-product gallery-product--${variant}`}>
      <div className="gallery-product__stage">
        <img
          src={product.image}
          alt={`${product.sourceProductTitle} — visual reference for ${product.name}`}
          className="gallery-product__img"
          loading="lazy"
        />
      </div>
      <div className="gallery-product__body">
        <p className="gallery-product__sub">{product.subtitle}</p>
        <h3 className="heading-feature gallery-product__title">{product.name}</h3>
        <p className="gallery-product__desc">{product.description}</p>
        <SourceReference product={product} dark={variant === 'dark'} />
      </div>
    </article>
  );
}

export function ProductsPage() {
  const [gutLead, ...gutPair] = GUT_PRODUCTS;
  const firstPair = TARGETED_PRODUCTS.slice(0, 2);
  const middlePair = TARGETED_PRODUCTS.slice(2, 4);
  const finalPair = TARGETED_PRODUCTS.slice(4, 6);

  return (
    <>
      {/* 1. Visually Rich Deep Evergreen Collection Hero */}
      <section className="products-hero surface--evergreen botanical-texture">
        <BotanicalSprig className="products-hero__sprig" />

        <div className="container products-hero__grid">
          <div className="products-hero__copy">
            <span className="kicker kicker--sage">The Botanical Apothecary</span>
            <h1 className="heading-hero products-hero__title">
              Ten Everyday Concepts for{' '}
              <span className="serif-italic products-hero__italic">Lifelong Care.</span>
            </h1>
            <p className="lead products-hero__desc">
              Soft chews, daily meal-topper powders, and liquid omega-3 concepts—paired with
              genuine manufacturer packaging shown strictly as format and visual references.
            </p>
            <nav className="products-hero__nav" aria-label="Collection sections">
              <a href="#daily-priority" className="products-hero__anchor">
                01 · Daily Multivitamin
              </a>
              <a href="#gut-health-digestion" className="products-hero__anchor">
                02 · Gut Health &amp; Digestion
              </a>
              <a href="#targeted-support" className="products-hero__anchor">
                03 · Targeted Wellness
              </a>
            </nav>
          </div>

          <div className="products-hero__triptych" aria-hidden="true">
            <div className="products-hero__pack products-hero__pack--left">
              <img src="/images/products/03-probiotic-powder.png" alt="" />
            </div>
            <div className="products-hero__pack products-hero__pack--center">
              <img src="/images/products/01-multivitamin.png" alt="" />
            </div>
            <div className="products-hero__pack products-hero__pack--right">
              <img src="/images/products/06-fish-oil.png" alt="" />
            </div>
          </div>
        </div>
      </section>

      {/* 2. Lead Priority: Daily Multivitamin */}
      <section id="daily-priority" className="section surface--ivory priority-band">
        <div className="container">
          <Reveal>
            <article id={PRIORITY_PRODUCT.id} className="priority-feature">
              <div className="priority-feature__stage">
                <img
                  src={PRIORITY_PRODUCT.image}
                  alt={`${PRIORITY_PRODUCT.sourceProductTitle} — visual reference for ${PRIORITY_PRODUCT.name}`}
                  className="priority-feature__img"
                />
              </div>

              <div className="priority-feature__content">
                <span className="kicker kicker--terracotta">Initial Collection Priority</span>
                <h2 className="heading-editorial priority-feature__title">
                  {PRIORITY_PRODUCT.name}
                </h2>
                <p className="priority-feature__sub">{PRIORITY_PRODUCT.subtitle}</p>
                <div className="priority-feature__rule" aria-hidden="true" />
                <p className="lead priority-feature__desc">{PRIORITY_PRODUCT.description}</p>
                <p className="priority-feature__note">
                  Positioned as our foundational first release—designed to pair effortlessly with
                  regular daily meals without complicating your dog’s routine.
                </p>
                <SourceReference product={PRIORITY_PRODUCT} />
              </div>
            </article>
          </Reveal>
        </div>
      </section>

      {/* 3. Gut Health & Digestion (Products 2-4 on Midnight Green) */}
      <section
        id="gut-health-digestion"
        className="section surface--midnight botanical-texture gut-band"
      >
        <div className="container">
          <Reveal>
            <div className="collection-head collection-head--dark">
              <div>
                <span className="kicker">Gut Health &amp; Digestion</span>
                <h2 className="heading-editorial collection-head__title">
                  Daily Digestive Harmony
                </h2>
              </div>
              <p className="collection-head__desc">
                Three complementary soft chew and powder concepts created to support gentle
                mealtime digestion and steady everyday balance.
              </p>
            </div>
          </Reveal>

          {gutLead && (
            <Reveal>
              <article id={gutLead.id} className="gut-spotlight">
                <div className="gut-spotlight__stage">
                  <img
                    src={gutLead.image}
                    alt={`${gutLead.sourceProductTitle} — visual reference for ${gutLead.name}`}
                    className="gut-spotlight__img"
                    loading="lazy"
                  />
                </div>
                <div className="gut-spotlight__body">
                  <span className="kicker kicker--sage">{gutLead.subtitle}</span>
                  <h3 className="heading-feature gut-spotlight__title">{gutLead.name}</h3>
                  <p className="lead gut-spotlight__desc">{gutLead.description}</p>
                  <SourceReference product={gutLead} dark />
                </div>
              </article>
            </Reveal>
          )}

          <div className="pair-grid pair-grid--dark">
            {gutPair.map((product, index) => (
              <Reveal key={product.id} delayMs={index * 90}>
                <GalleryProduct product={product} variant="dark" />
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 4. Targeted Wellness (Products 5-10 with Varied Pair Rhythm) */}
      <section id="targeted-support" className="section surface--ivory targeted-band">
        <div className="container">
          <Reveal>
            <div className="collection-head">
              <div>
                <span className="kicker kicker--terracotta">Targeted Wellness</span>
                <h2 className="heading-editorial collection-head__title">
                  Mobility, Coat, Oral Care &amp; Calm
                </h2>
              </div>
              <p className="collection-head__desc">
                Six purpose-oriented concepts across soft chews, daily dental chews, and an
                omega-3 liquid meal topper.
              </p>
            </div>
          </Reveal>

          {/* Pair A: Hip & Joint + Fish Oil */}
          <div className="pair-grid">
            {firstPair.map((product, index) => (
              <Reveal key={product.id} delayMs={index * 90}>
                <GalleryProduct product={product} variant="sage" />
              </Reveal>
            ))}
          </div>

          <div className="collection-divider">
            <BotanicalCrest className="collection-divider__crest" />
          </div>

          {/* Pair B: Skin & Coat + Dental Chews (Alternating Wide Editorial Rows) */}
          <div className="editorial-rows">
            {middlePair.map((product, index) => (
              <Reveal key={product.id}>
                <article
                  id={product.id}
                  className={`editorial-row${index % 2 === 1 ? ' editorial-row--reversed' : ''}`}
                >
                  <div className="editorial-row__stage">
                    <img
                      src={product.image}
                      alt={`${product.sourceProductTitle} — visual reference for ${product.name}`}
                      className="editorial-row__img"
                      loading="lazy"
                    />
                  </div>
                  <div className="editorial-row__body">
                    <p className="editorial-row__sub">{product.subtitle}</p>
                    <h3 className="heading-editorial editorial-row__title">{product.name}</h3>
                    <p className="lead editorial-row__desc">{product.description}</p>
                    <SourceReference product={product} />
                  </div>
                </article>
              </Reveal>
            ))}
          </div>

          <div className="collection-divider">
            <BotanicalCrest className="collection-divider__crest" />
          </div>

          {/* Pair C: Calming & Stress + Allergy & Immune */}
          <div className="pair-grid">
            {finalPair.map((product, index) => (
              <Reveal key={product.id} delayMs={index * 90}>
                <GalleryProduct product={product} variant="ivory" />
              </Reveal>
            ))}
          </div>

          <p className="products-footnote">
            Note: All ten items presented above are proposed Alder &amp; Hound product concepts.
            Manufacturer photographs shown above are genuine sample packaging from researched
            suppliers displayed strictly as visual format references and do not represent
            finalized Alder &amp; Hound formulations.
          </p>
        </div>
      </section>
    </>
  );
}
