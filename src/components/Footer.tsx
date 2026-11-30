import { Icon } from "./Icon";
import { Logo } from "./Logo";

export function Footer() {
  return (
    <footer className="bg-light-surface border-t border-light-outline-variant">
      <div className="max-w-7xl mx-auto px-page-margin lg:px-12 py-12 grid grid-cols-1 md:grid-cols-12 gap-gutter-xl">
        <div className="md:col-span-5 flex flex-col gap-gutter-sm">
          <Logo markClassName="h-12 w-auto" />
          <p className="font-body text-body-md text-light-on-surface-variant max-w-sm">
            Connecting You to Quality Globally. Dual operations in Lagos,
            Nigeria and Hangzhou, China—delivering solar comfort and seamless
            procurement.
          </p>
        </div>

        <div className="md:col-span-3 flex flex-col gap-gutter-sm">
          <span className="font-label text-label-sm uppercase tracking-wider text-light-on-surface-variant">
            Company
          </span>
          <a
            href="#flagship"
            className="font-body text-body-md text-light-on-surface-variant hover:text-light-primary"
          >
            18&quot; Solar Fan
          </a>
          <a
            href="#procurement"
            className="font-body text-body-md text-light-on-surface-variant hover:text-light-primary"
          >
            China Procurement
          </a>
          <a
            href="#sourcing"
            className="font-body text-body-md text-light-on-surface-variant hover:text-light-primary"
          >
            What We Source
          </a>
        </div>

        <div className="md:col-span-4 flex flex-col gap-gutter-sm">
          <span className="font-label text-label-sm uppercase tracking-wider text-light-on-surface-variant">
            Connect
          </span>
          <a
            href="https://www.instagram.com/sunnyaxis_global/"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-gutter-sm font-body text-body-md text-light-on-surface-variant hover:text-light-primary"
          >
            <Icon name="photo_camera" className="text-title-md" />
            <span>Instagram — @sunnyaxis_global</span>
          </a>
          <a
            href="https://web.facebook.com/Sunnysideatealtd/"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-gutter-sm font-body text-body-md text-light-on-surface-variant hover:text-light-primary"
          >
            <Icon name="public" className="text-title-md" />
            <span>Facebook — SunnyAxis Global</span>
          </a>
        </div>
      </div>

      <div className="border-t border-light-outline-variant py-gutter-lg">
        <div className="max-w-7xl mx-auto px-page-margin lg:px-12 flex flex-col sm:flex-row items-center justify-between gap-gutter-sm">
          <span className="font-label text-label-sm text-light-on-surface-variant">
            © 2026 SunnyAxis Global. All rights reserved.
          </span>
          <span className="font-label text-label-sm text-light-on-surface-variant">
            Lagos, Nigeria • Hangzhou, China
          </span>
        </div>
      </div>
    </footer>
  );
}
