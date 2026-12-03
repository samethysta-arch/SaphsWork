import type { Metadata } from "next";
import DefaultAcceptPresentation from "../../../components/DefaultAcceptPresentation";

export const metadata: Metadata = {
  title: "Default Accept — Presentation",
  description: "Default Accept case study presentation.",
  alternates: { canonical: "/work/present/" },
};

export default function PresentationPage() {
  return <DefaultAcceptPresentation />;
}
