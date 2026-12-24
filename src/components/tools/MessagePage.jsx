import { Link } from 'react-router';
import { Button } from '@/components/ui/button';

/** Simple full-screen message, used for missing pages and loading errors. */
export function MessagePage({ title, text, children }) {
  return (
    <main className="tool-page grid min-h-svh place-items-center px-6">
      <title>{`${title} | BuildProPilot`}</title>
      <div className="max-w-lg">
        <h1 className="text-4xl font-semibold tracking-[-0.05em] sm:text-5xl">{title}</h1>
        <p className="mt-4 text-lg text-muted-foreground">{text}</p>
        <div className="mt-8 flex flex-wrap gap-3">
          {children}
          <Button asChild size="lg" variant={children ? 'outline' : 'default'}>
            <Link to="/">Go to the home page</Link>
          </Button>
        </div>
      </div>
    </main>
  );
}
