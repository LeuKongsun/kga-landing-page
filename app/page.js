import dynamic from "next/dynamic";
import Hero from "./components/ui/Hero";

const IntroVideo = dynamic(() => import("./components/ui/IntroVideo"), { ssr: true });
const Courses = dynamic(() => import("./components/ui/Courses"), { ssr: true });
const CTA = dynamic(() => import("./components/ui/CTA"), { ssr: true });
const Testimonials = dynamic(() => import("./components/ui/Testimonials"), { ssr: true });
const Products = dynamic(() => import("./components/ui/Products"), { ssr: true });
const ProjectPreview = dynamic(() => import("./components/ui/Project/ProjectPreview"), { ssr: true });
const MapGallery = dynamic(() => import("./components/ui/MapGallery"), { ssr: true });
const BlogPreview = dynamic(() => import("./components/ui/Blog/BlogPreview"), { ssr: true });
const OpenKGAPreview = dynamic(() => import("./components/ui/OpenKGA/OpenKGAPreview"), { ssr: true });
const Contact = dynamic(() => import("./components/ui/Contact"), { ssr: true });

export default function Home() {
  return (
    <>
      <Hero />
      <IntroVideo />
      <div className="py-4">
        <Courses />
      </div>
      <CTA />
      <div className="bg-brand-blue/[0.04] py-4 dark:bg-white/[0.02]">
        <Products />
      </div>
      <ProjectPreview />
      <MapGallery />
      <div className="bg-brand-blue/[0.04] py-4 dark:bg-white/[0.02]">
        <BlogPreview />
      </div>
      <OpenKGAPreview />
      <div className="bg-brand-blue/[0.04] py-4 dark:bg-white/[0.02]">
        <Testimonials />
      </div>
      <Contact />
    </>
  );
}
