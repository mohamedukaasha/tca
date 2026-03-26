import { ReactNode } from "react";
import Header from "./Header";
import Footer from "./Footer";

interface LayoutProps {
  children: ReactNode;
  noPadding?: boolean;
}

export default function Layout({ children, noPadding }: LayoutProps) {
  return (
    <div className="min-h-screen bg-background overflow-x-hidden">
      <Header />
      <main className={noPadding ? "" : "pt-20"}>
        {children}
      </main>
      <Footer />
    </div>
  );
}
