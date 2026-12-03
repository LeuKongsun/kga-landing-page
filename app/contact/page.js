import Contact from "../components/ui/Contact";

export const metadata = {
  title: "Contact",
  alternates: {
    canonical: "/contact",
  },
};

export default function ContactPage() {
  return <Contact standalone />;
}
