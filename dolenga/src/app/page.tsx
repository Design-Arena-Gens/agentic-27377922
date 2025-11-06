import Image from "next/image";
import styles from "./page.module.css";

const navigation = [
  { label: "Catalog", href: "#catalog" },
  { label: "About Brand", href: "#about" },
  { label: "For Customers", href: "#customers" },
  { label: "Contacts", href: "#contacts" },
];

const featuredCapsules = [
  {
    title: "Monochrome Capsule",
    description: "Layered essentials in graphite, ash, and pearl.",
    image:
      "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?auto=format&fit=crop&w=1200&q=80",
  },
  {
    title: "City Comfort",
    description: "Tailored sweats engineered for quiet movement.",
    image:
      "https://images.unsplash.com/photo-1521572267360-ee0c2909d518?auto=format&fit=crop&w=1200&q=80",
  },
  {
    title: "Elevation Series",
    description: "Structured outerwear for refined street silhouettes.",
    image:
      "https://images.unsplash.com/photo-1487412720507-e7ab37603c6f?auto=format&fit=crop&w=1200&q=80",
  },
];

const editorialHighlights = [
  {
    title: "Form Meets Function",
    text: "Engineered fabrics that hold structure while moving with you.",
  },
  {
    title: "Timeless Palette",
    text: "Neutral tones designed to pair effortlessly across seasons.",
  },
  {
    title: "Urban Confidence",
    text: "Pieces built for the city - minimal lines, maximum impact.",
  },
];

const customerServices = [
  {
    title: "Tailored Fit Guidance",
    text: "Book a virtual session with our stylists for size and layering recommendations.",
  },
  {
    title: "Complimentary Alterations",
    text: "Fine-tune your pieces with our alterations studio within 30 days of purchase.",
  },
  {
    title: "Worldwide Priority Shipping",
    text: "Express delivery with carbon-neutral carriers. Free on orders above $250.",
  },
];

const contactDetails = [
  { label: "Studio", value: "14 Mercer St, London" },
  { label: "Client Services", value: "+44 20 1234 5678" },
  { label: "Email", value: "care@dolenga.com" },
  { label: "Hours", value: "Mon-Sat - 09:00 - 19:00 GMT" },
];

export default function Home() {
  return (
    <div className={styles.page}>
      <header className={styles.header}>
        <div className={styles.navContainer}>
          <div className={styles.logo}>DOLENGA</div>
          <nav className={styles.nav}>
            {navigation.map((item) => (
              <a key={item.label} href={item.href} className={styles.navLink}>
                {item.label}
              </a>
            ))}
          </nav>
          <div className={styles.actions}>
            <button type="button" className={styles.iconButton} aria-label="Search">
              <svg
                aria-hidden="true"
                viewBox="0 0 24 24"
                className={styles.icon}
                role="img"
              >
                <circle cx="11" cy="11" r="6" />
                <line x1="16" y1="16" x2="21" y2="21" />
              </svg>
            </button>
            <button type="button" className={styles.iconButton} aria-label="Shopping bag">
              <svg
                aria-hidden="true"
                viewBox="0 0 24 24"
                className={styles.icon}
                role="img"
              >
                <path d="M6 9h12l-1 12H7L6 9Z" />
                <path d="M9 9V7a3 3 0 0 1 6 0v2" />
              </svg>
            </button>
          </div>
        </div>
      </header>

      <main className={styles.mainContent}>
        <section id="hero" className={styles.hero}>
          <div className={styles.heroInner}>
            <div className={styles.heroCopy}>
              <span className={styles.heroTagline}>New Capsule - FW24</span>
              <h1 className={styles.heroTitle}>DOLENGA WEAR</h1>
              <p className={styles.heroSubtitle}>
                A brand of serene confidence, blending precision tailoring with modern street
                utility.
              </p>
              <div className={styles.heroActions}>
                <a href="#catalog" className={styles.primaryButton}>
                  Explore Catalog
                </a>
                <a href="#contacts" className={styles.secondaryButton}>
                  Book Styling
                </a>
              </div>
            </div>
            <div className={styles.heroImageWrapper}>
              <Image
                src="https://images.unsplash.com/photo-1524504388940-b1c1722653e1?auto=format&fit=crop&w=1200&q=80"
                alt="Model wearing a gray hoodie and sweatpants from Dolenga Wear"
                fill
                sizes="(min-width: 1024px) 480px, 70vw"
                priority
                className={styles.heroImage}
              />
            </div>
          </div>
        </section>

        <section id="catalog" className={styles.catalog}>
          <div className={styles.sectionHeader}>
            <p className={styles.sectionEyebrow}>Essential Capsules</p>
            <h2 className={styles.sectionTitle}>Refined streetwear built to endure</h2>
            <p className={styles.sectionDescription}>
              Designed in monochrome palettes with breathable, structured fabrics for effortless
              layering.
            </p>
          </div>
          <div className={styles.capsuleGrid}>
            {featuredCapsules.map((capsule) => (
              <article key={capsule.title} className={styles.capsuleCard}>
                <div className={styles.capsuleImage}>
                  <Image
                    src={capsule.image}
                    alt={capsule.title}
                    fill
                    sizes="(min-width: 1024px) 360px, 90vw"
                    className={styles.capsulePhoto}
                  />
                  <div className={styles.capsuleOverlay} />
                  <span className={styles.capsuleLabel}>Limited Release</span>
                </div>
                <div className={styles.capsuleBody}>
                  <h3>{capsule.title}</h3>
                  <p>{capsule.description}</p>
                  <button type="button" className={styles.linkButton}>
                    View capsule
                  </button>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className={styles.editorial}>
          <div className={styles.editorialLayout}>
            <div className={styles.editorialIntro}>
              <p className={styles.sectionEyebrow}>About the Brand</p>
              <h2 id="about">Functional minimalism for the modern city.</h2>
              <p>
                Born in the intersections of tailoring, active wear, and architecture, Dolenga Wear
                elevates daily essentials into iconic statements. Every garment is constructed to
                move seamlessly between studio, street, and skyline.
              </p>
            </div>
            <div className={styles.editorialHighlights}>
              {editorialHighlights.map((highlight) => (
                <div key={highlight.title} className={styles.editorialItem}>
                  <h3>{highlight.title}</h3>
                  <p>{highlight.text}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section id="customers" className={styles.services}>
          <div className={styles.sectionHeader}>
            <p className={styles.sectionEyebrow}>For Customers</p>
            <h2 className={styles.sectionTitle}>Considered support at every step</h2>
            <p className={styles.sectionDescription}>
              From first appointment to final fitting, our concierge service keeps your wardrobe in
              rhythm with the city.
            </p>
          </div>
          <div className={styles.serviceGrid}>
            {customerServices.map((service) => (
              <article key={service.title} className={styles.serviceCard}>
                <h3>{service.title}</h3>
                <p>{service.text}</p>
                <button type="button" className={styles.linkButton}>
                  Learn more
                </button>
              </article>
            ))}
          </div>
        </section>

        <section className={styles.lookbook}>
          <div className={styles.lookbookContent}>
            <div>
              <p className={styles.sectionEyebrow}>Lookbook</p>
              <h2>FW24 Urban Study</h2>
              <p>
                Explore the latest lookbook with tonal layering, elongated proportions, and refined
                technical footwear. Captured across London's industrial skyline.
              </p>
              <div className={styles.heroActions}>
                <a href="#catalog" className={styles.primaryButton}>
                  View Lookbook
                </a>
                <a href="#contacts" className={styles.secondaryButton}>
                  Visit Studio
                </a>
              </div>
            </div>
            <div className={styles.lookbookGallery}>
              <div className={styles.lookbookImageWrapper}>
                <Image
                  src="https://images.unsplash.com/photo-1539533113208-f6df8cc8b543?auto=format&fit=crop&w=900&q=80"
                  alt="Model in layered monochrome outfit"
                  fill
                  sizes="(min-width: 1024px) 260px, 45vw"
                  className={styles.lookbookImage}
                />
              </div>
              <div className={styles.lookbookImageWrapper}>
                <Image
                  src="https://images.unsplash.com/photo-1524504388940-b1c1722653e1?auto=format&fit=crop&w=900&q=80"
                  alt="Streetwear editorial portrait"
                  fill
                  sizes="(min-width: 1024px) 260px, 45vw"
                  className={styles.lookbookImage}
                />
              </div>
            </div>
          </div>
        </section>

        <section id="contacts" className={styles.contact}>
          <div className={styles.contactCard}>
            <div className={styles.contactInfo}>
              <p className={styles.sectionEyebrow}>Connect</p>
              <h2>Contact the studio</h2>
              <p>
                Schedule a private styling appointment or inquire about bespoke collaborations with
                our creative team.
              </p>
              <dl className={styles.contactList}>
                {contactDetails.map((detail) => (
                  <div key={detail.label} className={styles.contactRow}>
                    <dt>{detail.label}</dt>
                    <dd>{detail.value}</dd>
                  </div>
                ))}
              </dl>
            </div>
            <form className={styles.contactForm}>
              <div className={styles.formRow}>
                <label htmlFor="name">Name</label>
                <input id="name" name="name" placeholder="Alex Morgan" />
              </div>
              <div className={styles.formRow}>
                <label htmlFor="email">Email</label>
                <input id="email" name="email" type="email" placeholder="you@dolenga.com" />
              </div>
              <div className={styles.formRow}>
                <label htmlFor="message">Message</label>
                <textarea
                  id="message"
                  name="message"
                  placeholder="Tell us about the project or pieces you're looking for."
                  rows={4}
                />
              </div>
              <button type="submit" className={styles.primaryButton}>
                Submit Inquiry
              </button>
            </form>
          </div>
        </section>
      </main>

      <footer className={styles.footer}>
        <p>(c) {new Date().getFullYear()} Dolenga Wear - All rights reserved.</p>
        <div className={styles.footerLinks}>
          <a href="#hero">Instagram</a>
          <a href="#hero">Pinterest</a>
          <a href="#hero">Press Kit</a>
        </div>
      </footer>
    </div>
  );
}
