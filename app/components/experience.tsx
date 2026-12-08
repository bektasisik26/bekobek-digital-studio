
"use client";

import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useEffect, useRef, useState } from "react";

gsap.registerPlugin(ScrollTrigger);

const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

const services = [
  {
    number: "01",
    title: "Web deneyimi",
    detail:
      "Markanın karakterini dijitalde doğru şekilde yansıtan web siteleri.",
    scope:
      "Kurumsal vitrinler, etkileşimli ürün tanıtımları, performans ve SEO odaklı Next.js mimarileri.",
    deliverable: "Özel tasarım + Geliştirme + Yayın",
  },
  {
    number: "02",
    title: "Özel yazılım",
    detail:
      "İhtiyaca göre tasarlanan, işinize uyum sağlayan dijital sistemler.",
    scope:
      "Müşteri/operasyon panelleri, rezervasyon ve sipariş akışları, veritabanı ve API entegrasyonları.",
    deliverable: "Analiz + Özel Panel + Güvenli Altyapı",
  },
  {
    number: "03",
    title: "İş otomasyonu",
    detail:
      "Tekrarlayan işleri azaltan, süreçleri birbirine bağlayan çözümler.",
    scope:
      "E-fatura ve veri ayrıştırma, WhatsApp/e-posta bildirim akışları, CRM ve tablo senkronizasyonu.",
    deliverable: "Süreç Haritası + Otomatik Akış + İzleme",
  },
];

const chapters = [
  { id: "top", number: "01", label: "Giriş" },
  { id: "studio", number: "02", label: "Stüdyo" },
  { id: "services", number: "03", label: "Uzmanlık" },
  { id: "contact", number: "04", label: "İletişim" },
];

export default function Experience() {
  const rootRef = useRef<HTMLElement>(null);
  const imageRef = useRef<HTMLImageElement>(null);

  const [openService, setOpenService] = useState<string | null>("01");
  const [activeChapter, setActiveChapter] = useState(0);
  const [scrollProgress, setScrollProgress] = useState(0);

  const [copied, setCopied] = useState(false);
  const [formOpen, setFormOpen] = useState(false);
  const [selectedTopic, setSelectedTopic] = useState("");
  const [senderName, setSenderName] = useState("");
  const [senderEmail, setSenderEmail] = useState("");
  const [message, setMessage] = useState("");
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    const root = rootRef.current;
    const image = imageRef.current;

    if (!root || !image) return;

    const ctx = gsap.context(() => {
      const mm = gsap.matchMedia();

      mm.add(
        {
          desktop: "(min-width: 769px)",
          mobile: "(max-width: 768px)",
          reduced: "(prefers-reduced-motion: reduce)",
        },
        (context) => {
          const conditions = context.conditions;
          if (!conditions || conditions.reduced) return;

          const isMobile = conditions.mobile;

          gsap.fromTo(
            image,
            {
              scale: isMobile ? 1.04 : 1.02,
              xPercent: 0,
              yPercent: 0,
            },
            {
              scale: isMobile ? 1.22 : 1.32,
              xPercent: isMobile ? -1 : -2,
              yPercent: isMobile ? 2 : 3,
              ease: "none",
              scrollTrigger: {
                trigger: root,
                start: "top top",
                end: "bottom bottom",
                scrub: 1.2,
                invalidateOnRefresh: true,
              },
            },
          );
        },
      );

      gsap.utils
        .toArray<HTMLElement>(".journey-copy:not(.hero-copy)")
        .forEach((element) => {
          gsap.set(element, { y: 20, autoAlpha: 0 });
          gsap.to(element, {
            y: 0,
            autoAlpha: 1,
            duration: 0.8,
            ease: "power2.out",
            clearProps: "transform",
            scrollTrigger: {
              trigger: element,
              start: "top 84%",
              toggleActions: "play none none reverse",
            },
          });
        });
    }, root);

    return () => ctx.revert();
  }, []);

  useEffect(() => {
    const handleScroll = () => {
      const maxScroll =
        document.documentElement.scrollHeight - window.innerHeight;
      const progress = maxScroll > 0 ? window.scrollY / maxScroll : 0;

      setScrollProgress(Math.min(1, Math.max(0, progress)));

      const distances = chapters.map(({ id }) => {
        const el = document.getElementById(id);

        return el
          ? Math.abs(
              el.getBoundingClientRect().top - window.innerHeight * 0.35,
            )
          : Infinity;
      });

      const nearest = distances.indexOf(Math.min(...distances));
      setActiveChapter(nearest < 0 ? 0 : nearest);
    };

    handleScroll();

    window.addEventListener("scroll", handleScroll, { passive: true });
    window.addEventListener("resize", handleScroll);

    return () => {
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("resize", handleScroll);
    };
  }, []);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText("merhaba@bekobek.com");
      setCopied(true);
      setTimeout(() => setCopied(false), 2400);
    } catch {
      window.location.href = "mailto:merhaba@bekobek.com";
    }
  };

  const handleSelectServiceForContact = (title: string) => {
    setSelectedTopic(title);
    setFormOpen(true);
    setSubmitted(false);

    document.getElementById("contact")?.scrollIntoView({
      behavior: "smooth",
    });
  };

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    const subject = encodeURIComponent(
      `BEKOBEK Proje Talebi${selectedTopic ? ` — ${selectedTopic}` : ""}`,
    );

    const body = encodeURIComponent(
      `Ad / Marka: ${senderName}\nE-posta: ${senderEmail}\nAlan: ${selectedTopic || "Genel"}\n\nMesaj:\n${message}`,
    );

    setSubmitted(true);

    window.location.href = `mailto:merhaba@bekobek.com?subject=${subject}&body=${body}`;
  };

  const scrimOpacity = 0.36 + scrollProgress * 0.18;

  return (
    <main className="cinematic-site" ref={rootRef} id="top">
      <div className="cinematic-scene" aria-hidden="true">
        <img
          ref={imageRef}
          className="cinematic-scene__image"
          src={`${basePath}/bekobek-architecture.png`}
          alt=""
          draggable={false}
          onLoad={() => ScrollTrigger.refresh()}
        />

        <div
          className="cinematic-scene__scrim"
          style={{
            background: `linear-gradient(180deg, rgba(10, 12, 16, ${scrimOpacity}) 0%, rgba(10, 12, 16, ${scrimOpacity * 0.78}) 50%, rgba(10, 12, 16, ${Math.min(0.88, scrimOpacity + 0.16)}) 100%)`,
          }}
        />
      </div>

      <header className="cinematic-header">
        <a className="brand-lockup" href="#top" aria-label="BEKOBEK ana sayfa">
          <img
            src={`${basePath}/brand/bekobek-logo.svg`}
            alt="BEKOBEK Digital Studio"
          />
        </a>

        <nav className="cinematic-nav" aria-label="Ana menü">
          <a href="#studio">Stüdyo</a>
          <a href="#services">Uzmanlık</a>
          <a href="#contact">İletişim</a>
        </nav>
      </header>

      <aside className="chapter-rail" aria-label="Sayfa ilerlemesi">
        <span className="rail-counter">
          {chapters[activeChapter]?.number} / 04
        </span>

        <div className="rail-track">
          <span
            style={{
              transform: `scaleY(${Math.max(0.06, scrollProgress)})`,
            }}
          />
        </div>

        <div className="rail-dots">
          {chapters.map((chapter, idx) => (
            <a
              key={chapter.id}
              href={`#${chapter.id}`}
              className={idx === activeChapter ? "is-active" : ""}
              aria-label={chapter.label}
              title={chapter.label}
            />
          ))}
        </div>
      </aside>

      <section className="journey-section journey-hero">
        <div className="journey-copy hero-copy">
          <h1>
            Dijitalde
            <br />
            daha iyi işler.
          </h1>

          <p>
            Markalar ve işletmeler için düşünülmüş dijital deneyimler,
            yazılımlar ve otomasyonlar geliştiriyoruz.
          </p>

          <a className="text-link" href="#studio">
            Stüdyoyu keşfet <span>↘</span>
          </a>
        </div>
      </section>

      <section className="journey-section" id="studio">
        <div className="journey-copy section-copy">
          <div className="studio-header">
            <div className="studio-badge" aria-hidden="true">
              <img src={`${basePath}/brand/bekobek-mark.svg`} alt="" />
            </div>

            <span className="eyebrow">BİZ NE YAPIYORUZ?</span>
          </div>

          <h2>
            İyi fikirleri,
            <br />
            çalışan çözümlere
            <br />
            dönüştürüyoruz.
          </h2>

          <p>
            Her projenin ihtiyacı farklı. Önce problemi anlıyor, sonra amaca
            uygun tasarım ve teknolojiyi bir araya getiriyoruz.
          </p>
        </div>
      </section>

      <section className="journey-section" id="services">
        <div className="journey-copy services-copy">
          <div className="studio-header">
            <div className="studio-badge" aria-hidden="true">
              <img src={`${basePath}/brand/bekobek-mark.svg`} alt="" />
            </div>

            <span className="eyebrow">UZMANLIK ALANLARI</span>
          </div>

          <h2>Birlikte neler yapabiliriz?</h2>

          <div className="service-list">
            {services.map((service) => {
              const isOpen = openService === service.number;

              return (
                <article
                  className={`service-item ${isOpen ? "is-open" : ""}`}
                  key={service.number}
                >
                  <button
                    type="button"
                    className="service-trigger"
                    aria-expanded={isOpen}
                    onClick={() =>
                      setOpenService(isOpen ? null : service.number)
                    }
                  >
                    <span className="service-number">{service.number}</span>

                    <div className="service-main">
                      <h3>{service.title}</h3>
                      <p>{service.detail}</p>
                    </div>

                    <span className="service-arrow" aria-hidden="true">
                      {isOpen ? "−" : "+"}
                    </span>
                  </button>

                  {isOpen && (
                    <div className="service-drawer">
                      <p className="service-scope">{service.scope}</p>

                      <div className="service-meta">
                        <span>{service.deliverable}</span>

                        <button
                          type="button"
                          className="service-cta"
                          onClick={() =>
                            handleSelectServiceForContact(service.title)
                          }
                        >
                          Bu alanda proje konuşalım ↗
                        </button>
                      </div>
                    </div>
                  )}
                </article>
              );
            })}
          </div>
        </div>
      </section>

      <section className="journey-section journey-contact" id="contact">
        <div className="journey-copy contact-copy">
          <div className="studio-header">
            <div className="studio-badge" aria-hidden="true">
              <img src={`${basePath}/brand/bekobek-mark.svg`} alt="" />
            </div>

            <span className="eyebrow">SONRAKİ ADIM</span>
          </div>

          <h2>
            Bir fikriniz
            <br />
            varsa konuşalım.
          </h2>

          <p>
            Projenizi, ihtiyacınızı ve ulaşmak istediğiniz noktayı birlikte
            değerlendirelim.
          </p>

          <div className="contact-actions">
            <a className="text-link" href="mailto:merhaba@bekobek.com">
              merhaba@bekobek.com <span>↗</span>
            </a>

            <button
              type="button"
              className="ghost-pill"
              onClick={handleCopyEmail}
            >
              {copied ? "E-posta kopyalandı ✓" : "Adresi kopyala"}
            </button>

            <button
              type="button"
              className="ghost-pill"
              onClick={() => setFormOpen((prev) => !prev)}
            >
              {formOpen ? "Formu gizle" : "Hızlı not bırak"}
            </button>
          </div>

          {formOpen && (
            <form className="quick-form" onSubmit={handleFormSubmit}>
              <div className="quick-form__row">
                <input
                  type="text"
                  required
                  placeholder="Adınız veya markanız"
                  value={senderName}
                  onChange={(e) => setSenderName(e.target.value)}
                />

                <input
                  type="email"
                  required
                  placeholder="E-posta adresiniz"
                  value={senderEmail}
                  onChange={(e) => setSenderEmail(e.target.value)}
                />
              </div>

              <div className="quick-form__topics">
                {services.map((s) => (
                  <button
                    type="button"
                    key={s.number}
                    className={`topic-chip ${selectedTopic === s.title ? "is-selected" : ""}`}
                    onClick={() =>
                      setSelectedTopic(
                        selectedTopic === s.title ? "" : s.title,
                      )
                    }
                  >
                    {s.title}
                  </button>
                ))}
              </div>

              <textarea
                rows={3}
                required
                placeholder="Kısaca projenizden veya ihtiyacınızdan bahsedin..."
                value={message}
                onChange={(e) => setMessage(e.target.value)}
              />

              <div className="quick-form__footer">
                <button type="submit" className="text-link submit-link">
                  Mesajı hazırla <span>↗</span>
                </button>

                {submitted && (
                  <span className="form-note">
                    Mail uygulamanız üzerinden gönderime hazırlandı.
                  </span>
                )}
              </div>
            </form>
          )}
        </div>

        <footer className="cinematic-footer">
          <div className="footer-brand">
            <img
              src={`${basePath}/brand/bekobek-mark.svg`}
              alt=""
              aria-hidden="true"
              className="footer-mark"
            />

            <span>BEKOBEK DIGITAL STUDIO</span>
          </div>

          <span>© 2026 BEKOBEK</span>
        </footer>
      </section>
    </main>
  );
}
