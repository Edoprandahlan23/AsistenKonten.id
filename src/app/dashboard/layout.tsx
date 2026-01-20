import Link from 'next/link';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Logo } from '@/components/icons';

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="min-h-screen w-full flex flex-col bg-muted/40">
      <header className="sticky top-0 z-30 flex h-14 items-center gap-4 border-b bg-background px-4 sm:static sm:h-auto sm:border-0 sm:bg-transparent sm:px-6">
        <Link href="/">
          <Logo />
        </Link>
        <div className="ml-auto flex items-center gap-2">
            <Avatar>
                <AvatarImage src="https://picsum.photos/seed/avatar/40/40" data-ai-hint="user avatar"/>
                <AvatarFallback>U</AvatarFallback>
            </Avatar>
        </div>
      </header>
      <main className="flex-1 p-4 sm:px-6 sm:py-0">
        {children}
      </main>
    </div>
  );
}
