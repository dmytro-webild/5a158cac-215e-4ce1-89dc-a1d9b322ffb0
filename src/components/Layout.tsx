import { Outlet } from "react-router-dom";
import NavbarGlidePill from "@/components/navbars/NavbarGlidePill";
import FooterRingHorizon from "@/components/sections/footer/FooterRingHorizon";

export default function Layout() {
  return (
    <div className="relative isolate min-h-svh flex flex-col bg-background text-foreground" data-button="default" data-card="glass" data-pattern="none">
      <header data-webild-section="Header">
        <NavbarGlidePill
          brand="LUXE Fashion"
          navItems={[
            {
              name: "Collection",
              href: "#highlights"
            },
            {
              name: "About",
              href: "#about"
            },
            {
              name: "Ethos",
              href: "#features"
            },
            {
              name: "FAQ",
              href: "#faq"
            }
          ]}
          primaryButton={{
            text: "Concierge",
            href: "#contact"
          }}
          secondaryButton={{
            text: "Reviews",
            href: "#testimonial"
          }}
        />
      </header>
      <main className="flex-grow" data-button="default" data-card="glass" data-pattern="none">
        <Outlet />
      </main>
      <footer data-webild-section="Footer" data-section="footer">
        <FooterRingHorizon
          brand="LUXE Fashion"
          titleMuted="Timeless elegance"
          title="crafted with intent"
          note="Need styling advice or fit guidance? Contact our concierge team at concierge@luxefashion.com or call (. Open Monday through Friday, 9:00 AM to 6:00 PM EST."
          primaryButton={{
            text: "Contact concierge",
            href: "#contact"
          }}
          columns={[
            {
              title: "Collection",
              links: [
                {
                  text: "Highlights",
                  href: "#highlights"
                },
                {
                  text: "Our philosophy",
                  href: "#about"
                },
                {
                  text: "Craftsmanship",
                  href: "#features"
                }
              ]
            },
            {
              title: "Company",
              links: [
                {
                  text: "About us",
                  href: "#about"
                },
                {
                  text: "Client reviews",
                  href: "#testimonial"
                },
                {
                  text: "Careers",
                  href: "#"
                }
              ]
            },
            {
              title: "Support",
              links: [
                {
                  text: "FAQ",
                  href: "#faq"
                },
                {
                  text: "Shipping & returns",
                  href: "#faq"
                },
                {
                  text: "Contact concierge",
                  href: "#contact"
                }
              ]
            }
          ]}
          copyright="© 2026 LUXE Fashion. All rights reserved."
          legal={[
            {
              text: "Privacy Policy",
              href: "#"
            },
            {
              text: "Terms of Service",
              href: "#"
            }
          ]}
        />
      </footer>
    </div>
  );
}
