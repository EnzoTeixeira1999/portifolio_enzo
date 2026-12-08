import { useState } from "react";
import { ArrowUpRight, Building2, Layers, Package, Route } from "lucide-react";
import { Link } from "react-router-dom";
import tracePassMark from "../assets/tracepass/marca.svg";
import companies from "../assets/tracepass/case-empresas.webp";
import products from "../assets/tracepass/case-produtos.webp";
import batches from "../assets/tracepass/case-lotes.webp";
import movements from "../assets/tracepass/case-movimentacoes.webp";
import route from "../assets/tracepass/case-trajetoria.webp";
import passport from "../assets/tracepass/case-passaporte.webp";
import enCompanies from "../assets/tracepass/case-en-companies.jpg";
import enProducts from "../assets/tracepass/case-en-products.jpg";
import enBatches from "../assets/tracepass/case-en-batches.jpg";
import enMovements from "../assets/tracepass/case-en-movements.jpg";
import enRoute from "../assets/tracepass/case-en-route.jpg";
import enPassport from "../assets/tracepass/case-en-passport.jpg";
import "./tracePassCaseStudy.css";

const repository = "https://github.com/EnzoTeixeira1999/enterprise-suite/tree/main/apps/tracepass#readme";
const swagger = "https://tracepass-api.onrender.com/swagger-ui/index.html";

const captures = {
  companies: [companies, 1917, 871],
  products: [products, 1916, 873],
  batches: [batches, 1917, 872],
  movements: [movements, 1917, 872],
  route: [route, 1917, 868],
  passport: [passport, 1581, 872],
};

const englishCaptures = {
  companies: [enCompanies, 1908, 994],
  products: [enProducts, 1908, 994],
  batches: [enBatches, 1908, 994],
  movements: [enMovements, 1908, 994],
  route: [enRoute, 1908, 1054],
  passport: [enPassport, 1416, 841],
};

const steps = [
  { id: "companies", icon: Building2 },
  { id: "products", icon: Package },
  { id: "batches", icon: Layers },
  { id: "route", icon: Route },
];

const shipments = [
  { code: "ENV-DEMO-SC-001", id: "a08815b0-47ab-4fcf-b5e6-949093e2d60d", status: "done", stops: ["Florianópolis", "São José", "Palhoça"] },
  { code: "ENV-DEMO-SC-002", id: "f8c94507-1523-433f-92f3-8989f471a5e7", status: "transit", stops: ["Biguaçu", "São José", "Florianópolis"] },
  { code: "ENV-DEMO-SC-003", id: "c1b27d85-8fac-4f0e-ae26-b4fdaeabb95e", status: "pending", stops: ["Santo Amaro da Imperatriz", "Águas Mornas"] },
];

const copy = {
  pt: {
    back: "Voltar aos projetos", docs: "Documentação", test: "Testar o TracePass", cases: "Ver remessas de exemplo",
    tag: "Estudo de caso · Rastreabilidade logística",
    title: "Da origem do produto à entrega.",
    intro: "O TracePass conecta empresas, fornecedores, produtos e lotes à trajetória de cada remessa. A operação registra as etapas do envio. O destinatário consulta a origem, a rota e o histórico por um passaporte digital.",
    cover: "Painel de Movimentações com os três envios de exemplo e suas etapas.",
    problem: "O problema",
    purpose: "Quando fabricação, estoque e transporte registram informações em lugares diferentes, confirmar a origem de um produto ou o último ponto de uma remessa exige cruzar registros. O TracePass reúne essa cadeia em uma consulta.",
    role: "Minha contribuição",
    contribution: "Desenvolvi a interface e a API do TracePass. Modelei os vínculos entre produto, lote e remessa, implementei a confirmação de etapas com histórico e disponibilizei a consulta pública por link ou QR Code.",
    nav: [["fluxo", "Como funciona"], ["exemplos", "Remessas de exemplo"], ["tecnologia", "Tecnologia"]],
    workflow: "Como uma remessa é rastreada",
    workflowIntro: "Selecione uma etapa para explorar as telas da operação.",
    steps: {
      companies: ["Empresas e fornecedores", "Identifique a empresa responsável e consulte o catálogo de cada parceiro. Na fabricação própria, o vínculo com fornecedor é opcional.", "Perfil da Ponte Norte Conectores com empresa vinculada, catálogo e proveniência."],
      products: ["Produtos e origem", "Cadastre o produto com foto, código e unidade. O lote de fabricação guarda a origem, as datas e o saldo que pode ser destinado a envios.", "Catálogo de produtos com ficha, origem e lotes de fabricação do cabo industrial."],
      batches: ["Lotes de envio", "Separe uma quantidade do lote de fabricação em uma remessa, com data de vínculo, origem, destino e paradas previstas.", "Lote de envio selecionado no catálogo, com quantidade, proveniência e horários registrados."],
      route: ["Movimentações e trajetória", "Acompanhe planejamento, separação, embalagem, expedição, transporte e recebimento. O mapa distingue os pontos planejados dos confirmados.", "Detalhe de uma entrega concluída com linha do tempo, rota rodoviária estimada e passaporte."],
    },
    examples: "Três remessas para explorar",
    exampleIntro: "O teste abre sem login com três cenários fictícios em Santa Catarina. Alterações feitas no navegador duram até sair ou recarregar a página.",
    status: { done: "Concluído", transit: "Em trânsito", pending: "Não enviado" },
    samples: [
      ["Cabo de Comando Industrial 5 m", "Fabricação própria. Siga a remessa da fábrica até o recebimento, com uma parada em São José."],
      ["Kit de Conectores IP67", "Enviado pelo fornecedor à empresa. A transferência foi registrada e o recebimento ainda está pendente."],
      ["Sensor de Temperatura PT100", "Envio direto do fornecedor ao cliente. A rota já foi planejada e a expedição ainda não ocorreu."],
    ],
    view: "Abrir passaporte", openImage: "Ampliar captura",
    passportTitle: "Passaporte da remessa",
    passportCaption: "O passaporte da entrega concluída reúne produto, lote de fabricação, mapa, sete movimentações e QR Code.",
    tech: "Tecnologia e decisões",
    architecture: "A interface React consome uma API REST em Java. O PostgreSQL guarda os registros e a base publicada da demonstração.",
    layers: [
      ["Interface", "TypeScript · React · CSS · Vite", "Painel de operação, fluxo de envio e consulta pública."],
      ["API e dados", "Java 21 · Spring Boot · PostgreSQL · Flyway", "Regras de operação, persistência e migrações versionadas."],
      ["Mapa e compartilhamento", "Leaflet · OpenStreetMap · qrcode.react", "Trajeto rodoviário estimado, pontos confirmados e acesso por QR Code."],
      ["Desenvolvimento e publicação", "Docker Compose · Maven · Swagger/OpenAPI · GitHub · Vercel · Render", "Ambiente local, documentação da API e publicação."],
    ],
    footer: "Experimente o fluxo completo.",
    api: "Explorar a API",
  },
  en: {
    back: "Back to projects", docs: "Documentation", test: "Try TracePass", cases: "Explore sample shipments",
    tag: "Case study · Logistics traceability",
    title: "From product origin to delivery.",
    intro: "TracePass connects companies, suppliers, products, and batches to each shipment’s journey. Operators record each shipping step. Recipients check the origin, route, and history in a digital passport.",
    cover: "Shipment tracking dashboard with all three sample shipments and their progress.",
    problem: "The problem",
    purpose: "When manufacturing, inventory, and transport teams keep separate records, confirming product origin or a shipment’s last stop means cross-checking several sources. TracePass brings that chain into one view.",
    role: "My contribution",
    contribution: "I built the TracePass interface and API. I modeled the links between products, batches, and shipments, implemented step confirmations and history, and made the public record available by link or QR code.",
    nav: [["fluxo", "Workflow"], ["exemplos", "Sample shipments"], ["tecnologia", "Technology"]],
    workflow: "How a shipment is tracked",
    workflowIntro: "Select a step to explore the operations screens.",
    steps: {
      companies: ["Companies and suppliers", "Identify the company responsible for the shipment and browse each partner’s catalog. For in-house production, the supplier link is optional.", "Ponte Norte Conectores profile showing its linked company, catalog, and provenance."],
      products: ["Products and origin", "Record the product photo, code, and unit. The manufacturing batch tracks origin, dates, and available inventory.", "Product catalog with the industrial cable’s details, origin, and manufacturing batches."],
      batches: ["Shipments", "Allocate units from a manufacturing batch to a shipment and record its date, origin, destination, and planned stops.", "Shipment catalog and the selected shipment’s quantity, provenance, and recorded timestamps."],
      route: ["Tracking and route", "Follow planning, picking, packing, dispatch, transport, and receipt. The map distinguishes planned stops from confirmed stops.", "Completed delivery with its timeline, estimated road route, and passport."],
    },
    examples: "Three shipments to explore",
    exampleIntro: "The demo opens without sign-in with three fictional scenarios in Santa Catarina, Brazil. Changes in the browser last until you leave or reload.",
    status: { done: "Completed", transit: "In transit", pending: "Not dispatched" },
    samples: [
      ["5 m Industrial Control Cable", "In-house production. Follow the shipment from the factory to receipt, with a stop in São José."],
      ["IP67 Connector Kit", "Sent by the supplier to the company. The transfer was recorded, and receipt is pending."],
      ["PT100 Temperature Sensor", "Direct shipment from the supplier to the customer. The route is planned, and dispatch is pending."],
    ],
    view: "Open passport", openImage: "Enlarge screenshot",
    passportTitle: "Shipment passport",
    passportCaption: "The completed delivery’s passport includes the product, manufacturing batch, map, seven events, and QR code.",
    tech: "Technology and decisions",
    architecture: "The React interface calls a Java REST API. PostgreSQL stores the records and the published demo dataset.",
    layers: [
      ["Interface", "TypeScript · React · CSS · Vite", "Operations dashboard, shipment workflow, and public view."],
      ["API and data", "Java 21 · Spring Boot · PostgreSQL · Flyway", "Operational rules, persistence, and versioned migrations."],
      ["Maps and sharing", "Leaflet · OpenStreetMap · qrcode.react", "Estimated road route, confirmed stops, and QR access."],
      ["Development and hosting", "Docker Compose · Maven · Swagger/OpenAPI · GitHub · Vercel · Render", "Local environment, API documentation, and deployment."],
    ],
    footer: "Try the full workflow.",
    api: "Explore the API",
  },
};

function Capture({ capture, caption, openLabel, priority = false }) {
  const [source, width, height] = capture;
  return (
    <figure className="trace-case__figure">
      <a href={source} target="_blank" rel="noreferrer" aria-label={openLabel + " — " + caption}>
        <img src={source} alt={caption} width={width} height={height} loading={priority ? "eager" : "lazy"} decoding="async" />
        <span className="trace-case__image-action" aria-hidden="true">{openLabel} <ArrowUpRight size={14} /></span>
      </a>
      <figcaption>{caption}</figcaption>
    </figure>
  );
}

export default function TracePassCaseStudy({ language, liveUrl }) {
  const t = copy[language] ?? copy.pt;
  const gallery = language === "en" ? englishCaptures : captures;
  const [activeStep, setActiveStep] = useState(steps[0].id);
  const [stepTitle, stepDescription, stepCaption] = t.steps[activeStep];
  const demo = new URL("/laboratorio", liveUrl);
  demo.searchParams.set("lang", language === "en" ? "en" : "pt");

  return (
    <main className="trace-case">
      <div className="trace-case__frame">
        <header className="trace-case__header">
          <Link to={"/" + language + "#projects"}>← {t.back}</Link>
          <a href={repository} target="_blank" rel="noreferrer">{t.docs} <ArrowUpRight size={15} aria-hidden="true" /></a>
        </header>

        <section className="trace-case__hero" aria-labelledby="trace-case-title">
          <div>
            <div className="trace-case__brand"><img src={tracePassMark} width="42" height="40" alt="" /> TracePass</div>
            <p className="trace-case__category">{t.tag}</p>
            <h1 id="trace-case-title">{t.title}</h1>
            <p>{t.intro}</p>
            <div className="trace-case__actions">
              <a className="trace-case__primary" href={demo.href} target="_blank" rel="noreferrer">{t.test} <ArrowUpRight size={17} aria-hidden="true" /></a>
              <a href="#exemplos">{t.cases}</a>
            </div>
          </div>
          <Capture capture={gallery.movements} caption={t.cover} openLabel={t.openImage} priority />
        </section>

        <nav aria-label={language === "en" ? "Case study sections" : "Seções do estudo de caso"} className="trace-case__nav">
          {t.nav.map(([id, label]) => <a key={id} href={"#" + id}>{label}</a>)}
        </nav>

        <section className="trace-case__section trace-case__purpose">
          <h2>{t.problem}</h2><p>{t.purpose}</p>
          <h3>{t.role}</h3><p>{t.contribution}</p>
        </section>

        <section className="trace-case__section" id="fluxo">
          <h2>{t.workflow}</h2><p>{t.workflowIntro}</p>
          <div className="trace-case__steps">
            {steps.map(({ id, icon: Icon }) => (
              <button type="button" key={id} aria-pressed={activeStep === id} aria-controls="trace-case-step"
                onClick={() => setActiveStep(id)}>
                <Icon size={20} aria-hidden="true" />{t.steps[id][0]}
              </button>
            ))}
          </div>
          <div className="trace-case__step" id="trace-case-step" aria-live="polite">
            <h3>{stepTitle}</h3><p>{stepDescription}</p>
            <Capture capture={gallery[activeStep]} caption={stepCaption} openLabel={t.openImage} />
          </div>
        </section>

        <section className="trace-case__section" id="exemplos">
          <h2>{t.examples}</h2><p>{t.exampleIntro}</p>
          <div className="trace-case__examples">
            {shipments.map(({ code, id, status, stops }, index) => {
              const [product, description] = t.samples[index];
              const shipmentUrl = new URL(demo);
              shipmentUrl.searchParams.set("envio", id);
              return (
                <article className="trace-case__example" key={code}>
                  <div className="trace-case__example-head"><code>{code}</code><span data-status={status}>{t.status[status]}</span></div>
                  <h3>{product}</h3>
                  <ol className="trace-case__stops">{stops.map((stop) => <li key={stop}>{stop}</li>)}</ol>
                  <p>{description}</p>
                  <a href={shipmentUrl.href} target="_blank" rel="noreferrer">{t.view} <ArrowUpRight size={16} aria-hidden="true" /></a>
                </article>
              );
            })}
          </div>
          <div className="trace-case__passport">
            <h3>{t.passportTitle}</h3>
            <Capture capture={gallery.passport} caption={t.passportCaption} openLabel={t.openImage} />
          </div>
        </section>

        <section className="trace-case__section" id="tecnologia">
          <h2>{t.tech}</h2><p>{t.architecture}</p>
          <dl className="trace-case__layers">
            {t.layers.map(([label, tools, description]) => (
              <div key={label}><dt>{label}</dt><dd><strong>{tools}</strong><p>{description}</p></dd></div>
            ))}
          </dl>
          <div className="trace-case__actions"><a href={swagger} target="_blank" rel="noreferrer">{t.api} <ArrowUpRight size={16} aria-hidden="true" /></a></div>
        </section>

        <footer className="trace-case__footer">
          <h2>{t.footer}</h2>
          <a className="trace-case__primary" href={demo.href} target="_blank" rel="noreferrer">{t.test} <ArrowUpRight size={17} aria-hidden="true" /></a>
        </footer>
      </div>
    </main>
  );
}
