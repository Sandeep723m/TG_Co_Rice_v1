import type { ReactNode } from "react";
import { StoreFrame } from "./storefront";

export function RicePolicy({ title, summary, children }: { title: string; summary: string; children: ReactNode }) {
  return (
    <StoreFrame homepageFooter>
      <main className="store-main rice-policy" aria-labelledby="rice-policy-title">
        <header>
          <p className="store-eyebrow">TG.CO Finest Rice</p>
          <h1 id="rice-policy-title">{title}</h1>
          <p>{summary}</p>
        </header>
        {children}
      </main>
    </StoreFrame>
  );
}
