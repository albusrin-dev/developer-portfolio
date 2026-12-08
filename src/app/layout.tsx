import type { Metadata } from "next";
import type { ReactNode } from "react";
import { portfolio } from "../config/portfolio";
import "./styles.css";

export const metadata: Metadata = {
  title: portfolio.name + " · AI Agent Engineering",
  description: portfolio.introduction,
};

export default function Layout({ children }: { children: ReactNode }) {
  return <html lang="en"><body>{children}</body></html>;
}
