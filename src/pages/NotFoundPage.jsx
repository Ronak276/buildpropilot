import { MessagePage } from '@/components/tools/MessagePage';

export function NotFoundPage() {
  return (
    <MessagePage
      title="Page not found"
      text="This address does not match any page. Check the link, or start again from the home page."
    />
  );
}
