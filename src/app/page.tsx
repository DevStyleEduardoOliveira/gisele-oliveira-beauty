import Image from "next/image";
import AppointmentRequestForm from "@/components/appointment-request-form";

const services = [
  {
    number: "01",
    title: "Noivas",
    description: "Uma produção pensada para valorizar sua beleza e acompanhar um dos momentos mais especiais da sua história.",
    image: "/images/casamentos/noivas.jpg",
    tag: "BRIDAL BEAUTY",
  },
  {
    number: "02",
    title: "Debutantes",
    description: "Uma maquiagem especial para celebrar uma ocasião única, respeitando seu estilo e sua personalidade.",
    image: "/images/casamentos/debut.jpg",
    tag: "SPECIAL MOMENTS",
  },
  {
    number: "03",
    title: "Formaturas",
    description: "Uma produção elegante para celebrar conquistas e registrar momentos que merecem ser lembrados.",
    image: "/images/casamentos/1.jpg",
    tag: "CELEBRATION",
  },
  {
    number: "04",
    title: "Eventos especiais",
    description: "Beleza e acabamento em harmonia com a ocasião, o visual e a identidade de cada mulher.",
    image: "/images/casamentos/eventos.jpg",
    tag: "OCCASION MAKEUP",
  },
];

const portfolio = [
  { image: "2.jpg", title: "Beleza em detalhes", category: "MAKEUP" },
  { image: "3.jpg", title: "Elegância natural", category: "BEAUTY" },
  { image: "4.jpg", title: "Uma ocasião especial", category: "EVENT" },
  { image: "5.jpg", title: "Essência e beleza", category: "MAKEUP" },
  { image: "6.jpg", title: "Produção sofisticada", category: "BEAUTY" },
  { image: "7.jpg", title: "Momentos únicos", category: "EVENT" },
  { image: "8.jpg", title: "Detalhes que encantam", category: "MAKEUP" },
  { image: "9.jpg", title: "Beleza com personalidade", category: "BEAUTY" },
  { image: "10.jpg", title: "Elegância em cada detalhe", category: "MAKEUP" },
  { image: "12.jpg", title: "Sua beleza, sua essência", category: "BEAUTY" },
  { image: "teste1.jpg", title: "Produção especial", category: "MAKEUP" },
  { image: "teste2.jpg", title: "Beleza e expressão", category: "BEAUTY" },
  { image: "teste3.jpg", title: "Um momento para você", category: "MAKEUP" },
];

function PortfolioCard({ item }: { item: (typeof portfolio)[number] }) {
  return (
    <figure className="portfolio-slide">
      <div className="portfolio-slide__image">
        <Image
          src={`/images/casamentos/${item.image}`}
          alt={item.title}
          fill
          sizes="(max-width: 700px) 75vw, 30vw"
        />
      </div>
      <figcaption>
        <span>{item.category}</span>
        <strong>{item.title}</strong>
      </figcaption>
    </figure>
  );
}

export default function Home() {
  return (
    <main>
      <section className="premium-hero" id="inicio">
        <video
          className="premium-hero__video"
          autoPlay muted loop playsInline preload="metadata"
          poster="/images/casamentos/noivas.jpg"
          aria-label="Vídeo de apresentação do trabalho de maquiagem"
        >
          <source src="/videos/hero-gisele.mp4" type="video/mp4" />
        </video>
        <div className="premium-hero__overlay" />

        <div className="hero-topline">
          <span>BEAUTY · ELEGANCE · IDENTITY</span>
          <span>MAKEUP ARTISTRY</span>
        </div>

        <div className="hero-content">
          <span className="eyebrow hero-eyebrow">A SUA BELEZA, EM SUA MELHOR VERSÃO</span>
          <h1>Gisele<em>Oliveira.</em></h1>
          <div className="hero-divider"><span /><span>BEAUTY ARTIST</span><span /></div>
          <p>Beleza que revela sua essência.<br />Elegância que permanece.</p>
          <a href="#solicitar" className="button-light">Solicite seu atendimento <span>↗</span></a>
        </div>

        <div className="hero-bottomline">
          <span>MAKEUP WITH PERSONALITY</span>
          <a href="#sobre">DESCUBRA MAIS ↓</a>
          <span>PORTFOLIO · 2026</span>
        </div>
      </section>

      <section className="intro-section section-pad" id="sobre">
        <div className="intro-image-wrap">
          <div className="intro-image">
            <Image src="/images/casamentos/about%20gi.jpg" alt="Gisele Oliveira" fill priority sizes="(max-width: 800px) 90vw, 48vw" />
          </div>
          <span className="image-note">BEAUTY WITH PURPOSE</span>
        </div>

        <div className="intro-copy">
          <span className="eyebrow">UM OLHAR SOBRE A BELEZA</span>
          <h2>Sua beleza.<br /><em>Sua identidade.</em></h2>
          <div className="gold-line" />
          <p>A maquiagem vai além da transformação. É uma forma de expressão, cuidado e valorização daquilo que torna cada mulher única.</p>
          <p>Cada produção é uma oportunidade de destacar sua personalidade, respeitar suas escolhas e criar uma experiência especial.</p>
          <a href="#portfolio" className="text-link">Explore o portfólio <span>↗</span></a>
          <span className="intro-signature">Gisele Oliveira</span>
        </div>
      </section>

      <section className="services-section section-pad" id="servicos">
        <div className="section-heading">
          <div>
            <span className="eyebrow">BELEZA PARA CADA OCASIÃO</span>
            <h2>Experiências<br /><em>que marcam.</em></h2>
          </div>
          <p>Cada ocasião merece uma produção especial. Descubra as experiências de beleza e encontre a proposta ideal para seu momento.</p>
        </div>

        <div className="services-grid">
          {services.map((service) => (
            <article className="service-card" key={service.number}>
              <a href="#solicitar" className="service-card__link" aria-label={`Solicitar atendimento para ${service.title}`}>
                <div className="service-card__image">
                  <Image src={service.image} alt={`Maquiagem para ${service.title}`} fill sizes="(max-width: 700px) 90vw, (max-width: 1100px) 45vw, 25vw" />
                  <span className="service-number">{service.number}</span>
                  <span className="service-arrow">↗</span>
                </div>
                <div className="service-card__content">
                  <span className="eyebrow">{service.tag}</span>
                  <h3>{service.title}</h3>
                  <p>{service.description}</p>
                </div>
              </a>
            </article>
          ))}
        </div>
      </section>

      <section className="manifesto-section">
        <span className="eyebrow">THE ART OF BEAUTY</span>
        <h2>Não é sobre mudar quem você é.<br /><em>É sobre revelar o que já existe.</em></h2>
        <span className="manifesto-decoration">G.O.</span>
      </section>

      <section className="portfolio-section section-pad" id="portfolio">
        <div className="section-heading portfolio-heading">
          <div>
            <span className="eyebrow">TRABALHOS SELECIONADOS</span>
            <h2>Beleza em<br /><em>cada detalhe.</em></h2>
          </div>
          <p>Um olhar sobre produções, estilos e momentos. Uma seleção de trabalhos que expressam diferentes formas de beleza.</p>
        </div>

        <div className="portfolio-marquee" aria-label="Galeria de trabalhos">
          <div className="portfolio-marquee__track">
            <div className="portfolio-marquee__group">
              {portfolio.map((item) => <PortfolioCard key={item.image} item={item} />)}
            </div>
            <div className="portfolio-marquee__group" aria-hidden="true">
              {portfolio.map((item) => <PortfolioCard key={`repeat-${item.image}`} item={item} />)}
            </div>
          </div>
        </div>
        <p className="portfolio-hint">TRABALHOS · BELEZA · IDENTIDADE</p>
      </section>

      <section className="reviews-section section-pad" id="avaliacoes">
        <span className="eyebrow">EXPERIÊNCIAS QUE MERECEM SER COMPARTILHADAS</span>
        <h2>Palavras que <em>inspiram.</em></h2>
        <div className="reviews-empty">
          <span className="reviews-stars">★★★★★</span>
          <h3>A sua experiência também importa.</h3>
          <p>Este espaço será dedicado às avaliações reais de clientes da Gisele. Em breve, novas histórias e experiências compartilhadas por quem já viveu esse momento.</p>
          <a href="https://wa.me/5551982247520?text=Ol%C3%A1%2C%20Gisele!%20Gostaria%20de%20compartilhar%20minha%20experi%C3%AAncia." target="_blank" rel="noreferrer" className="text-link">Compartilhar experiência <span>↗</span></a>
        </div>
      </section>

      <section className="film-section">
        <div className="film-section__still" />
        <div className="film-overlay" />
        <div className="film-content">
          <span className="eyebrow">A BEAUTY EXPERIENCE</span>
          <h2>Beleza em<br /><em>movimento.</em></h2>
          <p>Descubra uma experiência pensada para valorizar você.</p>
          <a href="#solicitar" className="button-light">Vamos conversar <span>↗</span></a>
          <span className="film-pending-note">NOVO FILME DE APRESENTAÇÃO EM BREVE</span>
        </div>
      </section>

      <section className="appointment-section section-pad" id="solicitar">
        <div className="appointment-section__heading">
          <span className="eyebrow">SEU PRÓXIMO MOMENTO COMEÇA AQUI</span>
          <h2>Vamos criar algo<br /><em>especial para você?</em></h2>
          <p>Envie sua preferência de serviço, data e horário. A Gisele verificará a disponibilidade e retornará para confirmar seu atendimento.</p>
        </div>
        <AppointmentRequestForm />
      </section>

      <section className="contact-section section-pad" id="contato">
        <div className="contact-decoration">G.O.</div>
        <span className="eyebrow">UM ATENDIMENTO PENSADO PARA VOCÊ</span>
        <h2>Vamos conversar<br /><em>sobre sua ocasião?</em></h2>
        <p>Se preferir, fale diretamente com a Gisele pelo WhatsApp.</p>
        <a href="https://wa.me/5551982247520?text=Ol%C3%A1%2C%20Gisele!%20Gostaria%20de%20consultar%20disponibilidade." target="_blank" rel="noreferrer" className="button-dark">Conversar pelo WhatsApp <span>↗</span></a>
        <span className="contact-caption">ATENDIMENTO MEDIANTE AGENDAMENTO</span>
      </section>

      <footer className="premium-footer">
        <a href="#inicio" className="footer-brand">Gisele Oliveira<span>BEAUTY ARTIST</span></a>
        <span className="footer-center">BEAUTY · ELEGANCE · IDENTITY</span>
        <a href="https://wa.me/5551982247520" target="_blank" rel="noreferrer" className="footer-contact">WhatsApp ↗</a>
        <div className="footer-bottom"><span>© 2026 GISELE OLIVEIRA</span><a href="#inicio">VOLTAR AO TOPO ↑</a></div>
      </footer>

      <a
        className="whatsapp-float"
        href="https://wa.me/5551982247520?text=Ol%C3%A1%2C%20Gisele!%20Gostaria%20de%20mais%20informa%C3%A7%C3%B5es."
        target="_blank"
        rel="noreferrer"
        aria-label="Conversar com Gisele pelo WhatsApp"
      >
        <svg viewBox="0 0 32 32" aria-hidden="true">
          <path d="M16 3.2A12.7 12.7 0 0 0 5.1 22.4L3.5 28.5l6.3-1.6A12.7 12.7 0 1 0 16 3.2Zm0 23.1a10.4 10.4 0 0 1-5.3-1.5l-.4-.2-3.7 1 1-3.6-.2-.4A10.4 10.4 0 1 1 16 26.3Zm5.7-7.8c-.3-.2-1.8-.9-2.1-1s-.5-.2-.7.2-.8 1-1 1.2-.4.2-.7.1a8.5 8.5 0 0 1-2.5-1.5 9.4 9.4 0 0 1-1.7-2.1c-.2-.3 0-.5.1-.7l.5-.6.3-.5c.1-.2 0-.4 0-.6s-.7-1.7-1-2.3c-.2-.6-.5-.5-.7-.5h-.6c-.2 0-.6.1-.9.4s-1.2 1.2-1.2 2.8 1.2 3.2 1.4 3.4a12.5 12.5 0 0 0 4.8 4.2c.7.3 1.2.5 1.7.6.7.2 1.3.2 1.8.1.6-.1 1.8-.7 2.1-1.4s.3-1.3.2-1.4-.2-.2-.5-.4Z" />
        </svg>
        <span>Fale conosco</span>
      </a>
    </main>
  );
}