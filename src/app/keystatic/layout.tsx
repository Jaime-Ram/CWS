import { notFound } from "next/navigation";
import { cmsAan } from "../../../keystatic.config";
import KeystaticApp from "./keystatic";

export const metadata = { title: "Beheer", robots: { index: false, follow: false } };

export default function Layout() {
  if (!cmsAan) notFound();
  return <KeystaticApp />;
}
