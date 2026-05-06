import React from "react";
import Link from "next/link";

export default function Header() {
  return (
    <header className="bg-surface border-b border-surface-container">
      <div className="max-w-container-max mx-auto px-gutter h-20 flex items-center justify-between">
        <div className="font-headline-md text-headline-md text-on-surface">
          Ceylon Wedding
        </div>

        <nav className="hidden md:flex items-center gap-8 font-label-sm text-label-sm tracking-widest">
          <Link href="/" className="text-primary border-b-2 border-primary pb-1 uppercase">Home</Link>
          <Link href="/vendors" className="text-on-surface-variant hover:text-primary transition-colors uppercase">Vendors</Link>
          <Link href="/contact" className="text-on-surface-variant hover:text-primary transition-colors uppercase">Contact</Link>
        </nav>

        <div className="flex items-center gap-6">
          <div className="flex items-center gap-3">
            <div className="text-right hidden sm:block">
              <div className="font-body-md font-medium text-on-surface leading-tight">Studio Serendib</div>
              <Link href="/login" className="text-[10px] font-bold text-primary tracking-widest uppercase hover:underline">
                login | 
              </Link>
              <Link href="/dashboard" className="text-[10px] font-bold text-primary tracking-widest uppercase hover:underline">
                User Profile
              </Link>
            </div>
            <div className="w-10 h-10 rounded-md overflow-hidden bg-surface-container border border-outline-variant">
              <img
                src="https://lh3.googleusercontent.com/aida/ADBb0uhKYuPxht6N-0x3F5OAAtrsjR2gf1qNx4H_Oq42hUoem4-ExbDfYO8WQTp9jbsJVpjgSVZBLJTU5Own0icxOBylvVw7Jky2-vODwQe9eycCC_zJL7rtJG7aiBnWj3CZ4kXHINOR6zC7SI142LDvPXQmbcwcY7slzOSy6o4K5qCab1Z_Bxf6y7NXS8Czli30-pXB81QlRCCO55a2adShwkXv8RXIme9AZe-cEhFDvRAqA9pRH2qq-tudcRJ4AQhfgyoOwMMBOOvDkQ"
                alt="Studio Serendib"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}
