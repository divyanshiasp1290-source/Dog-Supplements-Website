import './BrandLogo.css';

interface BrandLogoProps {
  size?: 'header' | 'footer';
  showTagline?: boolean;
}

export function BrandLogo({ size = 'header', showTagline = true }: BrandLogoProps) {
  return (
    <span className={`brand-logo brand-logo--${size}`}>
      <svg
        className="brand-logo__crest"
        viewBox="0 0 48 48"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
      >
        {/* Outer heritage medallion */}
        <circle cx="24" cy="24" r="22.25" stroke="#B89558" strokeWidth="1.2" />
        <circle cx="24" cy="24" r="19.25" stroke="#B89558" strokeWidth="0.65" opacity="0.45" />

        {/* Subtle botanical alder branch along the base */}
        <path
          d="M11 33.5C15.5 36.8 22.5 38 29.5 35.5"
          stroke="#A6B49A"
          strokeWidth="1.15"
          strokeLinecap="round"
        />
        <path
          d="M14.5 35.2C12.2 32.5 11.8 29.5 13.4 27.6C15.6 29 16.2 32.2 14.5 35.2Z"
          fill="#B89558"
          opacity="0.88"
        />
        <path
          d="M28.2 35.6C30.8 34.4 33.2 32.2 33.6 29.5C31 29.8 28.8 32.2 28.2 35.6Z"
          fill="#B89558"
          opacity="0.88"
        />

        {/* Minimalist noble hound profile */}
        <path
          d="M17.2 32.2C17.8 27.8 18.8 24.4 18.4 20.6C18.1 17.8 16.5 15.6 15.8 13.6C17.9 13.8 19.8 15 21.1 16.5C22.4 15.9 24 15.9 25.4 16.6C27.2 17.4 28.8 18.6 31.6 19.2C33.3 19.6 34.6 20.3 34.8 21.6C35 22.9 33.9 23.9 32.1 24.2C30.4 24.5 29.2 24.3 28.1 24.9C27.2 25.4 26.8 26.5 27.1 28.2C27.4 29.8 27.9 31.1 28.4 32.2"
          stroke="#F5F0E6"
          strokeWidth="1.45"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        {/* Ear fold & eye detail */}
        <path
          d="M19.8 17.2C20.6 19.4 20.4 21.8 19.3 23.5"
          stroke="#B89558"
          strokeWidth="1.15"
          strokeLinecap="round"
        />
        <circle cx="26.3" cy="19.6" r="0.9" fill="#B89558" />
      </svg>

      <span className="brand-logo__text-group">
        <span className="brand-logo__wordmark">
          Alder <span className="brand-logo__amp">&amp;</span> Hound
        </span>
        {showTagline && <span className="brand-logo__sub">Botanical Apothecary</span>}
      </span>
    </span>
  );
}
