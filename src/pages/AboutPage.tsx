import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { BotanicalCrest } from '../components/BotanicalMotifs';
import { Reveal } from '../components/Reveal';
import { TiltStage } from '../components/TiltStage';
import './AboutPage.css';

interface LifeStageChapter {
  id: string;
  label: string;
  sublabel: string;
  description: string;
  image: string;
  alt: string;
}

const LIFE_STAGES: LifeStageChapter[] = [
  {
    id: 'energetic',
    label: 'Energetic Years',
    sublabel: 'Foundational daily habits',
    description:
      'For playful, fast-moving days outdoors, steady daily nutrition and digestive harmony help anchor comfortable, repeatable mealtime routines right from the start.',
    image: '/images/real-active-dog.jpg',
    alt: 'Healthy dog moving outdoors across green grass in natural daylight',
  },
  {
    id: 'adult',
    label: 'Adult Rhythm',
    sublabel: 'Calm everyday consistency',
    description:
      'Through busy households, long walks, and seasonal shifts, simple soft chews, powders, and liquid supplements support calm balance without complicating the bowl.',
    image: '/images/real-home-dog.jpg',
    alt: 'Calm golden dog resting comfortably on sunlit hardwood floors indoors',
  },
  {
    id: 'senior',
    label: 'Senior Mornings',
    sublabel: 'Gentle ongoing comfort',
    description:
      'As companions step into slower mornings and quieter paces, gentle daily formats focus on everyday comfort, easy mealtime blending, and attentive care at any age.',
    image: '/images/real-senior-lab.jpg',
    alt: 'Calm senior yellow Labrador Retriever resting peacefully indoors',
  },
];

const PHILOSOPHY_PILLARS = [
  {
    numeral: 'i',
    title: 'Steady Daily Rhythm',
    detail: 'Designed around morning walks and familiar mealtimes rather than clinical complexity.',
  },
  {
    numeral: 'ii',
    title: 'Thoughtful Formats',
    detail: 'Soft chews, fine meal toppers, and liquid pumps shaped for effortless daily serving.',
  },
  {
    numeral: 'iii',
    title: 'Whole-Life Continuity',
    detail: 'Planned across nutritional foundations, digestion, joints, coat, dental care, and calm.',
  },
];

export function AboutPage() {
  const [activeStageIndex, setActiveStageIndex] = useState(1);
  const currentStage = LIFE_STAGES[activeStageIndex];

  return (
    <>
      {/* 1. Full-Bleed Background Photography Story Hero */}
      <section className="story-hero">
        <img
          src="/images/real-hero-golden-alt.jpg"
          alt="Golden retriever sitting calmly on a sunlit garden path"
          className="story-hero__bg-img story-bg-in"
          loading="eager"
        />
        <div className="story-hero__scrim" aria-hidden="true" />

        <div className="container story-hero__inner">
          <div className="story-hero__copy">
            <span className="story-hero__eyebrow story-stagger story-stagger--1">
              THE ALDER &amp; HOUND STORY
            </span>

            <h1 className="heading-hero story-hero__title">
              <span className="story-hero__line story-stagger story-stagger--2">
                Quiet Rituals.
              </span>
              <span className="story-hero__line story-stagger story-stagger--3">
                Lifelong <em className="story-hero__italic">Companionship.</em>
              </span>
            </h1>

            <p className="lead story-hero__desc story-stagger story-stagger--4">
              We believe everyday care should feel thoughtful, simple and connected to the bond we
              share with our dogs.
            </p>

            <div className="story-hero__actions story-stagger story-stagger--5">
              <a href="#philosophy" className="btn btn--copper story-hero__cta">
                Explore Our Philosophy
                <ArrowRight size={17} aria-hidden="true" />
              </a>
              <Link to="/products" className="editorial-link editorial-link--porcelain">
                Discover Our Products
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Warm Porcelain Everyday Wellness Philosophy */}
      <section id="philosophy" className="section surface--porcelain story-philosophy">
        <div className="container story-essay">
          <Reveal className="story-essay__lead-col">
            <span className="section-numeral" aria-hidden="true">
              01
            </span>
            <span className="kicker kicker--copper">Everyday Dog Wellness</span>
            <h2 className="heading-editorial story-essay__title">
              Good care belongs naturally in the rhythm of real life.
            </h2>
            <p className="lead story-essay__p">
              Caring for a dog shouldn’t feel clinical, crowded, or complicated. True everyday
              wellness grows out of familiar, repeatable moments—morning walks in fresh air,
              unhurried mealtimes, and attentive daily support that fits effortlessly into the way
              you already live together.
            </p>

            <ul className="story-pillars" aria-label="Core philosophy principles">
              {PHILOSOPHY_PILLARS.map((pillar) => (
                <li key={pillar.numeral} className="story-pillar">
                  <span className="story-pillar__num" aria-hidden="true">
                    {pillar.numeral}
                  </span>
                  <div>
                    <h3 className="story-pillar__title">{pillar.title}</h3>
                    <p className="story-pillar__detail">{pillar.detail}</p>
                  </div>
                </li>
              ))}
            </ul>

            <BotanicalCrest className="story-essay__crest" />
          </Reveal>

          <Reveal variant="mask" className="story-essay__visual" delayMs={90}>
            <div className="story-essay__arch-wrap">
              <div className="story-essay__sage-backdrop" aria-hidden="true" />
              <div className="story-essay__copper-outline" aria-hidden="true" />
              <div className="story-essay__arch">
                <img
                  src="/images/real-owner-dog-walk.jpg"
                  alt="Woman walking her dog on a sunlit country path at golden hour"
                  className="story-essay__img"
                  loading="lazy"
                />
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* 3. Deep Ocean Format Craft (Interactive 3D Pedestals) */}
      <section className="section surface--ocean sculpted-grain story-craft">
        <div className="container story-craft__grid">
          <Reveal className="story-craft__visuals">
            <div className="story-craft__trio">
              <div className="story-craft__card">
                <TiltStage className="story-craft__tile" maxTilt={4.5}>
                  <img
                    src="/images/products/01-multivitamin.png"
                    alt="Sample daily multivitamin soft chews jar format reference"
                    loading="lazy"
                  />
                </TiltStage>
                <span className="story-craft__label">Soft Chews</span>
              </div>

              <div className="story-craft__card story-craft__card--center">
                <TiltStage className="story-craft__tile story-craft__tile--featured" maxTilt={4.5}>
                  <img
                    src="/images/products/03-probiotic-powder.png"
                    alt="Sample probiotic powder jar format reference"
                    loading="lazy"
                  />
                </TiltStage>
                <span className="story-craft__label">Meal-Topper Powders</span>
              </div>

              <div className="story-craft__card">
                <TiltStage className="story-craft__tile" maxTilt={4.5}>
                  <img
                    src="/images/products/06-fish-oil.png"
                    alt="Sample liquid omega-3 pump bottle format reference"
                    loading="lazy"
                  />
                </TiltStage>
                <span className="story-craft__label">Liquid Pump</span>
              </div>
            </div>
          </Reveal>

          <Reveal className="story-craft__content" delayMs={100}>
            <span className="section-numeral section-numeral--light" aria-hidden="true">
              02
            </span>
            <span className="kicker">Quality-Focused Formats</span>
            <h2 className="heading-editorial story-craft__title">
              Thoughtful formats tailored to every bowl.
            </h2>
            <p className="lead story-craft__text">
              Every dog has different habits around mealtime. Our proposed ten-product line brings
              together soft chews for effortless daily treats, fine meal-topper powders that blend
              smoothly into food, and a clean pump liquid supplement—each designed around clear,
              unhurried everyday routines.
            </p>
            <Link to="/products" className="editorial-link editorial-link--porcelain story-craft__cta">
              Inspect All Format Concepts
              <ArrowRight size={15} aria-hidden="true" />
            </Link>
          </Reveal>
        </div>
      </section>

      {/* 4. Champagne Sand: Interactive Life-Stage Rhythm */}
      <section className="section surface--sand story-chapters">
        <div className="container story-chapters__grid">
          <Reveal className="story-chapters__content">
            <span className="section-numeral" aria-hidden="true">
              03
            </span>
            <span className="kicker kicker--copper">Through Every Stage</span>
            <h2 className="heading-editorial story-chapters__title">
              Steadfast support from energetic years to slower mornings.
            </h2>

            <div className="stage-tabs" role="tablist" aria-label="Explore wellness by life stage">
              {LIFE_STAGES.map((stage, index) => (
                <button
                  key={stage.id}
                  type="button"
                  role="tab"
                  aria-selected={index === activeStageIndex}
                  className={`stage-tab${index === activeStageIndex ? ' stage-tab--active' : ''}`}
                  onClick={() => setActiveStageIndex(index)}
                >
                  {stage.label}
                </button>
              ))}
            </div>

            <div key={currentStage.id} className="stage-panel" role="tabpanel">
              <span className="stage-panel__sub">{currentStage.sublabel}</span>
              <p className="lead stage-panel__text">{currentStage.description}</p>
            </div>

            <Link to="/products" className="btn btn--teal">
              Explore Products
              <ArrowRight size={17} aria-hidden="true" />
            </Link>
          </Reveal>

          <Reveal variant="mask" className="story-chapters__visual" delayMs={100}>
            <div className="story-chapters__circle-stage">
              <div className="story-chapters__sage-halo" aria-hidden="true" />
              <div className="story-chapters__orbit-ring" aria-hidden="true" />
              <div key={currentStage.id} className="story-chapters__circle">
                <img
                  src={currentStage.image}
                  alt={currentStage.alt}
                  className="story-chapters__img"
                  loading="lazy"
                />
              </div>
              <span className="story-chapters__stage-tag">{currentStage.label}</span>
            </div>
          </Reveal>
        </div>
      </section>

      {/* 5. Closing Midnight Teal Editorial Invitation */}
      <section className="section-compact surface--teal sculpted-grain story-closing">
        <div className="container story-closing__inner">
          <Reveal className="story-closing__copy">
            <span className="kicker">Next Chapter</span>
            <h2 className="heading-editorial story-closing__title">
              Built around quiet consistency, never noise.
            </h2>
          </Reveal>
          <Reveal className="story-closing__actions" delayMs={80}>
            <Link to="/products" className="btn btn--copper">
              View All 10 Concepts
              <ArrowRight size={17} aria-hidden="true" />
            </Link>
            <Link to="/contact" className="editorial-link editorial-link--porcelain">
              Start a Conversation
            </Link>
          </Reveal>
        </div>
      </section>
    </>
  );
}
