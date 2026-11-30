import { redirect } from 'next/navigation';

// Middleware redirects / → /es before this renders,
// but kept as a safety net for direct SSR edge cases.
export default function RootPage() {
  redirect('/es');
}
