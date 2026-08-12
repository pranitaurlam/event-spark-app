import type { ReactNode } from "react";
import { Navbar } from "@/components/navbar";
import { Footer } from "@/components/footer";
import { PageTransition } from "@/components/reveal";

export function SiteLayout({ children, mesh = false }: { children: ReactNode; mesh?: boolean }) {
  return (
    <div className={`min-h-dvh ${mesh ? "gradient-mesh" : ""}`}>
      <Navbar />
      <main>
        <PageTransition>{children}</PageTransition>
      </main>
      <Footer />
    </div>
  );
}