import { Check } from 'lucide-react';
import { Link } from 'react-router';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';
import { Reveal } from './Reveal';

/** The photo shows three homes side by side. `home` picks one. */
const HOMES = { modern: '0% 50%', porch: '50% 50%', cabin: '100% 50%' };

/** Closing sign-up section with a photo. `points` is a short list of what the visitor gets. `note` adds a line about plans. */
export function SignupPanel({ title, text, points, note, home = 'porch', photoRight = false }) {
  return (
    <section className="tp-shell tp-section">
      <Reveal className="tp-card grid lg:grid-cols-2">
        <div
          aria-hidden="true"
          className={cn(
            '@container-size min-h-[300px] sm:min-h-[420px] lg:min-h-[600px]',
            photoRight && 'lg:order-last'
          )}
        >
          {/* Each home is a third of the photo, so three times the longer side shows exactly one. */}
          <div
            className="size-full bg-[url(/assets/homes-C7l_ILeR.webp)]"
            style={{ backgroundPosition: HOMES[home], backgroundSize: 'calc(3 * max(100cqw, 100cqh)) auto' }}
          />
        </div>
        <div className="flex flex-col justify-center bg-linear-140 from-[#f6f9ff] to-[#eeeaff] p-7 sm:p-12 lg:p-16">
          <h2 className="tp-h2 text-[clamp(36px,3.8vw,64px)]!">{title}</h2>
          <p className="tp-lead mt-5 max-w-[46ch]">{text}</p>
          <ul className="mt-7 grid gap-3.5 text-[17px]">
            {points.map((point) => (
              <li key={point} className="flex gap-3.5">
                <span className="mt-0.5 grid size-6 shrink-0 place-items-center bg-primary text-white">
                  <Check className="size-4" aria-hidden="true" />
                </span>
                {point}
              </li>
            ))}
          </ul>
          <div className="mt-9 flex flex-wrap gap-3">
            <Button asChild className="h-14 px-8 text-base shadow-[0_8px_30px_#414bf933]">
              <Link to="/signup">Create your account</Link>
            </Button>
            <Button asChild variant="outline" className="h-14 px-7 text-base">
              <Link to="/contact">Ask a question</Link>
            </Button>
          </div>
          {note && (
            <p className="mt-5 text-[15px] text-muted-foreground">
              {note}{' '}
              <Link to="/#pricing" className="font-medium text-primary underline underline-offset-4">
                Compare plans
              </Link>
            </p>
          )}
        </div>
      </Reveal>
    </section>
  );
}
