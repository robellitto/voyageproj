import type { Metadata } from "next";
import type { ReactNode } from "react";

export const metadata: Metadata = {
  title: "Hotello | Front Desk Dashboard",
  description: "Hotel front desk operations dashboard",
};

export default function RootLayout({ children }: Readonly<{ children: ReactNode }>) {
  return (
      <main>{children}</main>
    
  );
}
