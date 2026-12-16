import { Link } from 'react-router-dom';
import { BotanicalCrest } from './BotanicalMotifs';
import { BrandLogo } from './BrandLogo';
import './Footer.css';

const CURRENT_YEAR = new Date().getFullYear();

export function Footer() {
  return (
    <footer className="site-footer botanical-texture">
      <div className="container">
        <div className="site-footer__top">
          <div className="site-footer__brand">
            <Link to="/" className="site-footer__logo-link" aria-label="Alder & Hound Home">
              <BrandLogo size="footer" />
            </Link>
            <p className="site-footer__summary">
              Botanical everyday nutritional supplement concepts designed for calmer routines and
              happier days together.
            </p>
            <BotanicalCrest className="site-footer__crest" />
          </div>

          <div>
            <p className="site-footer__heading">Explore</p>
            <ul className="site-footer__list">
              <li>
                <Link to="/">Home</Link>
              </li>
              <li>
                <Link to="/products">Products</Link>
              </li>
              <li>
                <Link to="/about">Our Story</Link>
              </li>
              <li>
                <Link to="/contact">Contact</Link>
              </li>
            </ul>
          </div>

          <div>
            <p className="site-footer__heading">Collection</p>
            <ul className="site-footer__list">
              <li>
                <Link to="/products?category=launch">Daily Multivitamin</Link>
              </li>
              <li>
                <Link to="/products?category=gut">Gut Health &amp; Digestion</Link>
              </li>
              <li>
                <Link to="/products?category=joint-coat">Joint &amp; Coat</Link>
              </li>
              <li>
                <Link to="/products?category=care-calm">Dental, Calm &amp; Immune</Link>
              </li>
            </ul>
          </div>

          <div>
            <p className="site-footer__heading">Inquiries</p>
            <ul className="site-footer__list site-footer__list--plain">
              <li>hello@alderandhound.example</li>
              <li>United States · Client Showcase</li>
              <li>
                <Link to="/contact">Open Demo Form</Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="site-footer__bottom">
          <p className="site-footer__legal">
            &copy; {CURRENT_YEAR} Alder &amp; Hound. All rights reserved.
          </p>
          <p className="site-footer__note">
            Informational brand demonstration — proposed product concepts shown for preview only.
          </p>
        </div>
      </div>
    </footer>
  );
}
