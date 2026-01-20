import { Logo } from '@/components/icons';

export function Footer() {
  return (
    <footer id="footer" className="border-t">
      <div className="container py-8 flex flex-col md:flex-row justify-between items-center gap-4">
        <div>
          <a href="/">
            <Logo />
          </a>
        </div>
        <p className="text-sm text-muted-foreground">
          &copy; {new Date().getFullYear()} AsistenKonten.id. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
