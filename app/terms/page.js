import LegalPage from "../components/ui/LegalPage";

export const metadata = {
  title: "Terms of Service",
  alternates: { canonical: "/terms" },
};

export default function TermsPage() {
  return <LegalPage type="terms" />;
}
