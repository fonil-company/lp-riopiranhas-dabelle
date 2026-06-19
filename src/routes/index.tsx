import { createFileRoute } from "@tanstack/react-router";
import {
  Award,
  ChevronDown,
  Clock,
  CreditCard,
  Droplet,
  Heart,
  Leaf,
  MessageCircle,
  Package,
  ShieldCheck,
  Sparkles,
  Star,
  Tag,
  TrendingUp,
  Truck,
} from "lucide-react";
import { useState } from "react";
import benefitImg from "@/assets/Imagem dobra.png";
import heroImg from "@/assets/IMagem hero.png";
import logoRioPiranhas from "@/assets/Logo Rio Piranhas.png";
import { LeadForm } from "@/components/LeadForm";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "DaBelle Oleo Magico - Distribuicao Rio Piranhas" },
      {
        name: "description",
        content:
          "Lancamento para lojistas: alto giro, beneficios claros e condicoes comerciais para abastecer o estoque.",
      },
      { property: "og:title", content: "DaBelle Oleo Magico - Rio Piranhas" },
      {
        property: "og:description",
        content:
          "Abasteca seu estoque com DaBelle Oleo Magico e condicoes comerciais da Rio Piranhas.",
      },
    ],
  }),
  component: Landing,
});

const WHATSAPP =
  "https://wa.me/5589000000000?text=Quero+saber+mais+sobre+DaBelle+%C3%93leo+M%C3%A1gico";

function Landing() {
  return (
    <div className="min-h-screen overflow-x-hidden bg-white text-deep-brown">
      <Header />
      <Hero />
      <CommercialStrip />
      <Opportunity />
      <Benefits />
      <SpecialConditions />
      <SecondaryForm />
      <FAQ />
      <Footer />
      <MobileCTA />
    </div>
  );
}

function Header() {
  const links = [
    { href: "#produto", label: "Produto" },
    { href: "#condicoes", label: "Condicoes" },
    { href: "#faq", label: "FAQ" },
  ];

  return (
    <header className="animate-fade-in-down absolute inset-x-0 top-0 z-30 px-5 py-5 sm:px-6 lg:px-10">
      <div className="mx-auto flex max-w-7xl items-center justify-between">
        <a href="#" className="flex items-center gap-3">
          <img
            src={logoRioPiranhas}
            alt="Rio Piranhas Distribuidora"
            width={360}
            height={160}
            className="h-12 w-auto object-contain"
          />
          <span>
            <span className="block text-sm font-black uppercase tracking-[0.18em] text-deep-brown">
              Rio Piranhas
            </span>
            <span className="block text-xs font-medium text-neutral-500">Distribuidora</span>
          </span>
        </a>

        <nav className="hidden items-center gap-8 md:flex" aria-label="Principal">
          {links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm font-semibold text-neutral-600 transition hover:text-deep-brown focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-deep-brown"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <a
          href={WHATSAPP}
          className="hidden items-center gap-2 rounded-full border border-neutral-200 bg-white px-4 py-2 text-sm font-bold text-deep-brown shadow-sm transition hover:-translate-y-0.5 hover:border-deep-brown hover:shadow-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-deep-brown sm:inline-flex"
        >
          <MessageCircle className="h-4 w-4" />
          WhatsApp
        </a>
      </div>
    </header>
  );
}

function Hero() {
  return (
    <section className="relative min-h-[720px] overflow-hidden bg-white px-5 pt-28 sm:px-6 lg:px-10 lg:pt-32">
      <div className="absolute inset-x-0 top-0 h-full bg-[linear-gradient(90deg,#ffffff_0%,#ffffff_54%,#f7f1e8_54%,#f7f1e8_100%)] max-lg:bg-white" />
      <div className="absolute right-0 top-0 hidden h-full w-[46%] bg-[radial-gradient(circle_at_45%_35%,rgba(120,72,28,0.13),transparent_36%),linear-gradient(135deg,#fbf7ef,#f2e5d1)] lg:block" />
      <div className="animate-ambient-brown pointer-events-none absolute -left-28 top-28 h-80 w-80 rounded-full bg-[#7a4a20]/10 blur-[110px]" />
      <div className="animate-ambient-brown animation-delay-700 pointer-events-none absolute right-[18%] top-8 h-[28rem] w-[28rem] rounded-full bg-[#8a5a2b]/12 blur-[130px]" />
      <div className="animate-ambient-brown animation-delay-1200 pointer-events-none absolute bottom-0 right-[4%] h-72 w-72 rounded-full bg-[#5f3519]/10 blur-[120px]" />

      <div className="relative mx-auto grid max-w-7xl gap-10 lg:grid-cols-[minmax(0,0.96fr)_minmax(420px,0.9fr)] lg:items-center">
        <div className="animate-fade-in-up max-w-2xl pb-8 pt-8 lg:pb-16">
          <div className="mb-7 inline-flex items-center gap-2 rounded-full border border-neutral-200 bg-white px-4 py-2 text-xs font-black uppercase tracking-[0.18em] text-neutral-700 shadow-sm">
            <Sparkles className="h-3.5 w-3.5 text-amber-700" />
            Lancamento exclusivo Rio Piranhas
          </div>

          <h1 className="max-w-3xl text-5xl font-black uppercase leading-[0.94] tracking-normal text-deep-brown sm:text-6xl lg:text-7xl">
            DaBelle Oleo Magico
          </h1>

          <div className="my-7 h-px w-44 bg-deep-brown" />

          <p className="max-w-xl text-xl font-semibold leading-relaxed text-neutral-700">
            Linha de nutricao capilar para lojistas, saloes e revendedores que querem
            colocar uma novidade de alto apelo no estoque.
          </p>

          <div className="mt-8 flex flex-wrap gap-3">
            <a
              href="#formulario"
              className="inline-flex min-h-12 items-center justify-center rounded-full bg-deep-brown px-7 text-sm font-black uppercase tracking-[0.12em] text-white shadow-lg shadow-deep-brown/10 transition hover:-translate-y-0.5 hover:bg-deep-brown-soft focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-deep-brown focus-visible:ring-offset-2"
            >
              Comprar para estoque
            </a>
            <a
              href={WHATSAPP}
              className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full border border-neutral-300 bg-white px-6 text-sm font-black text-deep-brown transition hover:-translate-y-0.5 hover:border-deep-brown focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-deep-brown focus-visible:ring-offset-2"
            >
              <MessageCircle className="h-4 w-4" />
              Falar agora
            </a>
          </div>
        </div>

        <div id="produto" className="animate-fade-in-up animation-delay-300 relative min-h-[460px] lg:min-h-[620px]">
          <div className="absolute left-1/2 top-8 h-72 w-72 -translate-x-1/2 rounded-full bg-amber-200/50 blur-3xl lg:top-16 lg:h-96 lg:w-96" />
          <div className="absolute bottom-10 left-1/2 h-24 w-[82%] -translate-x-1/2 rounded-[50%] bg-deep-brown/10 blur-2xl" />
          <img
            src={heroImg}
            alt="Produtos DaBelle Oleo Magico em destaque"
            width={1024}
            height={1280}
            className="animate-soft-float relative z-10 mx-auto h-[430px] w-auto object-contain drop-shadow-2xl sm:h-[520px] lg:h-[650px]"
          />
          <div className="animate-soft-float animation-delay-700 absolute right-2 top-10 z-20 rounded-2xl border border-white/80 bg-white/90 px-4 py-3 shadow-xl backdrop-blur lg:right-8 lg:top-20">
            <div className="text-3xl font-black text-deep-brown">10x</div>
            <div className="text-xs font-bold uppercase tracking-[0.16em] text-neutral-500">
              nutricao
            </div>
          </div>
          <div className="animate-soft-float animation-delay-1200 absolute bottom-12 left-0 z-20 rounded-2xl border border-white/80 bg-white/90 px-4 py-3 shadow-xl backdrop-blur lg:left-8">
            <div className="text-3xl font-black text-deep-brown">100h</div>
            <div className="text-xs font-bold uppercase tracking-[0.16em] text-neutral-500">
              sem frizz
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function CommercialStrip() {
  const items = [
    { icon: Tag, label: "5% OFF a vista" },
    { icon: Truck, label: "Frete gratis acima de R$ 250" },
    { icon: CreditCard, label: "Ate 3x sem juros" },
  ];

  return (
    <section className="border-y border-neutral-200 bg-white px-5 py-5 sm:px-6 lg:px-10">
      <div className="mx-auto grid max-w-7xl gap-3 sm:grid-cols-3">
        {items.map((item, index) => (
          <div
            key={item.label}
            className="animate-fade-in-up flex items-center gap-3 rounded-xl bg-neutral-50 px-4 py-4"
            style={{ animationDelay: `${index * 90}ms` }}
          >
            <span className="grid h-10 w-10 place-items-center rounded-full bg-white text-amber-800 shadow-sm">
              <item.icon className="h-5 w-5" />
            </span>
            <span className="text-sm font-black uppercase tracking-[0.08em] text-deep-brown-soft">
              {item.label}
            </span>
          </div>
        ))}
      </div>
    </section>
  );
}

function Opportunity() {
  const cards = [
    {
      icon: TrendingUp,
      title: "Giro no ponto de venda",
      text: "Beneficios simples de explicar e faceis de transformar em argumento comercial.",
    },
    {
      icon: Award,
      title: "Compra com diferencial",
      text: "Lancamento com distribuicao Rio Piranhas para destacar o sortimento da loja.",
    },
    {
      icon: ShieldCheck,
      title: "Condicoes competitivas",
      text: "Desconto, frete e parcelamento reunidos para facilitar a recompra.",
    },
  ];

  return (
    <section className="bg-white px-5 py-20 sm:px-6 lg:px-10 lg:py-28">
      <div className="mx-auto max-w-7xl">
        <SectionHeading
          eyebrow="Oportunidade comercial"
          title="Uma pagina direta para vender uma linha direta."
          text="O foco e apresentar o produto, destacar o valor comercial e levar o lojista para atendimento sem excesso de informacao."
        />

        <div className="mt-12 grid gap-4 md:grid-cols-3">
          {cards.map((card, index) => (
            <article
              key={card.title}
              className="animate-fade-in-up rounded-2xl border border-neutral-200 bg-white p-7 shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-deep-brown/10"
              style={{ animationDelay: `${index * 110}ms` }}
            >
              <card.icon className="mb-6 h-7 w-7 text-amber-800" />
              <h3 className="text-xl font-black text-deep-brown">{card.title}</h3>
              <p className="mt-3 text-sm leading-relaxed text-neutral-600">{card.text}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

function Benefits() {
  const list = [
    { icon: Droplet, label: "10x mais nutricao" },
    { icon: Clock, label: "100h sem frizz" },
    { icon: Heart, label: "Cabelos mais macios e disciplinados" },
    { icon: Leaf, label: "Ideal para a etapa de nutricao do cronograma capilar" },
  ];

  return (
    <section className="bg-neutral-50 px-5 py-20 sm:px-6 lg:px-10 lg:py-28">
      <div className="mx-auto grid max-w-7xl items-center gap-12 lg:grid-cols-[0.88fr_1fr]">
        <div className="relative mx-auto w-full max-w-md">
          <div className="absolute inset-x-8 bottom-4 h-16 rounded-[50%] bg-deep-brown/10 blur-2xl" />
          <img
            src={benefitImg}
            alt="Beneficios DaBelle Oleo Magico"
            width={1200}
            height={900}
            loading="lazy"
            className="animate-soft-float relative mx-auto w-full max-w-lg object-contain drop-shadow-xl"
          />
        </div>

        <div>
          <SectionHeading
            eyebrow="A linha"
            title="Beneficios claros para o cliente entender rapido."
            text="A proposta e simples: nutricao, controle de frizz, maciez e disciplina em uma linha com visual de destaque."
            align="left"
          />

          <div className="mt-8 grid gap-3 sm:grid-cols-2">
            {list.map((benefit, index) => (
              <div
                key={benefit.label}
                className="animate-fade-in-up flex items-center gap-4 rounded-2xl bg-white p-4 shadow-sm transition duration-300 hover:-translate-y-0.5 hover:shadow-lg hover:shadow-deep-brown/10"
                style={{ animationDelay: `${index * 90}ms` }}
              >
                <span className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-amber-50 text-amber-800">
                  <benefit.icon className="h-5 w-5" />
                </span>
                <span className="text-sm font-bold text-neutral-800">{benefit.label}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function SpecialConditions() {
  const conds = [
    { icon: Tag, big: "5%", label: "OFF a vista", sub: "Desconto para pagamento a vista" },
    { icon: Truck, big: "R$ 250", label: "Frete gratis", sub: "Em pedidos a partir desse valor" },
    { icon: CreditCard, big: "3x", label: "Sem juros", sub: "Parcelamento no cartao" },
  ];

  return (
    <section id="condicoes" className="bg-white px-5 py-20 sm:px-6 lg:px-10 lg:py-28">
      <div className="mx-auto max-w-7xl">
        <SectionHeading
          eyebrow="Condicoes especiais"
          title="Tudo que o lojista precisa para decidir."
          text="As condicoes comerciais aparecem em blocos curtos, com leitura rapida e CTA logo abaixo."
        />

        <div className="mt-12 grid gap-4 md:grid-cols-3">
          {conds.map((cond, index) => (
            <article
              key={cond.label}
              className="animate-fade-in-up rounded-2xl border border-neutral-200 bg-white p-7 text-center shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-deep-brown/10"
              style={{ animationDelay: `${index * 110}ms` }}
            >
              <cond.icon className="mx-auto mb-5 h-7 w-7 text-amber-800" />
              <div className="text-5xl font-black tracking-normal text-deep-brown">{cond.big}</div>
              <div className="mt-2 text-sm font-black uppercase tracking-[0.14em] text-deep-brown-soft">
                {cond.label}
              </div>
              <p className="mt-3 text-sm text-neutral-600">{cond.sub}</p>
            </article>
          ))}
        </div>

        <div className="mt-10 text-center">
          <a
            href="#formulario"
            className="inline-flex min-h-12 items-center justify-center rounded-full bg-deep-brown px-8 text-sm font-black uppercase tracking-[0.12em] text-white shadow-lg shadow-deep-brown/10 transition hover:-translate-y-0.5 hover:bg-deep-brown-soft focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-deep-brown focus-visible:ring-offset-2"
          >
            Solicitar atendimento
          </a>
        </div>
      </div>
    </section>
  );
}

function SecondaryForm() {
  return (
    <section id="formulario" className="bg-deep-brown px-5 py-20 text-white sm:px-6 lg:px-10 lg:py-24">
      <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-[0.86fr_1fr] lg:items-start">
        <div>
          <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-white/15 px-4 py-2 text-xs font-black uppercase tracking-[0.18em] text-amber-200">
            <Package className="h-4 w-4" />
            Atendimento comercial
          </div>
          <h2 className="max-w-xl text-4xl font-black leading-tight tracking-normal sm:text-5xl">
            Preencha o formulario e receba as condicoes da sua regiao.
          </h2>
          <div className="mt-8 space-y-4">
            {[
              { k: "Distribuicao", v: "Rio Piranhas" },
              { k: "Publico", v: "Lojistas, saloes e revendedores" },
              { k: "Condicoes", v: "Desconto, frete e parcelamento" },
            ].map((item) => (
              <div key={item.k} className="flex items-start gap-4 border-b border-white/10 pb-4">
                <Star className="mt-1 h-4 w-4 shrink-0 text-amber-200" />
                <div>
                  <div className="font-black text-white">{item.k}</div>
                  <div className="text-sm text-white/60">{item.v}</div>
                </div>
              </div>
            ))}
          </div>
        </div>

        <LeadForm variant="section" title="Quero comprar para meu estoque" />
      </div>
    </section>
  );
}

function FAQ() {
  const faqs = [
    {
      q: "Esse produto e exclusivo da Rio Piranhas?",
      a: "Sim. Este lancamento conta com distribuicao Rio Piranhas.",
    },
    {
      q: "Qual o valor minimo para frete gratis?",
      a: "O frete gratis e valido para compras a partir de R$ 250.",
    },
    { q: "Tem desconto para pagamento a vista?", a: "Sim. Compras a vista recebem 5% de desconto." },
    { q: "Posso parcelar no cartao?", a: "Sim. E possivel parcelar em ate 3x sem juros no cartao." },
    {
      q: "Essa campanha e para consumidor final?",
      a: "Nao. A campanha e voltada para lojistas, saloes, perfumarias e revendedores.",
    },
  ];
  const [open, setOpen] = useState<number | null>(0);

  return (
    <section id="faq" className="bg-white px-5 py-20 sm:px-6 lg:px-10 lg:py-28">
      <div className="mx-auto max-w-3xl">
        <SectionHeading eyebrow="FAQ" title="Duvidas rapidas antes do atendimento." />

        <div className="mt-10 space-y-3">
          {faqs.map((faq, index) => (
            <div key={faq.q} className="overflow-hidden rounded-2xl border border-neutral-200 bg-white">
              <button
                onClick={() => setOpen(open === index ? null : index)}
                className="flex w-full cursor-pointer items-center justify-between gap-4 p-5 text-left transition hover:bg-neutral-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-deep-brown"
              >
                <span className="font-black text-deep-brown">{faq.q}</span>
                <ChevronDown
                  className={`h-5 w-5 shrink-0 text-neutral-500 transition-transform ${
                    open === index ? "rotate-180" : ""
                  }`}
                />
              </button>
              {open === index && (
                <div className="px-5 pb-5 text-sm leading-relaxed text-neutral-600">{faq.a}</div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="border-t border-neutral-200 bg-white px-5 py-10 sm:px-6 lg:px-10">
      <div className="mx-auto flex max-w-7xl flex-col gap-6 md:flex-row md:items-center md:justify-between">
        <div className="flex items-center gap-4">
          <img
            src={logoRioPiranhas}
            alt="Rio Piranhas Distribuidora"
            width={360}
            height={160}
            className="h-14 w-auto object-contain"
          />
          <div>
            <div className="text-lg font-black uppercase tracking-[0.14em] text-deep-brown">
              Rio Piranhas
            </div>
          <p className="mt-2 max-w-md text-sm text-neutral-500">
            Distribuicao DaBelle Oleo Magico para lojistas, saloes e revendedores.
          </p>
          </div>
        </div>
        <a
          href={WHATSAPP}
          className="inline-flex items-center justify-center gap-2 rounded-full bg-deep-brown px-6 py-3 text-sm font-black text-white transition hover:-translate-y-0.5 hover:bg-deep-brown-soft focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-deep-brown focus-visible:ring-offset-2"
        >
          <MessageCircle className="h-4 w-4" />
          Falar com a equipe comercial
        </a>
      </div>
    </footer>
  );
}

function MobileCTA() {
  return (
    <a
      href={WHATSAPP}
      className="fixed inset-x-4 bottom-4 z-40 flex min-h-12 items-center justify-center gap-2 rounded-full bg-deep-brown px-5 text-sm font-black uppercase tracking-[0.1em] text-white shadow-2xl shadow-deep-brown/20 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-deep-brown focus-visible:ring-offset-2 lg:hidden"
    >
      <MessageCircle className="h-5 w-5" />
      Comprar pelo WhatsApp
    </a>
  );
}

function SectionHeading({
  eyebrow,
  title,
  text,
  align = "center",
}: {
  eyebrow: string;
  title: string;
  text?: string;
  align?: "left" | "center";
}) {
  return (
    <div className={align === "center" ? "animate-fade-in-up mx-auto max-w-3xl text-center" : "animate-fade-in-up max-w-2xl"}>
      <div className="mb-3 text-xs font-black uppercase tracking-[0.22em] text-amber-800">
        {eyebrow}
      </div>
      <h2 className="text-3xl font-black leading-tight tracking-normal text-deep-brown sm:text-5xl">
        {title}
      </h2>
      {text && <p className="mt-5 text-lg leading-relaxed text-neutral-600">{text}</p>}
    </div>
  );
}
