import React, { Suspense } from "react";

import DesktopHeader from "./navBar/DesktopHeader";
import MobileNav from "./navBar/MobileNav";

export default function Navbar() {
  return (
    <header className="sticky top-0 z-50 bg-background">
     
      
      {/* Desktop Navbar with Suspense */}
      <div className="hidden md:block">
        <Suspense fallback={<div className="h-20 bg-background border-b border-border/30" />}>
          <DesktopHeader />
        </Suspense>
      </div>

      {/* Mobile Navbar with Suspense */}
      <div className="md:hidden">
        <Suspense fallback={<div className="h-14 bg-background border-b border-border/40" />}>
          <MobileNav />
        </Suspense>
      </div>
    </header>
  );
}