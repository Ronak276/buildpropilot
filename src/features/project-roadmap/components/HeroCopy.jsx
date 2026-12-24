import { Sun } from 'lucide-react';
import { Link } from 'react-router';
import { Button } from '@/components/ui/button';
import { HERO } from '../data';

export function HeroCopy() {
  return (
    <>
      <div className="tp-label">
        <Sun className="size-4" aria-hidden="true" /> {HERO.label}
      </div>
      <h1 className="tp-h1 mt-5">
        {HERO.title[0]} <span className="tp-gradient-text block">{HERO.title[1]}</span>
      </h1>
      <p className="tp-lead mt-4 max-w-[36ch]">{HERO.text}</p>
      <div className="mt-8 flex flex-wrap gap-3">
        <Button asChild className="h-14 px-7 text-[15px] shadow-[0_8px_30px_#414bf933]">
          <Link to="/signup">Start planning</Link>
        </Button>
        <Button asChild variant="outline" className="h-14 px-7 text-[15px]">
          <Link to="/contact">Book a demo</Link>
        </Button>
      </div>
    </>
  );
}
