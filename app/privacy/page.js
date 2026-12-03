import LegalPage from "../components/ui/LegalPage";

export const metadata = {
  title: "Privacy Policy",
  alternates: { canonical: "/privacy" },
};

export default function PrivacyPage() {
  return <LegalPage type="privacy" />;
}
