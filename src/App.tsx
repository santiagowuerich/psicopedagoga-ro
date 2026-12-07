import { useEffect, useRef, useState, type CSSProperties, type ReactNode } from "react";
import {
  faqs,
  generalMessage,
  products,
  site,
  topics,
  whatsappLink,
  type Product,
} from "./content";

type Vars = CSSProperties & Record<`--${string}`, string | number>;

const YEAR = new Date().getFullYear();

const Arrow = ({ className = "" }: { className?: string }) => (
  <svg className={className} viewBox="0 0 24 24" fill="none" aria-hidden="true">
    <path d="M5 12h14M13 6l6 6-6 6" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

const WhatsAppIcon = ({ className = "" }: { className?: string }) => (
  <svg className={className} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
    <path d="M12.03 2C6.5 2 2.01 6.5 2.01 12.02c0 1.77.46 3.49 1.34 5.01L2 22l5.11-1.34a9.97 9.97 0 0 0 4.92 1.3h.01c5.52 0 10.02-4.5 10.02-10.02C22.06 6.5 17.56 2 12.03 2Zm5.85 14.18c-.25.7-1.44 1.33-2 1.42-.51.07-1.18.11-1.91-.12-.44-.14-1.01-.33-1.74-.65-3.07-1.32-5.07-4.42-5.23-4.62-.15-.2-1.25-1.66-1.25-3.17 0-1.5.79-2.25 1.07-2.55.28-.31.61-.39.82-.39.2 0 .41 0 .59.01.19.01.44-.07.69.53.25.61.87 2.12.94 2.27.08.15.13.33.03.54-.1.2-.16.33-.31.51-.15.18-.32.4-.46.54-.15.15-.31.32-.13.63.18.3.79 1.31 1.7 2.12 1.17 1.04 2.16 1.37 2.47 1.52.3.15.48.13.66-.08.18-.2.77-.9.97-1.2.2-.31.41-.26.69-.16.28.1 1.79.84 2.09 1 .31.15.51.23.59.36.08.13.08.74-.17 1.44Z" />
  </svg>
);

const InstagramIcon = ({ className = "" }: { className?: string }) => (
  <svg className={className} viewBox="0 0 24 24" fill="none" aria-hidden="true">
    <rect x="3" y="3" width="18" height="18" rx="5" stroke="currentColor" strokeWidth="1.6" />
    <circle cx="12" cy="12" r="4" stroke="currentColor" strokeWidth="1.6" />
    <circle cx="17.2" cy="6.8" r="1.1" fill="currentColor" />
  </svg>
);

const Reveal = ({ children, className = "", delay = 0 }: { children: ReactNode; className?: string; delay?: number }) => {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      el.classList.add("is-in");
      return;
    }
    const io = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          el.classList.add("is-in");
          io.disconnect();
        }
      },
      { threshold: 0.12, rootMargin: "0px 0px -6% 0px" },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return (
    <div ref={ref} className={`reveal ${className}`} style={{ "--reveal-delay": `${delay}ms` } as Vars}>
      {children}
    </div>
  );
};

const Stamp = () => (
  <svg className="stamp" viewBox="0 0 132 132" aria-hidden="true">
    <defs>
      <path id="stamp-circle" d="M66,66 m-49,0 a49,49 0 1,1 98,0 a49,49 0 1,1 -98,0" />
    </defs>
    <circle cx="66" cy="66" r="62" className="stamp-fill" />
    <circle cx="66" cy="66" r="55" className="stamp-line" />
    <text className="stamp-text">
      <textPath href="#stamp-circle" startOffset="0">
        MATERIALES PARA ACOMPAÑAR · PDF · APRENDIZAJE ·
      </textPath>
    </text>
    <g className="stamp-star">
      <path d="M66 45.5 70 58l12.5.4-10 7.3 3.8 12.1L66 70.5l-10.3 7.3 3.8-12.1-10-7.3L62 58Z" />
    </g>
  </svg>
);

const Portrait = () => (
  <div className="portrait-wrap" aria-hidden="true">
    <span className="portrait-sheet portrait-sheet--back" />
    <span className="portrait-sheet portrait-sheet--mid" />
    <div className="portrait-card">
      <div className="portrait-top">
        <span>Resistencia · Chaco</span>
        <span>RG</span>
      </div>
      <div className="portrait-monogram">R</div>
      <div className="portrait-caption">
        <strong>Rocío García</strong>
        <span>Psicopedagoga · Gerontóloga</span>
      </div>
      <span className="portrait-tape" />
    </div>
    <Stamp />
    <div className="portrait-note">
      <span>4</span>
      cuadernillos
      <br />
      para empezar
    </div>
  </div>
);

const Header = () => {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  const close = () => setOpen(false);

  return (
    <header className={`site-header ${scrolled ? "is-scrolled" : ""}`}>
      <a className="skip-link" href="#contenido">
        Saltar al contenido
      </a>
      <div className="header-inner">
        <a className="brand" href="#top" onClick={close}>
          <span className="brand-mark">RG</span>
          <span className="brand-text">
            <strong>Rocío García</strong>
            <span>psicopedagogía</span>
          </span>
        </a>

        <nav className="desktop-nav" aria-label="Navegación principal">
          <a href="#recursos">Cuadernillos</a>
          <a href="#como-funciona">Cómo funciona</a>
          <a href="#sobre-mi">Sobre mí</a>
          <a href="#preguntas">Preguntas</a>
        </nav>

        <div className="header-actions">
          <a className="header-ig" href={site.instagram} target="_blank" rel="noopener noreferrer" aria-label={`Instagram de ${site.name}`}>
            <InstagramIcon />
            <span>{site.instagramHandle}</span>
          </a>
          <a className="btn btn-primary btn-header" href={whatsappLink(generalMessage)} target="_blank" rel="noopener noreferrer">
            Escribime
            <Arrow />
          </a>
          <button
            className="menu-btn"
            type="button"
            onClick={() => setOpen((value) => !value)}
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? "Cerrar menú" : "Abrir menú"}
          >
            <span />
            <span />
            <span />
          </button>
        </div>
      </div>

      <div className={`mobile-menu ${open ? "is-open" : ""}`} id="mobile-menu" aria-hidden={!open}>
        <div className="mobile-menu-top">
          <span>Menú</span>
          <button type="button" onClick={close} aria-label="Cerrar menú">
            Cerrar
          </button>
        </div>
        <nav aria-label="Navegación mobile">
          <a href="#recursos" onClick={close}>
            Cuadernillos <span>01</span>
          </a>
          <a href="#como-funciona" onClick={close}>
            Cómo funciona <span>02</span>
          </a>
          <a href="#sobre-mi" onClick={close}>
            Sobre mí <span>03</span>
          </a>
          <a href="#preguntas" onClick={close}>
            Preguntas <span>04</span>
          </a>
        </nav>
        <a className="btn btn-primary" href={whatsappLink(generalMessage)} target="_blank" rel="noopener noreferrer" onClick={close}>
          Escribime por WhatsApp
          <WhatsAppIcon />
        </a>
        <a className="mobile-menu-ig" href={site.instagram} target="_blank" rel="noopener noreferrer" onClick={close}>
          <InstagramIcon />
          {site.instagramHandle}
        </a>
      </div>
    </header>
  );
};

const Hero = () => (
  <section className="hero" id="top" aria-labelledby="hero-title">
    <div className="hero-margin" aria-hidden="true">
      <span>01</span>
      <span>cuaderno de acompañamiento</span>
    </div>
    <div className="container hero-inner">
      <div className="hero-copy">
        <p className="kicker">
          <span className="kicker-line" />
          Psicopedagogía · Gerontología · Chaco
        </p>
        <h1 id="hero-title">
          Herramientas para <em>acompañar</em> el aprendizaje, la crianza y la memoria.
        </h1>
        <p className="hero-lede">
          Soy Rocío García, psicopedagoga y gerontóloga. Diseñé estos cuadernillos para que familias, docentes y
          profesionales tengan herramientas concretas para el día a día.
        </p>
        <div className="hero-actions">
          <a className="btn btn-primary" href="#recursos">
            Ver los cuadernillos
            <Arrow />
          </a>
          <a className="btn btn-quiet" href={whatsappLink(generalMessage)} target="_blank" rel="noopener noreferrer">
            Hablar con Rocío
            <WhatsAppIcon />
          </a>
        </div>
        <p className="hero-note">
          PDF descargables · Materiales para familias, docentes y profesionales
        </p>
      </div>
      <div className="hero-visual">
        <Portrait />
      </div>
    </div>
    <div className="marquee" aria-hidden="true">
      <div className="marquee-track">
        {[...topics, ...topics].map((topic, index) => (
          <span key={`${topic}-${index}`}>
            {topic}
            <i>✳</i>
          </span>
        ))}
      </div>
    </div>
  </section>
);

const ProductCard = ({ product, index }: { product: Product; index: number }) => {
  const message = `Hola Rocío, me interesa el cuadernillo «${product.title}». ¿Me pasás el valor y cómo lo compro?`;
  return (
    <Reveal delay={index * 70}>
      <article className="product" style={{ "--cover": product.color, "--cover-ink": product.ink } as Vars}>
        <div className="book-wrap" aria-hidden="true">
          <div className="book">
            <span className="book-spine" />
            <div className="book-face">
              <div className="book-top">
                <span className="book-number">{product.number}</span>
                <span className="book-series">Cuadernillo PDF</span>
              </div>
              <h3>{product.title}</h3>
              <span className="book-rule" />
              <p>{product.subtitle}</p>
              <span className="book-brand">Rocío García</span>
            </div>
          </div>
        </div>

        <div className="product-body">
          <div className="product-tags">
            <span>PDF</span>
            <span>{product.audience}</span>
          </div>
          <h3>{product.title}</h3>
          <p className="product-description">{product.description}</p>
          <ul className="product-bullets">
            {product.bullets.map((bullet) => (
              <li key={bullet}>{bullet}</li>
            ))}
          </ul>
          <div className="product-actions">
            <a className="btn btn-small" href={whatsappLink(message)} target="_blank" rel="noopener noreferrer">
              Pedir por WhatsApp
              <Arrow />
            </a>
            <span className="product-price">Valor a consultar</span>
          </div>
        </div>
      </article>
    </Reveal>
  );
};

const Catalog = () => (
  <section className="section catalog" id="recursos" aria-labelledby="catalog-title">
    <div className="container">
      <Reveal>
        <div className="section-head">
          <p className="section-index">02 — Los materiales</p>
          <h2 id="catalog-title">
            Cuadernillos para <em>hacer</em>, no solo leer.
          </h2>
          <p className="section-lede">
            Materiales breves, claros y listos para usar. Cada uno está pensado para una situación concreta y para
            volver a ellos cuando haga falta.
          </p>
        </div>
      </Reveal>

      <div className="product-grid">
        {products.map((product, index) => (
          <ProductCard key={product.id} product={product} index={index} />
        ))}
      </div>

      <Reveal>
        <div className="pack-note">
          <div>
            <p className="pack-kicker">Pack completo</p>
            <h3>Los cuatro cuadernillos, en una sola compra.</h3>
            <p>Si querés empezar con todo el material, pedime el pack y coordinamos el valor.</p>
          </div>
          <a
            className="btn btn-primary"
            href={whatsappLink("Hola Rocío, quiero consultar por el pack completo de los 4 cuadernillos.")}
            target="_blank"
            rel="noopener noreferrer"
          >
            Pedir el pack
            <Arrow />
          </a>
        </div>
      </Reveal>
    </div>
  </section>
);

const HowItWorks = () => (
  <section className="section steps" id="como-funciona" aria-labelledby="steps-title">
    <div className="container">
      <Reveal>
        <div className="section-head section-head--split">
          <div>
            <p className="section-index">03 — Cómo funciona</p>
            <h2 id="steps-title">
              De la duda al PDF, <em>sin vueltas.</em>
            </h2>
          </div>
          <p className="section-lede">
            No hay checkout automático: te atiendo yo. Elegís el material, me escribís y coordinamos el pago y la
            entrega por WhatsApp.
          </p>
        </div>
      </Reveal>

      <Reveal>
        <ol className="steps-list">
          {[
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
              title: "Recibí tu PDF",
              text: "Una vez coordinado el pago, te envío el archivo para descargar, imprimir y usar.",
            },
          ].map((step) => (
            <li className="step" key={step.n}>
              <span className="step-n">{step.n}</span>
              <div>
                <h3>{step.title}</h3>
                <p>{step.text}</p>
              </div>
            </li>
          ))}
        </ol>
      </Reveal>

      <Reveal>
        <p className="steps-note">
          ¿No sabés cuál elegir? <a href={whatsappLink("Hola Rocío, no sé qué cuadernillo elegir. ¿Me orientás?")} target="_blank" rel="noopener noreferrer">Escribime y te oriento.</a>
        </p>
      </Reveal>
    </div>
  </section>
);

const About = () => (
  <section className="section about" id="sobre-mi" aria-labelledby="about-title">
    <span className="about-watermark" aria-hidden="true">
      R
    </span>
    <div className="container about-grid">
      <Reveal className="about-copy">
        <p className="section-index section-index--light">04 — Sobre mí</p>
        <h2 id="about-title">
          Acompañar es mirar a cada persona, <em>no a la etiqueta.</em>
        </h2>
        <p>
          Soy Rocío García, psicopedagoga y gerontóloga. Trabajo en Resistencia, Chaco, acompañando procesos de
          aprendizaje, crianza y estimulación cognitiva.
        </p>
        <p>
          Me interesa que las herramientas sean claras, prácticas y posibles de sostener en la vida real. Por eso estos
          cuadernillos están escritos para usar, subrayar y volver a abrir.
        </p>
        <a className="about-ig" href={site.instagram} target="_blank" rel="noopener noreferrer">
          <InstagramIcon />
          Ver mi trabajo en Instagram
          <Arrow />
        </a>
      </Reveal>

      <Reveal delay={120}>
        <div className="about-card">
          <p className="about-card-title">En qué trabajo</p>
          <ul>
            <li>
              <span>01</span> Aprendizaje y neurodiversidad
            </li>
            <li>
              <span>02</span> Crianza y límites
            </li>
            <li>
              <span>03</span> Estimulación y rehabilitación neurocognitiva
            </li>
            <li>
              <span>04</span> Talleres para familias y escuelas
            </li>
          </ul>
          <div className="about-card-foot">
            <span>{site.city}</span>
            <span>Atención presencial y consultas por WhatsApp</span>
          </div>
        </div>
      </Reveal>
    </div>
  </section>
);

const Faq = () => (
  <section className="section faq" id="preguntas" aria-labelledby="faq-title">
    <div className="container faq-grid">
      <Reveal>
        <div className="section-head">
          <p className="section-index">05 — Preguntas</p>
          <h2 id="faq-title">
            Antes de <em>escribir.</em>
          </h2>
          <p className="section-lede">
            Si tu duda no está acá, mandame un mensaje. Te respondo yo.
          </p>
        </div>
      </Reveal>

      <Reveal delay={100}>
        <div className="faq-list">
          {faqs.map((item, index) => (
            <details key={item.q} className="faq-item">
              <summary>
                <span className="faq-number">{String(index + 1).padStart(2, "0")}</span>
                <span>{item.q}</span>
                <span className="faq-plus" aria-hidden="true" />
              </summary>
              <p>{item.a}</p>
            </details>
          ))}
        </div>
      </Reveal>
    </div>
  </section>
);

const Contact = () => (
  <section className="section contact" id="contacto" aria-labelledby="contact-title">
    <div className="container">
      <Reveal>
        <div className="contact-card">
          <p className="section-index">06 — Hablemos</p>
          <h2 id="contact-title">
            Empecemos por una <em>conversación.</em>
          </h2>
          <p>
            Contame qué necesitás y te oriento con el material que mejor se adapte a tu familia, tu aula o tu consultorio.
          </p>
          <div className="contact-actions">
            <a className="btn btn-primary btn-large" href={whatsappLink(generalMessage)} target="_blank" rel="noopener noreferrer">
              Escribime por WhatsApp
              <WhatsAppIcon />
            </a>
            <a className="btn btn-quiet" href={site.instagram} target="_blank" rel="noopener noreferrer">
              <InstagramIcon />
              {site.instagramHandle}
            </a>
          </div>
          <p className="contact-meta">
            {site.phoneDisplay} · {site.city}
          </p>
        </div>
      </Reveal>
    </div>
  </section>
);

const Footer = () => (
  <footer className="footer">
    <div className="container footer-grid">
      <div>
        <a className="brand brand--footer" href="#top">
          <span className="brand-mark">RG</span>
          <span className="brand-text">
            <strong>Rocío García</strong>
            <span>psicopedagogía</span>
          </span>
        </a>
        <p className="footer-note">
          Materiales para acompañar el aprendizaje, la crianza y la memoria.
        </p>
      </div>
      <div className="footer-links">
        <a href="#recursos">Cuadernillos</a>
        <a href="#como-funciona">Cómo funciona</a>
        <a href="#sobre-mi">Sobre mí</a>
        <a href="#preguntas">Preguntas</a>
      </div>
      <div className="footer-contact">
        <a href={whatsappLink(generalMessage)} target="_blank" rel="noopener noreferrer">
          <WhatsAppIcon /> {site.phoneDisplay}
        </a>
        <a href={site.instagram} target="_blank" rel="noopener noreferrer">
          <InstagramIcon /> {site.instagramHandle}
        </a>
        <p>{site.city}</p>
      </div>
    </div>
    <div className="container footer-bottom">
      <p>© {YEAR} Rocío García. Materiales para uso personal y profesional. No se permite su reventa.</p>
      <a href="#top">Volver arriba ↑</a>
    </div>
  </footer>
);

const FloatingWhatsApp = () => (
  <a
    className="wa-float"
    href={whatsappLink(generalMessage)}
    target="_blank"
    rel="noopener noreferrer"
    aria-label="Escribir a Rocío por WhatsApp"
  >
    <WhatsAppIcon />
    <span>Escribime</span>
  </a>
);

export default function App() {
  return (
    <>
      <Header />
      <main id="contenido">
        <Hero />
        <Catalog />
        <HowItWorks />
        <About />
        <Faq />
        <Contact />
      </main>
      <Footer />
      <FloatingWhatsApp />
    </>
  );
}
