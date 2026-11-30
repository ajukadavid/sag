import { WHATSAPP_QUOTE_URL } from "@/lib/contact";
import { Icon } from "./Icon";
import { Logo } from "./Logo";

export function Header() {
  return (
    <header className="sticky top-0 z-40 bg-light-surface border-b border-light-outline-variant">
      <div className="max-w-7xl mx-auto px-page-margin lg:px-12 h-20 flex items-center justify-between gap-gutter-lg">
        <a
          href="#top"
          aria-label="SunnyAxis Global home"
          className="focus-visible:outline focus-visible:outline-2 focus-visible:outline-light-primary rounded-DEFAULT"
        >
          <Logo priority />
        </a>

        <nav
          aria-label="Primary navigation"
          className="hidden md:flex items-center gap-gutter-xl"
        >
          <a
            href="#flagship"
            className="font-label text-label-lg text-light-on-surface-variant hover:text-light-primary transition-colors duration-state-change"
          >
            18&quot; Solar Fan
          </a>
          <a
            href="#procurement"
            className="font-label text-label-lg text-light-on-surface-variant hover:text-light-primary transition-colors duration-state-change"
          >
            China Procurement
          </a>
          <a
            href="#sourcing"
            className="font-label text-label-lg text-light-on-surface-variant hover:text-light-primary transition-colors duration-state-change"
          >
            What We Source
          </a>
          <a
            href="#contact"
            className="font-label text-label-lg text-light-on-surface-variant hover:text-light-primary transition-colors duration-state-change"
          >
            Contact
          </a>
        </nav>

        <div className="flex items-center gap-gutter-sm">
          <button
            type="button"
            aria-label="Open order bag"
            className="inline-flex items-center justify-center w-11 h-11 rounded-full border border-light-outline-variant bg-light-surface-container-lowest text-light-on-surface transition-colors duration-state-change ease-state-change hover:bg-light-surface-container-low focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary"
          >
            <Icon name="shopping_bag" className="text-title-lg" />
          </button>

          <a
            href={WHATSAPP_QUOTE_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden sm:inline-flex items-center justify-center gap-gutter-sm px-gutter-lg py-3 rounded-full bg-light-primary text-light-on-primary font-label text-label-lg transition-colors duration-state-change ease-state-change hover:bg-light-primary-container focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary"
          >
            Request quote
          </a>
        </div>
      </div>
    </header>
  );
}
