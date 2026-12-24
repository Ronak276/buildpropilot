import { MessagePage } from '@/components/tools/MessagePage';
import { Button } from '@/components/ui/button';

export function RouteErrorPage() {
  return (
    <MessagePage
      title="This page did not load"
      text="Check your internet connection, then reload the page."
    >
      <Button size="lg" onClick={() => window.location.reload()}>
        Reload page
      </Button>
    </MessagePage>
  );
}
