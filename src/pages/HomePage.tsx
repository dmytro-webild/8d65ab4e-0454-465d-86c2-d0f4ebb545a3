import HeroFluidDashboard from "@/components/sections/hero/HeroFluidDashboard";
import IntegrationsTileGrid from "@/components/sections/features/IntegrationsTileGrid";
import FeaturesFluidUseCases from "@/components/sections/features/FeaturesFluidUseCases";
import PricingFluidPlans from "@/components/sections/pricing/PricingFluidPlans";
import ProcessFluidSteps from "@/components/sections/features/ProcessFluidSteps";
import FaqStickyAccordion from "@/components/sections/faq/FaqStickyAccordion";
import ContactFluidForm from "@/components/sections/contact/ContactFluidForm";

export default function HomePage() {
  return (
    <>
      <div id="hero" data-webild-section="HeroFluidDashboard" data-webild-section-id="HeroFluidDashboard-1" data-section="hero">
        <HeroFluidDashboard
          tag="Premier Oman Digital Studio"
          title="Digital Excellence in Oman"
          mutedTitle="for growing modern brands."
          description="Transforming your business vision into professional, high-impact digital experiences. We craft bespoke websites and smart systems."
          primaryButton={{
            text: "View Solutions",
            href: "#services"
          }}
          secondaryButton={{
            text: "Start Project",
            href: "#contact"
          }}
          variant="overview"
          dashboard={{
            appName: "R Business",
            menuLabel: "Menu",
            navItems: [
              {
                label: "Overview",
                icon: "overview"
              },
              {
                label: "Projects",
                icon: "folder"
              },
              {
                label: "Solutions",
                icon: "globe"
              },
              {
                label: "Analytics",
                icon: "chart"
              },
              {
                label: "Clients",
                icon: "users"
              }
            ],
            activeIndex: 0,
            generalLabel: "Support",
            generalItems: [
              {
                label: "Settings",
                icon: "settings"
              },
              {
                label: "Help Center",
                icon: "help"
              }
            ],
            pageTitle: "Studio Hub",
            greeting: "Welcome to R Business",
            subline: "Active client portals and live web deployment metrics.",
            stats: [
              {
                label: "Live Projects",
                value: "48 Active",
                delta: "+12%",
                points: [
                  4,
                  6,
                  5,
                  8,
                  9,
                  11,
                  14
                ]
              },
              {
                label: "System Uptime",
                value: "99.9%",
                delta: "+0.2%",
                points: [
                  9,
                  9,
                  10,
                  10,
                  10,
                  10
                ]
              }
            ],
            chart: {
              title: "Deployment Rate",
              legend: [
                "Launches",
                "Target"
              ],
              bars: [
                {
                  label: "Q1",
                  value: 14,
                  target: 15
                },
                {
                  label: "Q2",
                  value: 18,
                  target: 20
                },
                {
                  label: "Q3",
                  value: 22,
                  target: 20
                },
                {
                  label: "Q4",
                  value: 25,
                  target: 25
                }
              ]
            },
            table: {
              title: "Recent Work",
              columns: [
                "Client",
                "Status"
              ],
              rows: [
                {
                  title: "Oman Trade Portal",
                  meta: "E-Commerce",
                  value: "Deployed"
                },
                {
                  title: "Muscat Hospitality",
                  meta: "Web App",
                  value: "In Review"
                },
                {
                  title: "Salalah Retail Group",
                  meta: "Smart System",
                  value: "Live"
                }
              ]
            },
            promo: {
              title: "Custom Solutions",
              text: "Request a tailored proposal for your business.",
              progress: 0.95,
              button: {
                text: "Contact Us",
                href: "#contact"
              }
            }
          }}
          introDelay={0.2}
        />
      </div>

      <div id="integrations" data-webild-section="IntegrationsTileGrid" data-webild-section-id="IntegrationsTileGrid-1" data-section="integrations">
        <IntegrationsTileGrid
          label="Interactive Demos"
          title="Custom Digital Experiences"
          mutedTitle="for Oman Industries"
          description="See how we build tailored platforms, interactive showcases, and bespoke business systems for leading sectors across Oman."
          button={{
            text: "Request Custom Demo",
            href: "#contact"
          }}
          items={[
            {
              name: "Luxury Dining",
              category: "F&B Systems",
              icon: "Coffee"
            },
            {
              name: "Fashion Retail",
              category: "E-Commerce",
              icon: "cart"
            },
            {
              name: "Health Studio",
              category: "Appointments",
              icon: "calendar"
            },
            {
              name: "Real Estate",
              category: "Property Hubs",
              icon: "Building"
            },
            {
              name: "Financial Hub",
              category: "Client Portals",
              icon: "bank"
            },
            {
              name: "Hospitality",
              category: "Guest Management",
              icon: "Globe"
            },
            {
              name: "Corporate Systems",
              category: "Enterprise Tools",
              icon: "Briefcase"
            },
            {
              name: "Automotive Hub",
              category: "Showroom Booking",
              icon: "Car"
            },
            {
              name: "Logistics Portal",
              category: "Fleet Tracking",
              icon: "Package"
            },
            {
              name: "Education Hub",
              category: "Learning Portals",
              icon: "Book"
            },
            {
              name: "Energy Dashboards",
              category: "Smart Analytics",
              icon: "Zap"
            },
            {
              name: "Creative Media",
              category: "Digital Content",
              icon: "Camera"
            }
          ]}
        />
      </div>

      <div id="services" data-webild-section="FeaturesFluidUseCases" data-webild-section-id="FeaturesFluidUseCases-1" data-section="services">
        <FeaturesFluidUseCases
          label="Our Expertise"
          variant="metrics"
          title="Comprehensive Solutions"
          mutedTitle="Solutions"
          description="From custom e-commerce to smart booking experiences, we handle the technical heavy lifting for ambitious Omani brands."
          items={[
            {
              title: "E-Commerce",
              heading: "High-converting online store platforms.",
              description: "Custom storefronts with localized payment support, multi-currency display, and smooth checkout flows for Omani brands.",
              points: [
                "Localized payment support",
                "Bilingual Arabic flow",
                "Inventory sync system"
              ],
              panel: {
                variant: "status",
                icon: "shop",
                title: "Store Orders",
                meta: "Live Activity",
                rows: [
                  {
                    name: "Al Muscat Craft",
                    status: "Completed",
                    tone: "done"
                  },
                  {
                    name: "Oman Luxury Shop",
                    status: "Processing",
                    tone: "pending"
                  },
                  {
                    name: "Sohar Artisans",
                    status: "Shipped",
                    tone: "done"
                  }
                ],
                note: "Real-time bilingual ordering active across Muscat and GCC region.",
                action: "View store engine"
              }
            },
            {
              title: "Smart Ordering",
              heading: "Streamlined digital ordering for dining.",
              description: "QR-based dining menus, real-time kitchen alerts, and instant receipt generation for modern cafes and restaurants.",
              points: [
                "Instant QR menus",
                "Direct kitchen alerts",
                "Seamless checkout"
              ],
              panel: {
                variant: "metrics",
                icon: "tasks",
                title: "Order Volume",
                meta: "Today",
                stats: [
                  {
                    label: "Daily orders",
                    value: "1,420",
                    delta: "+14%"
                  },
                  {
                    label: "Prep speed",
                    value: "4.2 min",
                    delta: "-1.1 min"
                  }
                ],
                chart: [
                  45,
                  62,
                  88,
                  95,
                  110,
                  134,
                  150
                ],
                chartType: "bars",
                action: "Explore system"
              }
            },
            {
              title: "Booking Systems",
              heading: "Automated reservations for services.",
              description: "Calendar synchronization, client booking rules, and automated SMS reminders for appointments and reservations.",
              points: [
                "Automated reminders",
                "Bilingual flow",
                "Calendar sync"
              ],
              panel: {
                variant: "timeline",
                icon: "calendar",
                title: "Booking Flow",
                meta: "Schedule Sync",
                steps: [
                  {
                    name: "Slot selected",
                    time: "10:00 AM",
                    done: true
                  },
                  {
                    name: "Details verified",
                    time: "10:01 AM",
                    done: true
                  },
                  {
                    name: "Reminder sent",
                    time: "10:02 AM",
                    done: true
                  },
                  {
                    name: "Session ready",
                    time: "11:00 AM"
                  }
                ],
                action: "Check workflow"
              }
            },
            {
              title: "Web Portals",
              heading: "Tailored digital portals for enterprise.",
              description: "Sleek corporate portals engineered with minimalist aesthetics, fluid glass visual identity, and high security.",
              points: [
                "Fluid visual identity",
                "Ultra-fast rendering",
                "Enterprise security"
              ],
              panel: {
                variant: "metrics",
                icon: "rocket",
                title: "Performance",
                meta: "Audit score",
                stats: [
                  {
                    label: "Speed score",
                    value: "99/100",
                    delta: "+12 pts"
                  },
                  {
                    label: "Uptime",
                    value: "99.9%",
                    delta: "100%"
                  }
                ],
                chart: [
                  92,
                  94,
                  96,
                  98,
                  99,
                  99,
                  100
                ],
                chartType: "line",
                action: "Review metrics"
              }
            }
          ]}
        />
      </div>

      <div id="pricing" data-webild-section="PricingFluidPlans" data-webild-section-id="PricingFluidPlans-1" data-section="pricing">
        <PricingFluidPlans
          label="Solutions"
          title="Service Packages"
          mutedTitle="tailored for growth."
          description="Choose the right scale for your needs."
          items={[
            {
              name: "Essential",
              price: "Custom",
              period: "One-time",
              description: "Perfect for launching a new digital presence.",
              features: [
                "Modern Design",
                "Bilingual Support",
                "Cloud Hosting"
              ],
              button: {
                text: "Contact Us",
                href: "#contact"
              }
            },
            {
              name: "Growth",
              price: "Custom",
              period: "One-time",
              description: "Ideal for established businesses scaling online.",
              features: [
                "Advanced E-commerce",
                "Smart Ordering",
                "Booking Integration",
                "Payment Solutions"
              ],
              button: {
                text: "Contact Us",
                href: "#contact"
              }
            }
          ]}
        />
      </div>

      <div id="process" data-webild-section="ProcessFluidSteps" data-webild-section-id="ProcessFluidSteps-1" data-section="process">
        <ProcessFluidSteps
          tag="The Process"
          title="How We Work"
          mutedTitle="in Oman."
          description="Transparent execution from discovery to deployment for Oman businesses."
          items={[
            {
              title: "Discovery & Strategy",
              description: "We align on your business goals, target audience, and project roadmap before building.",
              ui: {
                kind: "connect",
                variant: "stack",
                title: "Inputs",
                sources: [
                  {
                    label: "Goals",
                    icon: "chart"
                  },
                  {
                    label: "Scope",
                    icon: "file"
                  },
                  {
                    label: "Users",
                    icon: "users"
                  }
                ]
              }
            },
            {
              title: "UX & UI Design",
              description: "Crafting sleek visual prototypes and fluid bilingual interfaces tailored for local brands.",
              ui: {
                kind: "ranked",
                variant: "bars",
                title: "Design Stages",
                badge: "Phase 2",
                rows: [
                  {
                    label: "Wireframes",
                    value: 0.9
                  },
                  {
                    label: "Prototypes",
                    value: 0.75
                  },
                  {
                    label: "Visual Polish",
                    value: 0.6
                  }
                ]
              }
            },
            {
              title: "Frontend Build",
              description: "Engineers construct fast, responsive web interfaces styled with custom typography and fluid layout.",
              ui: {
                kind: "approve",
                variant: "card",
                title: "Build Review",
                badge: "Phase 3",
                tasks: [
                  "Frontend UI",
                  "Bilingual Setup",
                  "Design Polish"
                ],
                primary: "Approve Build",
                secondary: "Review"
              }
            },
            {
              title: "Smart Solutions",
              description: "Structuring digital ordering layouts, interactive demos, and clear client presentation features.",
              ui: {
                kind: "connect",
                variant: "flow",
                sources: [
                  {
                    label: "Catalog",
                    icon: "folder"
                  },
                  {
                    label: "Inquiry",
                    icon: "mail"
                  },
                  {
                    label: "Schedule",
                    icon: "calendar"
                  }
                ]
              }
            },
            {
              title: "Performance Audit",
              description: "Testing speed, device responsiveness, and bilingual display to guarantee smooth operation.",
              ui: {
                kind: "ranked",
                variant: "list",
                title: "Audit Checks",
                badge: "Phase 5",
                rows: [
                  {
                    label: "Speed Test",
                    value: 0.95
                  },
                  {
                    label: "Mobile UX",
                    value: 0.85
                  },
                  {
                    label: "Bilingual QA",
                    value: 0.7
                  }
                ]
              }
            },
            {
              title: "Launch & Support",
              description: "Deploying your site seamlessly with ongoing optimization to support long-term growth in Oman.",
              ui: {
                kind: "approve",
                variant: "checklist",
                title: "Go Live",
                badge: "Phase 6",
                tasks: [
                  "Domain Setup",
                  "Final Check",
                  "Launch Site"
                ],
                primary: "Deploy Site",
                secondary: "Inspect"
              }
            }
          ]}
        />
      </div>

      <div id="faq" data-webild-section="FaqStickyAccordion" data-webild-section-id="FaqStickyAccordion-1" data-section="faq">
        <FaqStickyAccordion
          label="Questions?"
          title="Clear answers before you launch."
          mutedTitle="before you launch."
          description="Common inquiries about our digital studio process, bilingual platforms, and custom website engineering."
          items={[
            {
              question: "Where are you based?",
              answer: "We are based in Oman, serving clients across the region."
            },
            {
              question: "Do you support bilingual sites?",
              answer: "Yes, all our platforms fully support Arabic and English functionality."
            },
            {
              question: "What digital solutions do you build?",
              answer: "We design and develop custom websites, e-commerce solutions, smart ordering experiences, and payment integrations tailored for Omani businesses."
            },
            {
              question: "How long does a digital studio project take?",
              answer: "Most projects are completed within 4 to 8 weeks, depending on the custom design requirements, features, and platform scope."
            },
            {
              question: "Can we integrate regional payment options?",
              answer: "Yes, we implement regional payment gateways to ensure smooth, secure online transactions for your customers in Oman and the GCC."
            },
            {
              question: "How do we start a project with R Business?",
              answer: "Send us an inquiry or call directly to arrange an initial strategy call where we review your project requirements and goals."
            }
          ]}
          contactCard={{
            title: "Need help?",
            description: "Speak directly with our studio expert today.",
            button: {
              text: "Contact Support",
              href: "#contact"
            },
            imageSrc: "https://img.b2bpic.net/free-photo/smiley-woman-office-holding-tablet_23-2148356266.jpg",
            imageAlt: "Smiley woman at office holding tablet"
          }}
        />
      </div>

      <div id="contact" data-webild-section="ContactFluidForm" data-webild-section-id="ContactFluidForm-1" data-section="contact">
        <ContactFluidForm
          tag="Start Today"
          title="Connect with R Business"
          mutedTitle="R Business"
          nameLabel="Full name"
          emailLabel="Work email"
          companyLabel="Company name"
          messageLabel="Project scope"
          submitText="Start Project"
          variant="reply"
          avatars={[
            {
              imageSrc: "https://img.b2bpic.net/free-photo/young-successful-businessman-smiling-posing-with-crossed-arms-office_176420-913.jpg",
              imageAlt: "Young successful businessman smiling, posing with crossed arms, over office",
              initials: "JH"
            },
            {
              imageSrc: "https://img.b2bpic.net/free-photo/portrait-businesswoman-manager-talking-coworker-office-sitting-with-laptop_1258-194648.jpg",
              imageAlt: "Portrait of businesswoman manager talking to a coworker in an office sitting with laptop and",
              initials: "MP"
            },
            {
              imageSrc: "https://img.b2bpic.net/free-photo/businesswoman-working-with-laptop-touchpad_1262-5986.jpg",
              imageAlt: "Businesswoman working with laptop and touchpad",
              initials: "PK"
            }
          ]}
          note="Replies within 2 hours"
          successText="Inquiry sent successfully"
          sendingText="Sending inquiry..."
          errorText="Failed to send, please try again"
          placeholders={{
            name: "Your name",
            company: "Your company name",
            message: "Tell us about your digital goals"
          }}
        />
      </div>
    </>
  );
}
