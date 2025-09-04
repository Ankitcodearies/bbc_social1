import { AuthProvider } from "./context/AuthContext";
import "./globals.css";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Next.js Firebase Auth",
  description: "Google, GitHub, and Email Authentication"
};


export default function AuthLayout({ children }: { children: React.ReactNode }) {
  // optional: add wrappers specific to Auth pages only (e.g., narrow container)
  return <>{children}</>;
}

