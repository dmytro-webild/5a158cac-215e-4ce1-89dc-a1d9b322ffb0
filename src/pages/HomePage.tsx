import HeroFloatingCard from "@/components/sections/hero/HeroFloatingCard";
import AboutRingStatement from "@/components/sections/about/AboutRingStatement";
import ProductCardTiers from "@/components/sections/product/ProductCardTiers";
import FeaturesGlassSheen from "@/components/sections/features/FeaturesGlassSheen";
import TestimonialRingQuotes from "@/components/sections/testimonial/TestimonialRingQuotes";
import FaqRippleAccordion from "@/components/sections/faq/FaqRippleAccordion";
import ContactRingForm from "@/components/sections/contact/ContactRingForm";
import LoaderRingCounter from "@/components/loaders/LoaderRingCounter";

export default function HomePage() {
  return (
    <>
      <LoaderRingCounter
        brand="LUXE Fashion"
      />

      <div id="home" data-webild-section="HeroFloatingCard" data-webild-section-id="HeroFloatingCard-1" data-section="home">
        <HeroFloatingCard
          shape="ribbon"
          title="Ethically crafted, timeless apparel"
          description="Bold, modern clothing built to last."
          primaryButton={{
            text: "Shop collection",
            href: "#highlights"
          }}
          secondaryButton={{
            text: "Read our story",
            href: "#about"
          }}
        />
      </div>

      <div id="about" data-webild-section="AboutRingStatement" data-webild-section-id="AboutRingStatement-1" data-section="about">
        <AboutRingStatement
          tag="Our philosophy"
          title="Crafted with intent, built to endure. We construct apparel that outlasts fast fashion, combining traditional tailoring with contemporary silhouettes for quiet confidence."
          items={[
            {
              title: "Ethical Sourcing",
              description: "We partner with certified mills using organic cotton and traceable silk.",
              imageSrc: "https://img.b2bpic.net/free-photo/full-shot-man-sewing-workshop_23-2149007404.jpg",
              imageAlt: "Full shot man sewing in workshop"
            },
            {
              title: "Fine Craftsmanship",
              description: "Hand-finished seams and structured silhouettes designed to maintain shape for years.",
              imageSrc: "https://img.b2bpic.net/free-photo/fashion-details-woman-posing-street-near-luxury-marina-with-yachts-wearing-sexy-skirt-beige-coat-holding-luxury-leather-bag-sunglasses-spring-autumn-mid-season-time_291049-316.jpg",
              imageAlt: "Fashion details of woman posing on the street near luxury marina with yachts, , wearing sexy skirt, beige coat, holding luxury leather bag and sunglasses, spring autumn mid season time."
            },
            {
              title: "Lasting Design",
              description: "Seasonless collections engineered to outlast quick trends and complement modern wardrobes.",
              imageSrc: "https://img.b2bpic.net/free-photo/woman-outfit-holding-shopping-bags_23-2148316202.jpg",
              imageAlt: "Woman in outfit holding shopping bags"
            }
          ]}
        />
      </div>

      <div id="highlights" data-webild-section="ProductCardTiers" data-webild-section-id="ProductCardTiers-1" data-section="highlights">
        <ProductCardTiers
          tag="Signature pieces"
          title="Curated essentials"
          titleDim="for your wardrobe"
          items={[
            {
              label: "Evening Wear",
              title: "Silk Evening Gown",
              description: "Flowing silhouette designed for evening elegance.",
              imageSrc: "https://img.b2bpic.net/free-photo/young-woman-getting-ready-wedding_23-2149329164.jpg",
              imageAlt: "Young woman getting ready for wedding"
            },
            {
              label: "Accessories",
              title: "Leather Satchel",
              description: "Hand-stitched premium leather shoulder bag.",
              imageSrc: "https://img.b2bpic.net/free-photo/smiling-sexy-brunette-wearing-stylish-black-dress-sunglasses-holds-black-handbag-posing-near-terrace-cafe-city_613910-18751.jpg",
              imageAlt: "Smiling sexy brunette wearing stylish black dress in sunglasses, holds a black handbag, posing near a terrace cafe in the city."
            },
            {
              label: "Fine Jewelry",
              title: "Minimalist Jewelry",
              description: "Subtle luxury crafted for daily refinement.",
              imageSrc: "https://img.b2bpic.net/free-photo/closeup-shot-female-wearing-fashionable-bracelet-with-charm-pendants_181624-21048.jpg",
              imageAlt: "Closeup shot of a female wearing a fashionable bracelet with charm pendants"
            },
            {
              label: "Outerwear",
              title: "Tailored Blazer",
              description: "Structured sharp cut crafted with wool blend.",
              imageSrc: "https://img.b2bpic.net/free-photo/stylish-man-holding-clothes-looking-away_23-2148401431.jpg",
              imageAlt: "Stylish man holding clothes and looking away"
            },
            {
              label: "Footwear",
              title: "Stiletto Boot",
              description: "Bold leather design with balanced high heel.",
              imageSrc: "https://img.b2bpic.net/free-photo/young-elegant-woman-black-dress-posing-chair-white-studio_613910-8528.jpg",
              imageAlt: "Young elegant woman in a black dress posing on a chair in a white studio."
            }
          ]}
        />
      </div>

      <div id="features" data-webild-section="FeaturesGlassSheen" data-webild-section-id="FeaturesGlassSheen-1" data-section="features">
        <FeaturesGlassSheen
          tag="Why Us"
          title="Durable clothing"
          titleDim="over quick disposal"
          description="We prioritize material integrity and fair labor practices over high-volume mass production."
          items={[
            {
              title: "Ready in minutes",
              description: "Sign up and start straight away, with no setup call and no paperwork.",
              imageSrc: "https://images.pexels.com/photos/1552106/pexels-photo-1552106.jpeg?auto=compress&w=800",
              imageAlt: "Man squatting a loaded barbell in a dark gym"
            },
            {
              title: "Works everywhere",
              description: "On your phone, your laptop and the web, always in sync.",
              imageSrc: "https://images.pexels.com/photos/1108117/pexels-photo-1108117.jpeg?auto=compress&w=800",
              imageAlt: "Burger on a counter at night"
            },
            {
              title: "Private by default",
              description: "Your data stays yours, encrypted and never sold.",
              imageSrc: "https://images.pexels.com/photos/2050718/pexels-photo-2050718.jpeg?auto=compress&w=800",
              imageAlt: "Survey drone on a dark background"
            },
            {
              title: "Share with others",
              description: "Invite a partner, a team or a group and work from one place.",
              imageSrc: "https://images.pexels.com/photos/4349775/pexels-photo-4349775.jpeg?auto=compress&w=800",
              imageAlt: "Barista steaming milk at the bar"
            },
            {
              title: "Clear insights",
              description: "See what matters at a glance, with a weekly summary in plain words.",
              imageSrc: "https://images.pexels.com/photos/371917/pexels-photo-371917.jpeg?auto=compress&w=800",
              imageAlt: "Solar panels at sunset by the water"
            },
            {
              title: "Help that answers",
              description: "Real people reply within minutes, day and night.",
              imageSrc: "https://images.pexels.com/photos/1080696/pexels-photo-1080696.jpeg?auto=compress&w=800",
              imageAlt: "Dining room with full-height windows"
            }
          ]}
        />
      </div>

      <div id="testimonial" data-webild-section="TestimonialRingQuotes" data-webild-section-id="TestimonialRingQuotes-1" data-section="testimonial">
        <TestimonialRingQuotes
          tag="Client reviews"
          title="Trusted by stylists"
          titleDim="and collectors"
          items={[
            {
              quote: "The weight of the silk and the tailoring on the blazer are exceptional. These pieces sit at the center of my wardrobe.",
              name: "Kevin Coleman",
              role: "Fashion consultant",
              imageSrc: "https://img.b2bpic.net/free-photo/portrait-handsome-fashion-businessman-model-dressed-elegant-checkered-suit_158538-14130.jpg",
              imageAlt: "Portrait of handsome fashion businessman model dressed in elegant checkered suit"
            },
            {
              quote: "LUXE strikes the right balance between modern structural cuts and total wearing comfort.",
              name: "Priya Graham",
              role: "Creative director",
              imageSrc: "https://img.b2bpic.net/free-photo/portrait-beautiful-blond-girl-knitted-sweater-confidently-looking-away-escalator-modern-shopping-mall_574295-2257.jpg",
              imageAlt: "Portrait of beautiful blond girl in knitted sweater confidently looking away on escalator in modern shopping mall"
            },
            {
              quote: "Our clients immediately notice the ethical sourcing and heavy textile quality. Nothing feels cheap or rushed.",
              name: "Molly Shaw",
              role: "Boutique owner",
              imageSrc: "https://img.b2bpic.net/free-photo/woman-portrait-with-bright-blue-lips_23-2151096477.jpg",
              imageAlt: "Woman portrait with bright blue lips"
            },
            {
              quote: "Each piece works seamlessly across day and evening wear without losing its shape.",
              name: "Ryan Hayes",
              role: "Wardrobe stylist",
              imageSrc: "https://img.b2bpic.net/free-photo/young-man-wearing-dark-shirt-jeans-carried-several-bags-go-shopping-with-credit-card_1150-27747.jpg",
              imageAlt: "A young man wearing a dark shirt and jeans, carried several bags to go shopping with a credit card"
            },
            {
              quote: "The fit of the velvet midi dress is exact. It is rare to find off-the-rack garments constructed this well.",
              name: "Hannah Webb",
              role: "Fashion model",
              imageSrc: "https://img.b2bpic.net/free-photo/stylish-woman-summer-outfit-isolated-posing-fashion-trend-isolated_285396-472.jpg",
              imageAlt: "Stylish woman in summer outfit isolated posing in fashion trend isolated"
            }
          ]}
        />
      </div>

      <div id="faq" data-webild-section="FaqRippleAccordion" data-webild-section-id="FaqRippleAccordion-1" data-section="faq">
        <FaqRippleAccordion
          tag="Support"
          title="Clear answers"
          titleDim="before you order"
          description="Details on fit, international shipping speeds, garment sizing, and hassle-free returns."
          primaryButton={{
            text: "Contact concierge",
            href: "#contact"
          }}
          items={[
            {
              title: "What is your return policy?",
              description: "We offer a 30-day return window for all unworn garments with original tags attached."
            },
            {
              title: "Do you ship internationally?",
              description: "Yes, we ship worldwide using express courier partners with door-to-door tracking."
            },
            {
              title: "How do I determine my size?",
              description: "Each garment page displays specific garment measurements alongside international conversion charts."
            },
            {
              title: "How are LUXE garments produced?",
              description: "All apparel is ethically crafted in audited atelier studios using responsibly sourced organic and recycled textiles."
            },
            {
              title: "How do I care for tailored pieces?",
              description: "We recommend professional dry cleaning for our tailored blazers and delicate silk items to preserve fit and drape."
            }
          ]}
        />
      </div>

      <div id="contact" data-webild-section="ContactRingForm" data-webild-section-id="ContactRingForm-1" data-section="contact">
        <ContactRingForm
          title="Connect With Concierge"
          titleDim="Mon–Fri 9am–6pm EST"
          fields={[
            {
              name: "name",
              label: "Full Name",
              type: "text",
              placeholder: "Your full name"
            },
            {
              name: "email",
              label: "Email Address",
              type: "email",
              placeholder: "concierge@luxefashion.com"
            },
            {
              name: "message",
              label: "Styling Request",
              type: "textarea",
              placeholder: "Tell us about your inquiry"
            }
          ]}
          buttonText="Contact Concierge"
          imageSrc="https://img.b2bpic.net/free-photo/young-handsome-man-choosing-clothes-shop_1303-19716.jpg"
          imageAlt="Young handsome man choosing clothes at shop"
          successText="Sent. Our team will reach out within one business day."
          sendingText="Sending message..."
          errorText="Unable to send. Please try again or email concierge directly."
        />
      </div>
    </>
  );
}
