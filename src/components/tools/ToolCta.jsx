import { Link } from 'react-router';
import { Button } from '@/components/ui/button';

/** Closing banner of a tool page, with the finished home from the home page. */
export function ToolCta({ title, text }) {
  return (
    <section className="relative overflow-hidden bg-[#e9ebff]">
      <div
        aria-hidden="true"
        className="absolute inset-x-0 bottom-0 h-[280px] bg-[url(/assets/home-DSk4Nbnm.webp)] bg-cover bg-[70%_50%] mask-t-from-70% md:inset-0 md:h-auto md:bg-right md:mask-none"
      />
      <div className="tp-shell relative pt-20 pb-[320px] md:py-[clamp(110px,13vw,210px)]">
        <h2 className="tp-h2 md:max-w-[11ch]">{title}</h2>
        <p className="tp-lead mt-5 max-w-[34ch]">{text}</p>
        <Button asChild className="mt-8 h-14 px-7 text-[15px] shadow-[0_8px_30px_#414bf933]">
          <Link to="/signup">Start planning</Link>
        </Button>
      </div>
    </section>
  );
}
