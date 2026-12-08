import type { Metadata } from "next";

export const metadata: Metadata = {
  title: { default: "Admin", template: "%s · Duyum admin" },
  robots: { index: false, follow: false, nocache: true },
};

/** Admin bölməsi: public saytın header/footer-i yoxdur */
export default function AdminRootLayout({ children }: LayoutProps<"/admin">) {
  return <div className="min-h-screen bg-sand">{children}</div>;
}
