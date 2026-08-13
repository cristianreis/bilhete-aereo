"use client";

import { FormEvent, useEffect, useState } from "react";
import offerData from "../public/data/ofertas.json";

const WHATSAPP = "5511942752064";

function wa(message: string) {
  return `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(message)}`;
}

const services = [
  { icon: "BR", title: "Voos nacionais", text: "Boas possibilidades para viajar pelo Brasil com suporte próximo." },
  { icon: "INT", title: "Voos internacionais", text: "Planejamento claro para destinos na América do Sul, Europa e além." },
  { icon: "MIL", title: "Oportunidades com milhas", text: "Pesquisa estratégica de emissões conforme seu perfil de viagem." },
  { icon: "B2B", title: "Apoio para agências", text: "Atendimento parceiro para profissionais e agências de turismo." },
];

const destinations = [
  { city:"Rio de Janeiro", country:"Brasil", region:"Brasil", copy:"Entre mar, montanhas e uma energia que não se explica.", image:"https://images.unsplash.com/photo-1483729558449-99ef09a8c325?auto=format&fit=crop&w=1000&q=82" },
  { city:"Maceió", country:"Brasil", region:"Brasil", copy:"Águas cristalinas e dias com o ritmo leve do Nordeste.", image:"https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=1000&q=82" },
  { city:"Salvador", country:"Brasil", region:"Brasil", copy:"História, sabores e uma costa cheia de personalidade.", image:"https://images.unsplash.com/photo-1516026672322-bc52d61a55d5?auto=format&fit=crop&w=1000&q=82" },
  { city:"Buenos Aires", country:"Argentina", region:"América do Sul", copy:"Cultura, cafés e encontros em cada esquina portenha.", image:"https://images.unsplash.com/photo-1589909202802-8f4aadce1849?auto=format&fit=crop&w=1000&q=82" },
  { city:"Santiago", country:"Chile", region:"América do Sul", copy:"Uma capital vibrante aos pés da Cordilheira dos Andes.", image:"https://images.unsplash.com/photo-1518509562904-e7ef99cdcc86?auto=format&fit=crop&w=1000&q=82" },
  { city:"Bariloche", country:"Argentina", region:"América do Sul", copy:"Lagos, neve e paisagens que parecem cenário de filme.", image:"https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=1000&q=82" },
  { city:"Madri", country:"Espanha", region:"Europa", copy:"Arte, gastronomia e noites cheias de vida.", image:"https://images.unsplash.com/photo-1539037116277-4db20889f2d4?auto=format&fit=crop&w=1000&q=82" },
  { city:"Paris", country:"França", region:"Europa", copy:"Clássica, inspiradora e sempre pronta para surpreender.", image:"https://images.unsplash.com/photo-1502602898657-3e91760cbb34?auto=format&fit=crop&w=1000&q=82" },
  { city:"Roma", country:"Itália", region:"Europa", copy:"Séculos de história em uma cidade feita para caminhar.", image:"https://images.unsplash.com/photo-1552832230-c0197dd311b5?auto=format&fit=crop&w=1000&q=82" },
  { city:"Punta Cana", country:"República Dominicana", region:"Caribe", copy:"Mar turquesa e descanso com clima tropical.", image:"https://images.unsplash.com/photo-1506953823976-52e1fdc0149a?auto=format&fit=crop&w=1000&q=82" },
  { city:"Nova York", country:"Estados Unidos", region:"América do Norte", copy:"Cultura, movimento e experiências em todas as direções.", image:"https://images.unsplash.com/photo-1496588152823-86ff7695e68f?auto=format&fit=crop&w=1000&q=82" },
];

const offers = offerData.map(item => ({ from:item.origem, to:item.destino, type:item.tipo, period:item.periodo, badge:item.destaque, image:item.imagem }));

const faqs = [
  ["Como solicitar uma cotação?", "Preencha o formulário do site ou fale diretamente com a equipe pelo WhatsApp, informando origem, destino, datas e quantidade de passageiros."],
  ["Os valores podem mudar?", "Sim. Tarifas aéreas dependem de disponibilidade e podem ser alteradas sem aviso prévio. A equipe confirma as condições no momento da cotação."],
  ["Vocês trabalham com milhas?", "Sim. A Bilhete Aéreo pesquisa oportunidades com milhas conforme o destino, as datas e o perfil da viagem."],
  ["Posso cotar para mais de uma pessoa?", "Sim. Informe a quantidade de adultos, crianças e bebês para que a equipe considere corretamente os passageiros."],
  ["Há atendimento para viagens internacionais?", "Sim. Atendemos viagens nacionais e internacionais, com orientação durante o planejamento."],
  ["Vocês atendem outras agências?", "Sim. Agências e profissionais do turismo podem solicitar atendimento parceiro pelo WhatsApp."],
  ["Como funciona o pagamento?", "As formas, prazos e condições são apresentados durante a cotação. Confirme sempre as regras oficiais antes de concluir a compra."],
  ["Como confirmo minha reserva?", "A equipe orienta os passos de confirmação e apresenta os dados da emissão. Confira nomes, datas, rota e condições antes de aprovar."],
  ["Vocês oferecem suporte durante a viagem?", "A equipe oferece orientação antes e durante a viagem, dentro dos canais e horários informados na contratação."],
];

export default function Home() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [region, setRegion] = useState("Todos");

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  function submitQuote(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const message = [
      "Olá! Vim pelo site da Bilhete Aéreo e gostaria de solicitar uma cotação.",
      `Origem: ${data.get("origem") || "A definir"}`,
      `Destino: ${data.get("destino") || "A definir"}`,
      `Ida: ${data.get("ida") || "Flexível"}`,
      `Volta: ${data.get("volta") || "Flexível / somente ida"}`,
      `Passageiros: ${data.get("passageiros") || "1"}`,
    ].join("\n");
    window.open(wa(message), "_blank", "noopener,noreferrer");
  }

  return (
    <main>
      <header className={`site-header ${scrolled ? "is-scrolled" : ""}`}>
        <a className="brand" href="#inicio" aria-label="Bilhete Aéreo — início">
          <span className="brand-mark" aria-hidden="true">↗</span>
          <span><strong>Bilhete</strong> Aéreo</span>
        </a>
        <nav className={`nav ${menuOpen ? "is-open" : ""}`} aria-label="Navegação principal">
          {[["Início","inicio"],["Ofertas","ofertas"],["Destinos","destinos"],["Como funciona","como-funciona"],["Sobre nós","sobre"],["Clientes","clientes"]].map(([label,id]) => (
            <a key={id} href={`#${id}`} onClick={() => setMenuOpen(false)}>{label}</a>
          ))}
          <a href="https://www.instagram.com/bilheteaereo/" target="_blank" rel="noreferrer">Instagram</a>
        </nav>
        <a className="button button-coral header-cta" href={wa("Olá! Vim pelo site da Bilhete Aéreo e gostaria de falar com um especialista.")} target="_blank" rel="noreferrer">Falar com um especialista</a>
        <button className="menu-button" aria-label={menuOpen ? "Fechar menu" : "Abrir menu"} aria-expanded={menuOpen} onClick={() => setMenuOpen(!menuOpen)}>
          <span /><span /><span />
        </button>
      </header>

      <section className="hero" id="inicio">
        <div className="hero-media" aria-hidden="true" />
        <div className="hero-shade" />
        <div className="flight-path" aria-hidden="true"><span>✈</span></div>
        <div className="hero-content wrap">
          <div className="hero-copy reveal">
            <p className="eyebrow light"><span /> VIAJE COM MAIS ESTRATÉGIA</p>
            <h1>Seu próximo destino começa com uma <em>boa oportunidade.</em></h1>
            <p className="hero-lead">Passagens aéreas, oportunidades com milhas e atendimento especializado para você viajar com mais segurança e tranquilidade.</p>
            <div className="hero-actions">
              <a className="button button-coral button-large" href={wa("Olá! Vim pelo site da Bilhete Aéreo e gostaria de encontrar uma passagem. Minha origem é ___, meu destino é ___ e pretendo viajar em ___.")} target="_blank" rel="noreferrer">Encontrar minha passagem <span>→</span></a>
              <a className="button button-ghost button-large" href="#ofertas">Ver ofertas</a>
            </div>
            <div className="trust-line"><span>✓ Atendimento humano</span><span>✓ Cotação personalizada</span><span>✓ Suporte durante a jornada</span></div>
          </div>

          <form className="quote-card" onSubmit={submitQuote}>
            <div className="quote-heading">
              <div><p className="mini-label">COTAÇÃO PERSONALIZADA</p><h2>Para onde vamos?</h2></div>
              <span className="quote-icon" aria-hidden="true">✦</span>
            </div>
            <div className="field-grid">
              <label><span>Origem</span><div><i aria-hidden="true">●</i><input name="origem" required placeholder="Cidade de saída" autoComplete="address-level2" /></div></label>
              <label><span>Destino</span><div><i aria-hidden="true">⌖</i><input name="destino" required placeholder="Para onde?" /></div></label>
              <label><span>Data de ida</span><div><i aria-hidden="true">□</i><input name="ida" type="date" required /></div></label>
              <label><span>Data de volta</span><div><i aria-hidden="true">□</i><input name="volta" type="date" /></div></label>
              <label className="passengers"><span>Passageiros</span><div><i aria-hidden="true">◇</i><select name="passageiros" defaultValue="1"><option value="1">1 passageiro</option><option value="2">2 passageiros</option><option value="3">3 passageiros</option><option value="4">4 passageiros</option><option value="5+">5 ou mais</option></select></div></label>
            </div>
            <button className="button button-coral quote-submit" type="submit">Solicitar cotação no WhatsApp <span>→</span></button>
            <p className="form-note">Sem compromisso. Os dados serão enviados diretamente para nossa equipe.</p>
          </form>
        </div>
        <a className="scroll-hint" href="#servicos"><span>↓</span> DESCUBRA</a>
      </section>

      <section className="services wrap" id="servicos">
        <div className="section-intro center">
          <p className="eyebrow"><span /> DO SEU JEITO</p>
          <h2>Uma forma mais próxima de <em>planejar sua viagem</em></h2>
          <p>Você conta seus planos. A gente pesquisa possibilidades e acompanha cada etapa.</p>
        </div>
        <div className="service-grid">
          {services.map((item, index) => <article className="service-card" key={item.title} style={{"--delay": `${index * 80}ms`} as React.CSSProperties}>
            <div className="service-icon">{item.icon}</div><h3>{item.title}</h3><p>{item.text}</p>
            <a href={wa(`Olá! Gostaria de saber mais sobre ${item.title.toLowerCase()}.`)} target="_blank" rel="noreferrer">Quero saber mais <span>↗</span></a>
          </article>)}
        </div>
      </section>

      <section className="destinations" id="destinos">
        <div className="wrap">
          <div className="section-head split"><div><p className="eyebrow"><span /> DESTINOS</p><h2>Escolha uma região.<br/><em>Nós ajudamos você a chegar lá.</em></h2></div><p>Explore ideias para a próxima viagem. A equipe pesquisa as possibilidades de acordo com suas datas e preferências.</p></div>
          <div className="filter-row" role="group" aria-label="Filtrar destinos por região">
            {["Todos","Brasil","América do Sul","Europa","Caribe","América do Norte"].map(item => <button className={region===item?"active":""} key={item} onClick={()=>setRegion(item)} aria-pressed={region===item}>{item}</button>)}
          </div>
          <div className="destination-grid">
            {destinations.filter(item=>region==="Todos"||item.region===region).slice(0,6).map((item,index)=><article className={`destination-card ${index===0?"featured":""}`} key={item.city}>
              <img src={item.image} alt={`Paisagem de ${item.city}, ${item.country}`} loading={index>2?"lazy":"eager"}/><div className="image-overlay"/><div className="destination-copy"><span>{item.country}</span><h3>{item.city}</h3><p>{item.copy}</p><a href={wa(`Olá! Quero conhecer ${item.city}. Gostaria de receber uma cotação.`)} target="_blank" rel="noreferrer">Quero conhecer <b>↗</b></a></div>
            </article>)}
          </div>
        </div>
      </section>

      <section className="offers" id="ofertas">
        <div className="wrap">
          <div className="section-head center-head"><p className="eyebrow"><span /> OPORTUNIDADES</p><h2>Ofertas para começar a <em>planejar agora</em></h2><p>As tarifas abaixo são consultadas individualmente. Assim, você recebe uma opção atualizada, sem preços fictícios.</p></div>
          <div className="offer-grid">
            {offers.map(item=><article className="offer-card" key={item.to}>
              <div className="offer-image"><img src={item.image} alt={`Vista de ${item.to}`} loading="lazy"/><span>{item.badge}</span></div>
              <div className="offer-body"><p className="route-label">SAINDO DE {item.from.toUpperCase()}</p><h3>{item.from} <i>→</i> {item.to}</h3><div className="offer-meta"><span>↔ {item.type}</span><span>□ {item.period}</span><span>◇ 1 pessoa</span><span>▣ Bagagem: consultar</span></div><div className="price"><small>TARIFA ATUAL</small><strong>Consulte a<br/>melhor tarifa</strong></div><p className="legal">Valores e disponibilidade confirmados no atendimento. Tarifas sujeitas a alteração.</p><a className="button outline-button" href={wa(`Olá! Gostaria de consultar disponibilidade para ${item.from} → ${item.to}.`)} target="_blank" rel="noreferrer">Consultar disponibilidade <span>→</span></a></div>
            </article>)}
          </div>
        </div>
      </section>

      <section className="analysis-banner">
        <div className="banner-bg"/><div className="wrap banner-content"><p className="eyebrow light"><span /> PLANEJAMENTO</p><h2>Encontrou um destino, mas não sabe qual é o melhor momento para comprar?</h2><p>Conte quando e para onde deseja viajar. Nós analisamos as possibilidades e buscamos uma opção adequada ao seu planejamento.</p><a className="button button-coral button-large" href={wa("Olá! Gostaria de pedir uma análise para minha próxima viagem.")} target="_blank" rel="noreferrer">Pedir análise no WhatsApp <span>→</span></a></div>
      </section>

      <section className="how" id="como-funciona">
        <div className="wrap"><div className="section-head center-head"><p className="eyebrow"><span /> SIMPLES E HUMANO</p><h2>Da ideia ao embarque, <em>estamos com você</em></h2></div><div className="steps">
          {[{n:"01",t:"Conte seu destino",p:"Informe origem, destino, datas e quantidade de passageiros."},{n:"02",t:"Receba uma cotação personalizada",p:"A equipe analisa possibilidades, disponibilidade e condições."},{n:"03",t:"Confirme e prepare a viagem",p:"Você recebe orientação e suporte durante o processo."}].map((item,i)=><article key={item.n}><div className="step-top"><span>{item.n}</span><i>{i===0?"⌖":i===1?"✦":"✈"}</i></div><h3>{item.t}</h3><p>{item.p}</p>{i<2&&<b className="step-arrow">→</b>}</article>)}
        </div></div>
      </section>

      <section className="confidence">
        <div className="wrap confidence-grid"><div className="confidence-copy"><p className="eyebrow light"><span /> CONFIANÇA</p><h2>Mais do que encontrar uma passagem, queremos que você viaje com <em>informação e suporte.</em></h2><p>Cada atendimento parte do seu contexto. Sem promessas genéricas: você recebe clareza sobre condições e próximos passos.</p><a className="text-link" href={wa("Olá! Gostaria de entender como funciona o atendimento da Bilhete Aéreo.")} target="_blank" rel="noreferrer">Conversar com a equipe <span>↗</span></a></div><div className="confidence-list">
          {[["☺","Atendimento humano","Conversa direta com uma equipe que entende seu planejamento."],["◉","Suporte na jornada","Orientação antes e durante a viagem, conforme o atendimento contratado."],["✦","Cotação personalizada","Possibilidades analisadas para suas datas, rota e quantidade de passageiros."],["✓","Transparência nas condições","Tarifas, disponibilidade e condições confirmadas antes da emissão."]].map(item=><article key={item[1]}><span>{item[0]}</span><div><h3>{item[1]}</h3><p>{item[2]}</p></div></article>)}
        </div></div>
      </section>

      <section className="stories" id="clientes"><div className="wrap"><div className="story-card"><p className="eyebrow"><span /> HISTÓRIAS REAIS</p><blockquote>“Em breve, novas histórias de quem já viajou com a gente.”</blockquote><p>Este espaço está preparado para depoimentos autorizados, sem avaliações ou nomes inventados.</p><a href="https://www.instagram.com/bilheteaereo/" target="_blank" rel="noreferrer">Acompanhar no Instagram <span>↗</span></a></div></div></section>

      <section className="instagram-section"><div className="wrap"><div className="section-head split"><div><p className="eyebrow"><span /> @BILHETEAEREO</p><h2>Inspire-se. <em>Depois, embarque.</em></h2></div><a className="button outline-button" href="https://www.instagram.com/bilheteaereo/" target="_blank" rel="noreferrer">Seguir no Instagram ↗</a></div><div className="insta-grid">
        {destinations.slice(3,7).map((item,i)=><a href="https://www.instagram.com/bilheteaereo/" target="_blank" rel="noreferrer" className={i===0?"wide":""} key={item.city}><img src={item.image} alt={`Inspiração de viagem: ${item.city}`} loading="lazy"/><span><small>INSPIRAÇÃO DE VIAGEM</small>{item.city}<b>↗</b></span></a>)}
      </div></div></section>

      <section className="about" id="sobre"><div className="wrap about-grid"><div className="about-collage"><img src="https://images.unsplash.com/photo-1527631746610-bca00a040d60?auto=format&fit=crop&w=1200&q=82" alt="Viajantes observando uma paisagem" loading="lazy"/><div className="about-note"><span>✦</span><b>Atendimento próximo</b><small>Do planejamento à viagem</small></div></div><div className="about-copy"><p className="eyebrow"><span /> SOBRE NÓS</p><h2>Estratégia para encontrar oportunidades. <em>Proximidade para cuidar da sua viagem.</em></h2><p>A Bilhete Aéreo nasceu para tornar a busca por passagens mais simples, segura e próxima. Trabalhamos com pesquisa de oportunidades, milhas e atendimento personalizado para ajudar viajantes e parceiros a tomarem decisões com mais clareza.</p><div className="about-points"><span>✓ Passagens nacionais e internacionais</span><span>✓ Oportunidades com milhas</span><span>✓ Atendimento para viajantes e agências</span></div><a className="button button-coral button-large" href={wa("Olá! Gostaria de conhecer melhor a Bilhete Aéreo.")} target="_blank" rel="noreferrer">Conhecer nosso atendimento →</a></div></div></section>

      <section className="faq"><div className="wrap faq-grid"><div><p className="eyebrow"><span /> DÚVIDAS</p><h2>Antes de viajar,<br/><em>é bom saber.</em></h2><p>Reunimos respostas diretas sobre cotação e atendimento.</p><a className="text-link" href={wa("Olá! Tenho uma dúvida sobre minha viagem.")} target="_blank" rel="noreferrer">Ainda tem uma dúvida? Fale conosco ↗</a></div><div className="accordion">{faqs.map(([q,a],i)=><details key={q} open={i===0}><summary>{q}<span>+</span></summary><p>{a}</p></details>)}</div></div></section>

      <section className="final-cta"><div className="final-bg"/><div className="wrap final-content"><p className="eyebrow light"><span /> SUA PRÓXIMA VIAGEM</p><h2>Talvez sua próxima grande história esteja a uma <em>mensagem de distância.</em></h2><p>Conte seu destino. A gente ajuda a transformar o plano em uma viagem possível.</p><div><a className="button button-coral button-large" href={wa("Olá! Vim pelo site da Bilhete Aéreo e gostaria de planejar minha próxima viagem.")} target="_blank" rel="noreferrer">Planejar minha viagem →</a><a className="button button-ghost button-large" href="https://www.instagram.com/bilheteaereo/" target="_blank" rel="noreferrer">Conhecer o Instagram ↗</a></div></div></section>

      <footer><div className="wrap"><div className="footer-main"><div><a className="brand" href="#inicio"><span className="brand-mark">↗</span><span><strong>Bilhete</strong> Aéreo</span></a><p>Passagens, oportunidades com milhas e atendimento próximo para viajar com mais clareza.</p></div><div><h3>Navegue</h3><a href="#ofertas">Ofertas</a><a href="#destinos">Destinos</a><a href="#como-funciona">Como funciona</a><a href="#sobre">Sobre nós</a></div><div><h3>Atendimento</h3><a href={wa("Olá! Vim pelo site e gostaria de falar com a Bilhete Aéreo.")} target="_blank" rel="noreferrer">(11) 94275-2064</a><a href="https://www.instagram.com/bilheteaereo/" target="_blank" rel="noreferrer">@bilheteaereo</a><span>São Paulo, Brasil</span></div><div><h3>Informações</h3><a href="#privacidade">Política de privacidade</a><a href="#termos">Termos de uso</a><span>Políticas de alteração, cancelamento e pagamento são informadas na cotação.</span></div></div><div className="footer-legal" id="privacidade"><p><strong>Privacidade:</strong> este site não armazena os dados do formulário. Ao solicitar uma cotação, as informações preenchidas são encaminhadas ao WhatsApp para atendimento.</p><p id="termos"><strong>Condições:</strong> tarifas aéreas estão sujeitas a disponibilidade e alteração sem aviso prévio. A reserva somente é confirmada após validação das condições e emissão.</p></div><div className="footer-bottom"><span>© {new Date().getFullYear()} Bilhete Aéreo. Todos os direitos reservados.</span><span>Imagens editoriais licenciadas via Unsplash. Fontes individuais registradas no projeto.</span></div></div></footer>

      <a className="whatsapp-float" href={wa("Olá! Vim pelo site da Bilhete Aéreo e gostaria de receber uma cotação.")} target="_blank" rel="noreferrer" aria-label="Solicitar cotação pelo WhatsApp"><span>◉</span><b>Fale com a gente</b></a>
      <a className="mobile-cta" href={wa("Olá! Vim pelo site da Bilhete Aéreo e gostaria de receber uma cotação.")} target="_blank" rel="noreferrer"><span>◉</span> Solicitar cotação</a>
    </main>
  );
}
