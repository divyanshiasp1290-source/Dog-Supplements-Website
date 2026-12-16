import { useId, useState } from 'react';
import { ChevronDown } from 'lucide-react';
import './FaqAccordion.css';

export interface FaqItem {
  question: string;
  answer: string;
}

interface FaqAccordionProps {
  items: FaqItem[];
}

export function FaqAccordion({ items }: FaqAccordionProps) {
  const [openIndex, setOpenIndex] = useState<number | null>(0);
  const baseId = useId();

  return (
    <div className="faq-list">
      {items.map((item, index) => {
        const isOpen = openIndex === index;
        const panelId = `${baseId}-panel-${index}`;
        const triggerId = `${baseId}-trigger-${index}`;

        return (
          <div key={item.question} className={`faq-item${isOpen ? ' faq-item--open' : ''}`}>
            <button
              id={triggerId}
              type="button"
              className="faq-item__trigger"
              aria-expanded={isOpen}
              aria-controls={panelId}
              onClick={() => setOpenIndex(isOpen ? null : index)}
            >
              <span className="faq-item__question">{item.question}</span>
              <ChevronDown
                size={20}
                className="faq-item__chevron"
                aria-hidden="true"
              />
            </button>
            <div
              id={panelId}
              role="region"
              aria-labelledby={triggerId}
              className="faq-item__panel"
              hidden={!isOpen}
            >
              <p className="faq-item__answer">{item.answer}</p>
            </div>
          </div>
        );
      })}
    </div>
  );
}
