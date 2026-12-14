import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { BotanicalCrest, BotanicalSprig } from '../components/BotanicalMotifs';
import { Reveal } from '../components/Reveal';
import './AboutPage.css';

export function AboutPage() {
  return (
    <>
      {/* 1. Deep Evergreen Editorial Story Hero */}
      <section className="story-hero surface--evergreen botanical-texture">
        <BotanicalSprig className="story-hero__sprig" />

        <div className="container story-hero__grid">
          <div className="story-hero__copy">
            <span className="kicker kicker--sage">Our Story</span>
            <h1 className="heading-hero story-hero__title">
              Quiet Rituals.{' '}
              <span className="serif-italic story-hero__italic">Lifelong Companionship.</span>
            </h1>
            <p className="lead story-hero__desc">
              Alder &amp; Hound is a modern US dog wellness concept rooted in steady everyday
              routines, quality-focused nutritional formats, and calm support through every chapter
              of a dog’s life.
            </p>
          </div>

          <div className="story-hero__media">
            <img
              src="/images/about-lifestyle.jpg"
              alt="Adult dog resting peacefully beside its owner on sunlit oak flooring"
              className="story-hero__img"
            />
          </div>
        </div>
      </section>

      {/* 2. Warm Ivory Everyday Wellness Essay */}
      <section className="section surface--ivory">
        <div className="container story-essay">
          <Reveal className="story-essay__lead-col">
            <span className="kicker kicker--terracotta">Everyday Dog Wellness</span>
            <h2 className="heading-editorial story-essay__title">
              Good care belongs naturally in the rhythm of real life.
            </h2>
          </Reveal>

          <Reveal className="story-essay__body-col" delayMs={90}>
            <p className="lead story-essay__p">
              Caring for a dog shouldn’t feel clinical, crowded, or complicated. True everyday
              wellness grows out of familiar, repeatable moments—morning walks in fresh air,
              unhurried mealtimes, and attentive daily support that fits effortlessly into the way
              you already live together.
            </p>
            <p className="story-essay__p-secondary">
              Rather than noisy shelves and confusing claims, we focus on clean, recognizable
              concepts built around comfort, balance, and ease of use.
            </p>
            <BotanicalCrest className="story-essay__crest" />
          </Reveal>
        </div>
      </section>

      {/* 3. Midnight Green Format Craft & Packaging */}
      <section className="section surface--midnight botanical-texture story-craft">
        <div className="container story-craft__grid">
          <Reveal className="story-craft__visuals">
            <div className="story-craft__pair">
              <div className="story-craft__tile">
                <img
                  src="/images/products/03-probiotic-powder.png"
                  alt="Reference probiotic powder jar from Garmon Corp (NaturVet)"
                  loading="lazy"
                />
              </div>
              <div className="story-craft__tile story-craft__tile--offset">
                <img
                  src="/images/products/06-fish-oil.png"
                  alt="Reference salmon oil liquid supplement pump bottle from Garmon Corp (NaturVet)"
                  loading="lazy"
                />
              </div>
            </div>
            <p className="story-craft__ref">
              Visual references: Garmon Corp (NaturVet) sample powder and liquid formats.
            </p>
          </Reveal>

          <Reveal className="story-craft__content" delayMs={100}>
            <span className="kicker">Quality-Focused Formats</span>
            <h2 className="heading-editorial story-craft__title">
              Thoughtful formats tailored to every bowl.
            </h2>
            <p className="lead story-craft__text">
              Every dog has different habits around mealtime. Our proposed ten-product line brings
              together soft chews for effortless daily treats, fine meal-topper powders that blend
              smoothly into food, and a clean pump liquid supplement—each dressed in calm
              botanical packaging designed to feel at home on your counter.
            </p>
          </Reveal>
        </div>
      </section>

      {/* 4. Warm Ivory Soft: Supporting Different Stages of Life */}
      <section className="section surface--ivory-soft story-chapters">
        <div className="container story-chapters__grid">
          <Reveal className="story-chapters__content">
            <span className="kicker kicker--terracotta">Through Every Stage</span>
            <h2 className="heading-editorial story-chapters__title">
              Steadfast support from energetic years to slower mornings.
            </h2>
            <p className="lead story-chapters__text">
              As dogs grow from curious young adults into seasoned senior companions, their daily
              needs evolve naturally. Our collection spans foundational daily nutrition, gut
              comfort, mobility support, coat care, dental hygiene, and soothing calm—designed to
              keep everyday routines gentle and dependable at every age.
            </p>
            <Link to="/products" className="btn btn--evergreen">
              Explore Products
              <ArrowRight size={17} aria-hidden="true" />
            </Link>
          </Reveal>

          <Reveal className="story-chapters__visual" delayMs={100}>
            <div className="story-chapters__media">
              <img
                src="/images/life-stages.jpg"
                alt="Young Australian Shepherd and senior Labrador resting together in sunlit garden grass"
                className="story-chapters__img"
                loading="lazy"
              />
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
