import Image from "next/image";
import Link from "next/link";
import type { Locale } from "@/data/site-content";
import { siteContent } from "@/data/site-content";
import { AdditionalServices } from "@/components/additional-services";
import { AmbientMotion } from "@/components/ambient-motion";
import { ContactButton, ContactModalProvider } from "@/components/contact-modal";
import { ResultsGallery } from "@/components/gallery";
import { Header } from "@/components/header";
import { HeroStage } from "@/components/hero-stage";
import {
  ArrowRightIcon,
  CheckIcon,
  FacebookIcon,
  InstagramIcon,
  PhoneIcon,
  SparklesIcon,
  TelegramIcon,
  TiktokIcon,
  YoutubeIcon,
} from "@/components/icons";
import { SectionHeading } from "@/components/section-heading";
import { TrackedLink } from "@/components/tracked-link";
import { VideoShowcase } from "@/components/video-showcase";
import { siteConfig } from "@/lib/site";
import styles from "@/components/landing.module.css";

const atmosphereVariants = {
  about: styles.atmosphereAbout,
  services: styles.atmosphereServices,
  process: styles.atmosphereProcess,
  pricing: styles.atmospherePricing,
  why: styles.atmosphereWhy,
  final: styles.atmosphereFinal,
} as const;

function SectionAtmosphere({ variant }: { variant: keyof typeof atmosphereVariants }) {
  return (
    <AmbientMotion className={`${styles.sectionAtmosphere} ${atmosphereVariants[variant]}`} aria-hidden="true">
      <span className={styles.atmosphereOrb} />
      <span className={styles.atmosphereRing} />
      <span className={styles.atmosphereCube}>
        <i /><i /><i /><i /><i /><i />
      </span>
      <span className={styles.atmosphereParticles}><i /><i /><i /><i /></span>
    </AmbientMotion>
  );
}

export function LandingPage({ locale }: { locale: Locale }) {
  const content = siteContent[locale];
  const year = new Date().getFullYear();
  const structuredData = {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    name: siteConfig.name,
    logo: `${siteConfig.url}${siteConfig.logo}`,
    image: `${siteConfig.url}/images/hero.jpg`,
    url: locale === "uk" ? siteConfig.url : `${siteConfig.url}/en`,
    telephone: siteConfig.phones[0].display,
    email: siteConfig.email,
    areaServed: ["Kyiv", "Kyiv Oblast"],
    sameAs: Object.values(siteConfig.socials),
    priceRange: "₴₴",
  };

  return (
    <ContactModalProvider labels={content.common}>
      <Header content={content} locale={locale} />
      <main>
        <HeroStage scrollLabel={content.navigation.about}>
          <div className={`${styles.container} ${styles.heroInner}`}>
            <div className={styles.heroCopy}>
              <p className={styles.eyebrow}><SparklesIcon /><span>{content.hero.eyebrow}</span></p>
              <h1>SWEEPER <span>{content.hero.brandLine}</span></h1>
              <p className={styles.heroTagline}>{content.hero.tagline}</p>
              <p className={styles.heroDescription}>{content.hero.description}</p>
              <div className={styles.heroButtons}>
                <ContactButton className={styles.primaryButton}>
                  {content.hero.primaryCta}<ArrowRightIcon />
                </ContactButton>
                <a className={styles.secondaryButton} href="#services">{content.hero.secondaryCta}</a>
              </div>
              <ul className={styles.heroProof}>
                {content.hero.proof.map((item) => <li key={item}><CheckIcon />{item}</li>)}
              </ul>
            </div>
          </div>
        </HeroStage>

        <AmbientMotion className={styles.serviceTicker} aria-hidden="true">
          <div className={styles.serviceTickerTrack}>
            {[0, 1].flatMap((loop) => content.services.cards.map((service) => (
              <span key={`${loop}-${service.title}`}><SparklesIcon />{service.title}</span>
            )))}
          </div>
        </AmbientMotion>

        <section className={styles.aboutSection} id="about">
          <SectionAtmosphere variant="about" />
          <div className={styles.container}>
            <SectionHeading kicker={content.about.kicker} title={content.about.title} description={content.about.intro} />
            <div className={styles.aboutGrid}>
              {content.about.cards.map((card, index) => (
                <article key={card.title} className={`${styles.aboutCard} ${index === 0 ? styles.aboutCardLead : ""}`}>
                  <div className={styles.cardIcon}><Image src="/brand/vacuum.svg" alt="" width={66} height={52} /></div>
                  <span className={styles.cardNumber}>{String(index + 1).padStart(2, "0")}</span>
                  <h3>{card.title}</h3>
                  <p>{card.description}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className={styles.servicesSection} id="services">
          <SectionAtmosphere variant="services" />
          <div className={styles.container}>
            <SectionHeading kicker={content.services.kicker} title={content.services.title} description={content.services.intro} align="center" />
            <div className={styles.servicesGrid}>
              {content.services.cards.map((service, index) => (
                <article key={service.title} className={`${styles.serviceCard} ${service.featured ? styles.serviceCardFeatured : ""}`}>
                  <div className={styles.serviceTopline}>
                    <div className={styles.serviceIcon}><Image src="/brand/vacuum.svg" alt="" width={62} height={48} /></div>
                    <span>{String(index + 1).padStart(2, "0")}</span>
                  </div>
                  <h3>{service.title}</h3>
                  <ul>
                    {service.items.map((item) => <li key={item}><CheckIcon />{item}</li>)}
                  </ul>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className={styles.processSection}>
          <div className={styles.processGlow} />
          <SectionAtmosphere variant="process" />
          <div className={styles.container}>
            <SectionHeading
              kicker={content.process.kicker}
              title={content.process.title}
              description={content.process.description}
              align="center"
            />
            <div className={styles.processGrid}>
              {content.process.steps.map((step, index) => (
                <article key={step.title} className={styles.processCard}>
                  <div className={styles.processNumber}>{String(index + 1).padStart(2, "0")}</div>
                  <div className={styles.processIcon}><SparklesIcon /></div>
                  <h3>{step.title}</h3>
                  <p>{step.description}</p>
                  {index < content.process.steps.length - 1 && <ArrowRightIcon className={styles.processArrow} />}
                </article>
              ))}
            </div>
            <div className={styles.processAction}>
              <ContactButton className={styles.primaryButton}>{content.hero.primaryCta}<ArrowRightIcon /></ContactButton>
            </div>
          </div>
        </section>

        <section className={styles.pricingSection} id="prices">
          <SectionAtmosphere variant="pricing" />
          <div className={`${styles.container} ${styles.pricingLayout}`}>
            <div className={styles.pricingIntro}>
              <SectionHeading kicker={content.pricing.kicker} title={content.pricing.title} />
              <p>{content.pricing.note}</p>
              <ContactButton className={styles.primaryButton}>{content.common.contact}<ArrowRightIcon /></ContactButton>
            </div>
            <div className={styles.pricePanel}>
              {content.pricing.items.map((item, index) => (
                <div className={styles.priceRow} key={item.name}>
                  <span>{String(index + 1).padStart(2, "0")}</span>
                  <strong>{item.name}</strong>
                  <b>{item.value}</b>
                </div>
              ))}
            </div>
          </div>
          <div className={`${styles.container} ${styles.extrasBlock}`}>
            <h3>{content.pricing.extrasTitle}</h3>
            <AdditionalServices
              items={content.pricing.extras}
              hint={content.pricing.extrasHint}
              openLabel={content.pricing.extrasOpenLabel}
              closeLabel={content.common.close}
            />
          </div>
        </section>

        <section className={styles.whySection}>
          <SectionAtmosphere variant="why" />
          <div className={styles.container}>
            <SectionHeading kicker={content.why.kicker} title={content.why.title} description={content.why.subtitle} align="center" />
            <div className={styles.benefitsGrid}>
              {content.why.benefits.map((benefit, index) => (
                <article key={benefit.title}>
                  <span>{String(index + 1).padStart(2, "0")}</span>
                  <CheckIcon />
                  <h3>{benefit.title}</h3>
                  <p>{benefit.description}</p>
                </article>
              ))}
            </div>
            <p className={styles.whyClosing}>{content.why.closing}</p>
          </div>
        </section>

        <section className={styles.resultsSection} id="results">
          <div className={styles.container}>
            <SectionHeading kicker={content.gallery.kicker} title={content.gallery.title} description={content.gallery.description} />
            <ResultsGallery content={content} />
          </div>
        </section>

        <VideoShowcase content={content} />

        <section className={styles.finalCta}>
          <div className={styles.finalGlow} />
          <SectionAtmosphere variant="final" />
          <div className={`${styles.container} ${styles.finalCtaInner}`}>
            <div className={styles.finalCtaCopy}>
              <p className={styles.eyebrow}><SparklesIcon /><span>{content.finalCta.kicker}</span></p>
              <h2>{content.finalCta.title}</h2>
              <p>{content.finalCta.description}</p>
              <ContactButton className={styles.finalCtaButton}>{content.finalCta.button}<ArrowRightIcon /></ContactButton>
            </div>

            <a
              className={styles.instagramFrame}
              href={siteConfig.socials.instagram}
              target="_blank"
              rel="noreferrer"
              aria-label={content.finalCta.instagramAction}
            >
              <div className={styles.instagramFrameHeader}>
                <span className={styles.instagramAvatar}>
                  <Image src={siteConfig.logo} alt="" width={42} height={42} />
                </span>
                <span>
                  <strong>@sweeperclean</strong>
                  <small>{content.finalCta.instagramKicker}</small>
                </span>
                <InstagramIcon />
              </div>

              <div className={styles.instagramPreviewGrid}>
                <span className={styles.instagramPreviewLead}>
                  <Image src="/images/work/work-2.jpg" alt="" fill sizes="(max-width: 820px) 72vw, 300px" />
                </span>
                <span>
                  <Image src="/images/work/work-3.jpg" alt="" fill sizes="(max-width: 820px) 28vw, 150px" />
                </span>
                <span>
                  <Image src="/images/work/work-5.jpg" alt="" fill sizes="(max-width: 820px) 28vw, 150px" />
                </span>
                <span className={styles.instagramPreviewCaption}>{content.finalCta.instagramTitle}</span>
              </div>

              <div className={styles.instagramFrameFooter}>
                <strong>{content.finalCta.instagramAction}</strong>
                <span><ArrowRightIcon /></span>
              </div>
            </a>
          </div>
        </section>
      </main>

      <footer className={styles.footer} id="footer">
        <div className={`${styles.container} ${styles.footerGrid}`}>
          <div className={styles.footerBrand}>
            <Link href={locale === "uk" ? "/" : "/en"} className={styles.logoLink}>
              <Image src={siteConfig.logo} alt="" width={52} height={52} />
              <span className={styles.logoType}><strong>SWEEPER</strong><small>Detail clean</small></span>
            </Link>
            <p>{content.footer.message}</p>
            <strong>{content.footer.slogan}</strong>
            <div className={styles.footerSocials}>
              <a href={siteConfig.socials.instagram} target="_blank" rel="noreferrer" aria-label="Instagram"><InstagramIcon /></a>
              <a href={siteConfig.socials.facebook} target="_blank" rel="noreferrer" aria-label="Facebook"><FacebookIcon /></a>
              <a href={siteConfig.socials.youtube} target="_blank" rel="noreferrer" aria-label="YouTube"><YoutubeIcon /></a>
              <a href={siteConfig.socials.tiktok} target="_blank" rel="noreferrer" aria-label="TikTok"><TiktokIcon /></a>
            </div>
          </div>
          <div className={styles.footerColumn}>
            <h3>{content.footer.navigation}</h3>
            <a href="#about">{content.navigation.about}</a>
            <a href="#services">{content.navigation.services}</a>
            <a href="#prices">{content.navigation.prices}</a>
            <a href="#results">{content.navigation.results}</a>
          </div>
          <div className={styles.footerColumn}>
            <h3>{content.footer.contacts}</h3>
            {siteConfig.phones.map((phone) => <TrackedLink method="phone" key={phone.href} href={phone.href}><PhoneIcon />{phone.display}</TrackedLink>)}
            <TrackedLink method="telegram" href={siteConfig.telegram} target="_blank" rel="noreferrer"><TelegramIcon />Telegram</TrackedLink>
            <TrackedLink method="email" href={`mailto:${siteConfig.email}`}>{siteConfig.email}</TrackedLink>
          </div>
        </div>
        <div className={`${styles.container} ${styles.footerBottom}`}>
          <span>© {year} SWEEPER Detail clean. {content.footer.rights}</span>
          <Link href={content.otherLocaleHref} scroll={false}>{content.otherLocaleLabel} · {locale === "uk" ? "English" : "Українська"}</Link>
        </div>
      </footer>

      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData).replace(/</g, "\\u003c") }} />
    </ContactModalProvider>
  );
}
