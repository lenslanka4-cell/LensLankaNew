import React from "react";
import Link from "next/link";

export default function Footer() {
  return (
    <footer className="bg-surface-container dark:bg-surface-container-highest full-width">
      <div className="flex flex-col md:flex-row justify-between items-center px-gutter py-section-gap max-w-container-max mx-auto w-full gap-unit">
        <div className="flex flex-col items-center md:items-start gap-4">
          <span className="font-headline-md text-headline-md text-on-surface dark:text-on-primary-fixed">Ceylon Wedding</span>
          <p className="font-body-md text-body-md text-on-surface-variant dark:text-surface-variant max-w-xs text-center md:text-left">© 2024 Ceylon Wedding. Curating timeless moments.</p>
        </div>
        <div className="flex flex-wrap justify-center gap-8 my-8 md:my-0">
          <Link href="#" className="text-on-surface-variant dark:text-surface-variant hover:text-primary transition-colors font-body-md text-body-md">Privacy Policy</Link>
          <Link href="#" className="text-on-surface-variant dark:text-surface-variant hover:text-primary transition-colors font-body-md text-body-md">Terms of Service</Link>
          <Link href="#" className="text-on-surface-variant dark:text-surface-variant hover:text-primary transition-colors font-body-md text-body-md">Vendor Portal</Link>
          <Link href="#" className="text-on-surface-variant dark:text-surface-variant hover:text-primary transition-colors font-body-md text-body-md">Contact Support</Link>
        </div>
        <div className="flex gap-6">
          <Link href="#" className="text-on-surface-variant hover:text-primary transition-colors">
            <span className="material-symbols-outlined">public</span>
          </Link>
          <Link href="#" className="text-on-surface-variant hover:text-primary transition-colors">
            <span className="material-symbols-outlined">share</span>
          </Link>
          <Link href="#" className="text-on-surface-variant hover:text-primary transition-colors">
            <span className="material-symbols-outlined">mail</span>
          </Link>
        </div>
      </div>
    </footer>
  );
}
