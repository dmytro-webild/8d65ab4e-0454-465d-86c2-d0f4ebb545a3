import { Outlet } from "react-router-dom";
import NavbarLoginTab from "@/components/navbars/NavbarLoginTab";
import FooterSubscribeWordmark from "@/components/sections/footer/FooterSubscribeWordmark";

export default function Layout() {
  return (
    <div className="relative isolate min-h-svh flex flex-col bg-background text-foreground" data-button="default" data-card="filled" data-pattern="none">
      <header data-webild-section="Header">
        <NavbarLoginTab
          brand="R Business"
          navItems={[
            {
              name: "Solutions",
              href: "#services"
            },
            {
              name: "Industries",
              href: "#integrations"
            },
            {
              name: "Process",
              href: "#process"
            },
            {
              name: "Packages",
              href: "#pricing"
            },
            {
              name: "FAQ",
              href: "#faq"
            }
          ]}
          primaryButton={{
            text: "Start Project",
            href: "#contact"
          }}
          secondaryButton={{
            text: "Inquire Now",
            href: "#contact"
          }}
        />
      </header>
      <main className="flex-grow" data-button="default" data-card="filled" data-pattern="none">
        <Outlet />
      </main>
      <footer data-webild-section="Footer" id="footer" data-section="footer">
        <FooterSubscribeWordmark
          brand="R Business"
          description="Premier Oman-based digital studio crafting custom web platforms, e-commerce solutions, and smart business systems."
          subscribe={{
            placeholder: "Enter your email address",
            button: "Subscribe"
          }}
          columns={[
            {
              title: "Solutions",
              links: [
                {
                  text: "Overview",
                  href: "#hero"
                },
                {
                  text: "Industry Demos",
                  href: "#integrations"
                },
                {
                  text: "Services",
                  href: "#services"
                },
                {
                  text: "Packages",
                  href: "#pricing"
                }
              ]
            },
            {
              title: "Studio",
              links: [
                {
                  text: "Our Process",
                  href: "#process"
                },
                {
                  text: "Client FAQ",
                  href: "#faq"
                },
                {
                  text: "Get in Touch",
                  href: "#contact"
                }
              ]
            },
            {
              title: "Capabilities",
              links: [
                {
                  text: "Custom Web Design",
                  href: "#services"
                },
                {
                  text: "E-Commerce Platforms",
                  href: "#services"
                },
                {
                  text: "Smart Ordering Systems",
                  href: "#services"
                },
                {
                  text: "Digital Strategy",
                  href: "#services"
                }
              ]
            },
            {
              title: "Contact",
              links: [
                {
                  text: "Email us",
                  href: "#contact"
                },
                {
                  text: "Muscat, Oman",
                  href: "#contact"
                },
                {
                  text: "Start a Project",
                  href: "#contact"
                }
              ]
            }
          ]}
          socials={[
            {
              text: "Instagram",
              href: "#"
            },
            {
              text: "LinkedIn",
              href: "#"
            },
            {
              text: "X / Twitter",
              href: "#"
            }
          ]}
          copyright="© 2026 R Business. All rights reserved."
          successText="Thank you for subscribing."
          sendingText="Sending..."
          errorText="Could not subscribe, please try again."
        />
      </footer>
    </div>
  );
}
