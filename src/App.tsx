import { useEffect, useRef, useState, type CSSProperties, type ReactNode } from "react";
import {
  faqs,
  generalMessage,
  products,
  site,
  whatsappLink,
  type Product,
} from "./content";

const NAV = [
  { href: "#cuadernillos", label: "Cuadernillos" },
  { href: "#como-funciona", label: "Cómo funciona" },
  { href: "#sobre-mi", label: "Sobre mí" },
  { href: "#preguntas", label: "Preguntas" },
];

const AUDIENCE_CHIPS = ["Familias", "Docentes", "Adultos mayores", "Profesionales"];

const STEPS = [
  {
    n: "01",
    title: "Elegí el cuadernillo",
    text: "Mirá los materiales y quedate con el que más se parece a lo que necesitás. Si dudás, escribime.",
  },
  {
    n: "02",
    title: "Escribime por WhatsApp",
    text: "Me contás qué material te interesa. Te paso el valor actualizado y las opciones de pago.",
  },
  {
    n: "03",
    title: "Empezá a usarlo",
    text: "Te envío el cuadernillo listo para descargar e imprimir, y lo usás a tu ritmo, en casa, en el aula o en el consultorio.",
  },
];

const ABOUT_CHIPS = [
  "Psicopedagoga",
  "Gerontóloga",
  "Resistencia, Chaco",
  "Talleres para familias y escuelas",
];

const EXTERNAL = { target: "_blank", rel: "noopener noreferrer" } as const;
const PHONE_HREF = `tel:+${site.whatsapp}`;
const WA_GENERAL = whatsappLink(generalMessage);
const IG_LABEL = "Instagram de Rocío García, @psicopedagoga.ro, se abre en una pestaña nueva";

type IconProps = { className?: string };
type SpecimenStyle = CSSProperties & { "--tone": string; "--tone-ink": string; "--reveal-delay": string };
type RevealStyle = CSSProperties & { "--reveal-delay": string };

const ArrowIcon = ({ className }: IconProps) => (
  <svg className={className} viewBox="0 0 16 16" fill="none" aria-hidden="true">
    <path
      d="M3 8h10M9 3.8 13.2 8 9 12.2"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

const WhatsAppIcon = ({ className }: IconProps) => (
  <svg className={className} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
    <path d="M12.03 2C6.5 2 2.01 6.5 2.01 12.02c0 1.77.46 3.49 1.34 5.01L2 22l5.11-1.34a9.97 9.97 0 0 0 4.92 1.3h.01c5.52 0 10.02-4.5 10.02-10.02C22.06 6.5 17.56 2 12.03 2Zm5.85 14.18c-.25.7-1.44 1.33-2 1.42-.51.07-1.18.11-1.91-.12-.44-.14-1.01-.33-1.74-.65-3.07-1.32-5.07-4.42-5.23-4.62-.15-.2-1.25-1.66-1.25-3.17 0-1.5.79-2.25 1.07-2.55.28-.31.61-.39.82-.39.2 0 .41 0 .59.01.19.01.44-.07.69.53.25.61.87 2.12.94 2.27.08.15.13.33.03.54-.1.2-.16.33-.31.51-.15.18-.32.4-.46.54-.15.15-.31.32-.13.63.18.3.79 1.31 1.7 2.12 1.17 1.04 2.16 1.37 2.47 1.52.3.15.48.13.66-.08.18-.2.77-.9.97-1.2.2-.31.41-.26.69-.16.28.1 1.79.84 2.09 1 .31.15.51.23.59.36.08.13.08.74-.17 1.44Z" />
  </svg>
);

const ChevronIcon = ({ className }: IconProps) => (
  <svg className={className} viewBox="0 0 16 16" fill="none" aria-hidden="true">
    <path d="m4.5 6.5 3.5 3.5 3.5-3.5" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

type BotanicalVariant = "sprig" | "fern" | "pod" | "flower";

const Botanical = ({ variant, className = "" }: { variant: BotanicalVariant; className?: string }) => {
  const drawings: Record<BotanicalVariant, ReactNode> = {
    sprig: (
      <>
        <path d="M60 152C58 122 62 94 60 46" />
        <path d="M60 126c-18-5-28-18-26-31 17 0 26 14 26 31Z" />
        <path d="M60 112c17-6 25-20 22-33-16 1-24 16-22 33Z" />
        <path d="M60 92c-15-4-23-16-21-27 14 1 21 13 21 27Z" />
        <path d="M60 74c13-5 20-16 18-26-13 1-19 12-18 26Z" />
        <circle cx="60" cy="38" r="3" />
        <circle cx="52" cy="50" r="1.5" />
      </>
    ),
    fern: (
      <>
        <path d="M60 152C58 118 60 74 60 22" />
        {[34, 50, 66, 82, 98, 114, 128].map((y) => (
          <g key={y}>
            <path d={`M60 ${y}c-9-1-17-5-21-12 9-1 17 3 21 12Z`} />
            <path d={`M60 ${y + 7}c9-1 17-5 21-12-9-1-17 3-21 12Z`} />
          </g>
        ))}
      </>
    ),
    pod: (
      <>
        <path d="M60 152C58 122 62 92 60 46" />
        <path d="M60 118c-16 0-28-10-30-24 15-2 28 8 30 24Z" />
        <path d="M60 94c14-2 24-12 25-25-14 0-24 11-25 25Z" />
        <path d="M60 70c-11-1-19-8-20-18 11 0 19 8 20 18Z" />
        <circle cx="46" cy="56" r="1.8" />
        <circle cx="76" cy="44" r="1.8" />
        <circle cx="56" cy="34" r="1.8" />
      </>
    ),
    flower: (
      <>
        <path d="M60 152C58 124 61 100 60 72" />
        <path d="M60 118c-16-3-25-15-24-27 15 0 24 13 24 27Z" />
        <path d="M60 100c14-4 22-17 20-29-14 1-21 15-20 29Z" />
        <circle cx="60" cy="50" r="10" />
        <ellipse cx="60" cy="31" rx="7" ry="12" />
        <ellipse cx="60" cy="69" rx="7" ry="12" />
        <ellipse cx="39" cy="50" rx="12" ry="7" />
        <ellipse cx="81" cy="50" rx="12" ry="7" />
        <circle cx="60" cy="50" r="3" />
      </>
    ),
  };
  return (
    <svg
      className={className}
      viewBox="0 0 120 160"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.3"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {drawings[variant]}
    </svg>
  );
};

const Brand = ({ onClick }: { onClick?: () => void }) => (
  <a className="brand" href="#inicio" onClick={onClick}>
    <span className="brand-mark" aria-hidden="true">
      R
    </span>
    <span className="brand-name">Rocío García</span>
  </a>
);

const Header = () => {
  const [open, setOpen] = useState(false);
  const menuButtonRef = useRef<HTMLButtonElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const sheetRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const focusFrame = window.requestAnimationFrame(() => {
      closeButtonRef.current?.focus();
    });

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault();
        setOpen(false);
        menuButtonRef.current?.focus({ preventScroll: true });
        return;
      }
      if (event.key !== "Tab") return;

      const sheet = sheetRef.current;
      if (!sheet) return;
      const focusable = Array.from(
        sheet.querySelectorAll<HTMLElement>("a[href], button:not([disabled])"),
      ).filter((element) => element.offsetParent !== null);
      if (focusable.length === 0) return;

      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };

    document.addEventListener("keydown", onKeyDown);
    return () => {
      window.cancelAnimationFrame(focusFrame);
      document.body.style.overflow = previousOverflow;
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [open]);

  useEffect(() => {
    const query = window.matchMedia("(min-width: 900px)");
    const onChange = (event: MediaQueryListEvent) => {
      if (event.matches) setOpen(false);
    };
    query.addEventListener("change", onChange);
    return () => query.removeEventListener("change", onChange);
  }, []);

  const closeMenu = () => {
    setOpen(false);
    menuButtonRef.current?.focus({ preventScroll: true });
  };

  const closeMenuFromLink = () => {
    setOpen(false);
    window.setTimeout(() => {
      menuButtonRef.current?.focus({ preventScroll: true });
    }, 0);
  };

  return (
    <>
      <header className="site-header">
        <div className="container nav-inner">
          <Brand />
          <nav className="nav-links" aria-label="Navegación principal">
            {NAV.map((item) => (
              <a key={item.href} href={item.href}>
                {item.label}
              </a>
            ))}
          </nav>
          <a
            className="btn btn-primary nav-cta"
            href={WA_GENERAL}
            {...EXTERNAL}
            aria-label="Escribime por WhatsApp a Rocío García, se abre en una pestaña nueva"
          >
            Escribime
          </a>
          <button
            ref={menuButtonRef}
            className="menu-button"
            type="button"
            aria-expanded={open}
            aria-controls="mobile-menu"
            onClick={() => setOpen(true)}
          >
            Menú
          </button>
        </div>
      </header>

      <div
        ref={sheetRef}
        id="mobile-menu"
        className={`menu-sheet${open ? " is-open" : ""}`}
        aria-hidden={!open}
        inert={!open}
        role={open ? "dialog" : undefined}
        aria-modal={open || undefined}
        aria-label="Menú"
      >
        <div className="menu-top">
          <Brand onClick={closeMenuFromLink} />
          <button ref={closeButtonRef} className="menu-close" type="button" onClick={closeMenu}>
            Cerrar
          </button>
        </div>
        <nav className="menu-nav" aria-label="Menú mobile">
          {NAV.map((item) => (
            <a key={item.href} href={item.href} onClick={closeMenuFromLink}>
              {item.label}
            </a>
          ))}
        </nav>
        <a
          className="btn btn-primary menu-cta"
          href={WA_GENERAL}
          {...EXTERNAL}
          onClick={closeMenu}
          aria-label="Escribime por WhatsApp a Rocío García, se abre en una pestaña nueva"
        >
          Escribime
        </a>
      </div>
    </>
  );
};

const Hero = () => (
  <section className="hero" id="inicio" aria-labelledby="hero-title">
    <div className="container hero-inner">
      <div className="hero-copy">
        <p className="eyebrow">Psicopedagogía · Gerontología · Resistencia, Chaco</p>
        <h1 className="hero-title" id="hero-title">
          Herramientas para <mark>acompañar</mark> el aprendizaje, la crianza y la memoria.
        </h1>
        <p className="hero-lede">
          Cuadernillos para familias, docentes y profesionales. Materiales de psicopedagogía y
          estimulación cognitiva para usar en casa, en el aula o en el consultorio.
        </p>
        <div className="hero-actions">
          <a className="btn btn-primary" href="#cuadernillos">
            Ver los cuadernillos
          </a>
          <a
            className="text-link"
            href={WA_GENERAL}
            {...EXTERNAL}
            aria-label="Escribime por WhatsApp a Rocío García, se abre en una pestaña nueva"
          >
            Escribime por WhatsApp
            <ArrowIcon />
          </a>
        </div>
        <ul className="chips hero-chips" aria-label="Para quién son los cuadernillos">
          {AUDIENCE_CHIPS.map((chip) => (
            <li className="chip" key={chip}>
              {chip}
            </li>
          ))}
        </ul>
      </div>
      <div className="hero-visual">
        <figure className="spread-figure">
          <div className="spread">
            <img
              className="spread-page"
              src="/previews/rutinas.png"
              width={800}
              height={1035}
              loading="eager"
              decoding="async"
              alt="Vista previa del cuadernillo Rutinas que sostienen"
            />
            <img
              className="spread-page"
              src="/previews/memoria.png"
              width={800}
              height={1035}
              loading="eager"
              decoding="async"
              alt="Vista previa del cuadernillo Memoria viva"
            />
          </div>
          <Botanical variant="sprig" className="hero-botanical" />
          <span className="hero-sticker">Para imprimir y usar</span>
          <figcaption className="spread-caption">
            Vista previa de dos cuadernillos. Se descargan y se imprimen.
          </figcaption>
        </figure>
      </div>
    </div>
  </section>
);

const lowerFirst = (value: string) => value.charAt(0).toLowerCase() + value.slice(1);

const SPECIMEN_VARIANTS: BotanicalVariant[] = ["sprig", "fern", "pod", "flower"];

const SpecimenCard = ({ product, index }: { product: Product; index: number }) => {
  const message = `Hola Rocío, me interesa el cuadernillo «${product.title}». ¿Me pasás el valor y cómo lo compro?`;
  return (
    <article
      className="specimen"
      data-reveal
      style={
        {
          "--tone": product.accent,
          "--tone-ink": product.cardInk,
          "--reveal-delay": `${index * 80}ms`,
        } as SpecimenStyle
      }
    >
      <div className="specimen-head">
        <span className="specimen-number">N.º {product.number}</span>
        <Botanical variant={SPECIMEN_VARIANTS[index % SPECIMEN_VARIANTS.length]} className="specimen-botanical" />
      </div>
      <div className="specimen-preview">
        <img
          src={`/previews/${product.id}.png`}
          width={800}
          height={1035}
          loading="lazy"
          decoding="async"
          alt={`Vista previa del cuadernillo ${product.title}`}
        />
      </div>
      <div className="specimen-body">
        <p className="specimen-label">Para {lowerFirst(product.audience)}</p>
        <h3 className="specimen-title">{product.title}</h3>
        <p className="specimen-subtitle">{product.subtitle}</p>
        <p className="specimen-description">{product.description}</p>
        <div className="specimen-footer">
          <span className="price">Valor a consultar</span>
          <a
            className="specimen-link"
            href={whatsappLink(message)}
            {...EXTERNAL}
            aria-label={`Pedir «${product.title}» por WhatsApp a Rocío García, se abre en una pestaña nueva`}
          >
            Pedir
            <ArrowIcon />
          </a>
        </div>
      </div>
    </article>
  );
};

const Catalog = () => (
  <section className="section section--muted catalog" id="cuadernillos" aria-labelledby="catalog-title">
    <div className="container">
      <header className="section-head" data-reveal>
        <p className="label">Los cuadernillos</p>
        <h2 id="catalog-title">Cuatro materiales para empezar.</h2>
        <p className="section-sub">
          Materiales breves, claros y listos para usar. Cada uno está pensado para una situación
          concreta y para volver a ellos cuando haga falta.
        </p>
      </header>
      <div className="specimen-grid">
        {products.map((product, index) => (
          <SpecimenCard key={product.id} product={product} index={index} />
        ))}
      </div>
    </div>
  </section>
);

const HowItWorks = () => (
  <section className="section section--surface how" id="como-funciona" aria-labelledby="how-title">
    <div className="container">
      <header className="section-head" data-reveal>
        <p className="label">Cómo funciona</p>
        <h2 id="how-title">De la duda al cuadernillo, sin vueltas.</h2>
        <p className="section-sub">
          No hay checkout automático: te atiendo yo. Elegís el material, me escribís y coordinamos
          todo por WhatsApp.
        </p>
      </header>
      <ol className="steps">
        {STEPS.map((step, index) => (
          <li className="step" key={step.n} data-reveal style={{ "--reveal-delay": `${index * 90}ms` } as RevealStyle}>
            <span className="step-num" aria-hidden="true">
              {step.n}
            </span>
            <h3>{step.title}</h3>
            <p>{step.text}</p>
          </li>
        ))}
      </ol>
      <p className="steps-note">
        ¿No sabés cuál elegir?{" "}
        <a
          className="text-link"
          href={whatsappLink("Hola Rocío, no sé qué cuadernillo elegir. ¿Me orientás?")}
          {...EXTERNAL}
          aria-label="Escribime y te oriento por WhatsApp, se abre en una pestaña nueva"
        >
          Escribime y te oriento.
        </a>
      </p>
    </div>
  </section>
);

const About = () => (
  <section className="section section--muted about" id="sobre-mi" aria-labelledby="about-title">
    <div className="container">
      <div className="about-card" data-reveal>
        <div className="monogram" aria-hidden="true">
          <span className="monogram-letter">R</span>
          <span className="monogram-tag">RG</span>
        </div>
        <Botanical variant="flower" className="about-botanical" />
        <div className="about-content">
          <p className="label">Sobre mí</p>
          <h2 id="about-title">Acompañar es mirar a cada persona, no a la etiqueta.</h2>
          <p>
            Soy Rocío García, psicopedagoga y gerontóloga. Trabajo en Resistencia, Chaco,
            acompañando procesos de aprendizaje, crianza y estimulación cognitiva.
          </p>
          <p>
            Me interesa que las herramientas sean claras, prácticas y posibles de sostener en la
            vida real. Por eso estos cuadernillos están escritos para usar, subrayar y volver a
            abrir.
          </p>
          <ul className="about-list" aria-label="Formación y áreas de trabajo">
            {ABOUT_CHIPS.map((chip) => (
              <li key={chip}>{chip}</li>
            ))}
          </ul>
          <a
            className="text-link about-link"
            href={site.instagram}
            {...EXTERNAL}
            aria-label="Ver mi trabajo en Instagram, @psicopedagoga.ro, se abre en una pestaña nueva"
          >
            Ver mi trabajo en Instagram
            <ArrowIcon />
          </a>
          <p className="signature" aria-hidden="true">Rocío</p>
        </div>
      </div>
    </div>
  </section>
);

const Faq = () => (
  <section className="section section--surface faq" id="preguntas" aria-labelledby="faq-title">
    <div className="container">
      <header className="section-head" data-reveal>
        <p className="label">Preguntas</p>
        <h2 id="faq-title">Antes de escribir.</h2>
        <p className="section-sub">Si tu duda no está acá, mandame un mensaje.</p>
      </header>
      <div className="faq-list" data-reveal>
        {faqs.map((item) => (
          <details className="faq-item" key={item.q}>
            <summary>
              <span>{item.q}</span>
              <ChevronIcon className="faq-chevron" />
            </summary>
            <p>{item.a}</p>
          </details>
        ))}
      </div>
    </div>
  </section>
);

const Contact = () => (
  <section className="section section--muted contact" id="contacto" aria-labelledby="contact-title">
    <div className="container">
      <div className="contact-card" data-reveal>
        <span className="seal" aria-hidden="true">R</span>
        <h2 id="contact-title">Empecemos por una conversación.</h2>
        <p>
          Contame qué necesitás y te oriento con el material que mejor se adapte a tu familia, tu
          aula o tu consultorio.
        </p>
        <div className="contact-actions">
          <a
            className="btn btn-light"
            href={WA_GENERAL}
            {...EXTERNAL}
            aria-label="Escribime por WhatsApp a Rocío García, se abre en una pestaña nueva"
          >
            Escribime por WhatsApp
            <WhatsAppIcon />
          </a>
          <a
            className="contact-ig"
            href={site.instagram}
            {...EXTERNAL}
            aria-label="@psicopedagoga.ro en Instagram, se abre en una pestaña nueva"
          >
            {site.instagramHandle}
          </a>
        </div>
        <a className="contact-phone" href={PHONE_HREF} aria-label={`Llamar a Rocío García al ${site.phoneDisplay}`}>
          {site.phoneDisplay}
        </a>
      </div>
    </div>
  </section>
);

const Footer = () => (
  <footer className="site-footer">
    <div className="container footer-inner">
      <div className="footer-brand">
        <Brand />
        <span className="footer-caption">Cuadernillos / 2026</span>
      </div>
      <nav className="footer-links" aria-label="Enlaces del pie">
        {NAV.map((item) => (
          <a key={item.href} href={item.href}>
            {item.label}
          </a>
        ))}
        <a href="#contacto">Contacto</a>
      </nav>
      <div className="footer-contact">
        <a
          href={WA_GENERAL}
          {...EXTERNAL}
          aria-label="Escribime por WhatsApp a Rocío García, se abre en una pestaña nueva"
        >
          WhatsApp
        </a>
        <a href={site.instagram} {...EXTERNAL} aria-label={IG_LABEL}>
          Instagram
        </a>
        <a href={PHONE_HREF} aria-label={`Llamar a Rocío García al ${site.phoneDisplay}`}>
          {site.phoneDisplay}
        </a>
      </div>
    </div>
    <div className="container footer-legal">
      <p>© 2026 Rocío García. Materiales para uso personal y profesional. No se permite su reventa.</p>
    </div>
  </footer>
);

export default function App() {
  useEffect(() => {
    if (!("IntersectionObserver" in window)) {
      document.querySelectorAll("[data-reveal]").forEach((el) => el.classList.add("is-revealed"));
      return;
    }
    const targets = document.querySelectorAll("[data-reveal]");
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-revealed");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.15, rootMargin: "0px 0px -6% 0px" },
    );
    targets.forEach((target) => observer.observe(target));
    return () => observer.disconnect();
  }, []);

  return (
    <>
      <a className="skip-link" href="#contenido">
        Saltar al contenido
      </a>
      <Header />
      <main id="contenido" tabIndex={-1}>
        <Hero />
        <Catalog />
        <HowItWorks />
        <About />
        <Faq />
        <Contact />
      </main>
      <Footer />
      <div className="bottom-bar">
        <a
          className="btn btn-primary bottom-cta"
          href={WA_GENERAL}
          {...EXTERNAL}
          aria-label="Escribime por WhatsApp a Rocío García, se abre en una pestaña nueva"
        >
          Escribime
        </a>
      </div>
    </>
  );
}
