import { navLinks } from "@/content/site";
import { Logo } from "./Logo";

export function Footer() {
  return (
    <footer className="bg-navy-deep pt-12 pb-28 text-mist md:pb-12">
      <div className="wrap flex flex-col gap-8 md:flex-row md:items-center md:justify-between">
        <div>
          <Logo />
          <p className="mt-2">وكالة تسويق مصرية</p>
        </div>
        <nav aria-label="روابط آخر الصفحة" className="flex flex-wrap gap-x-7 gap-y-1 md:pe-20">
          {navLinks.map((l) => (
            <a key={l.href} href={l.href} className="py-2 transition-colors hover:text-white">
              {l.label}
            </a>
          ))}
        </nav>
      </div>
    </footer>
  );
}
