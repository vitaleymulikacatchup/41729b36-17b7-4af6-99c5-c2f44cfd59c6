"use client";
import { ThemeProvider } from "@/providers/ThemeProvider";
import NavbarStyleApple from '@/components/navbar/NavbarStyleApple/NavbarStyleApple';
import HeroSplit from '@/components/sections/hero/HeroSplit';
import ContactSplit from '@/components/sections/contact/ContactSplit';
import FooterBase from '@/components/sections/footer/FooterBase';

const assetMap = [
  {"id": "hero-image", "url": "https://images.pexels.com/photos/34266111/pexels-photo-34266111.jpeg?auto=compress&cs=tinysrgb&h=650&w=940", "alt": "modern SaaS platform - Photo by Pramod Giri"},
  {"id": "feature1", "url": "https://images.pexels.com/photos/22857862/pexels-photo-22857862.jpeg?auto=compress&cs=tinysrgb&h=650&w=940", "alt": "Drone shot capturing a stunning aerial view of a sandy shoreline meeting blue water in Ella, Wisconsin."},
  {"id": "feature2", "url": "https://images.pexels.com/photos/256292/pexels-photo-256292.jpeg?auto=compress&cs=tinysrgb&h=650&w=940", "alt": "Sleek black mirror surface displaying the T symbol with a heart reflection in a minimalist style."}
];

export default function Home() {
  return (
    <ThemeProvider
      defaultButtonVariant="text-stagger"
      defaultTextAnimation="entrance-slide"
      borderRadius="rounded"
    >
      <div id="nav" data-section="nav">
        <NavbarStyleApple
          navItems={[
            { name: "Home", id: "home" },
            { name: "Features", id: "features" },
            { name: "About", id: "about" },
            { name: "Contact", id: "contact" }
          ]}
          brandName="Your SaaS"
        />
      </div>
      <div id="hero" data-section="hero" className="scroll-mt-24">
        <div className="mx-auto px-4 md:px-6">
          <HeroSplit
            title="Welcome to Your SaaS"
            description="Revolutionize your business with our cutting-edge platform."
            imageSrc={assetMap.find(a => a.id === "hero-image")?.url}
            buttons={[
              { text: "Get Started", href: "contact" },
              { text: "Learn More", href: "about" }
            ]}
          />
        </div>
      </div>
      <div id="contact" data-section="contact" className="scroll-mt-24">
        <div className="mx-auto px-4 md:px-6">
          <ContactSplit
            tag="Newsletter"
            title="Stay Updated"
            description="Join our newsletter for the latest updates."
            imageSrc={assetMap.find(a => a.id === "feature1")?.url}
            buttonText="Subscribe"
          />
        </div>
      </div>
      <div id="footer" data-section="footer" className="scroll-mt-24">
        <div className="mx-auto px-4 md:px-6">
          <FooterBase
            columns={[
              { title: "Company", items: [{ label: "About Us", href: "about" }, { label: "Careers", href: "https://example.com/careers" }] },
              { title: "Resources", items: [{ label: "Blog", href: "https://example.com/blog" }, { label: "Support", href: "https://example.com/support" }] }
            ]}
            copyrightText="© 2025 | Your SaaS"
          />
        </div>
      </div>
    </ThemeProvider>
  );
}