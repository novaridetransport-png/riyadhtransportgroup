import { SiteFooter } from "@/components/footer/site-footer";
import { SiteHeader } from "./site-header";
import { TopBar } from "./top-bar";

/** Public website frame. The admin area does not use it. */
export function SiteShell({ children }: { children: React.ReactNode }) {
  return (
    <>
      <TopBar />
      <SiteHeader />
      <main id="main" tabIndex={-1} className="flex-1 outline-none">{children}</main>
      <SiteFooter />
    </>
  );
}
