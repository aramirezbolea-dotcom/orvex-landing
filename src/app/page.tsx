import Image from "next/image";
import Link from "next/link";
import { MONTHLY_CHANGES, REVISION_ROUNDS } from "@/lib/terms";
import { WHATSAPP_URL } from "@/lib/contact";
import WhatsAppIcon from "@/components/whatsapp-icon";
import HeroVideo from "@/components/hero-video";
import FeeNote from "@/components/fee-note";
import { PLANS, PAINTERS_PRICE, euros, type PlanKey } from "@/lib/plans";

const examples = [
  {
    sector: "Reformas",
    name: "Lindero",
    url: "https://vexel500.netlify.app",
    image: "/ejemplos/lindero.webp",
    price: PLANS.STARTER.price,
  },
  {
    sector: "Peluquería y barbería",
    name: "Flequi",
    url: "https://magenta-yeot-bfb472.netlify.app",
    image: "/ejemplos/flequi.webp",
    price: PLANS.STARTER.price,
  },
  {
    sector: "Pintores",
    name: "Pinturas Ejemplo Madrid",
    url: "https://vexel-pintores.netlify.app",
    image: "/ejemplos/pintores.webp",
    price: PAINTERS_PRICE,
  },
];

// Resumen de cada plan. El detalle está en /servicios: si cambia allí, cambiarlo aquí.
const planSummaries: { key: PlanKey; points: string[] }[] = [
  {
    key: "STARTER",
    points: ["Web de una página, hasta 5 secciones", "Botón de WhatsApp y formulario", "Mapa de Google y SEO básico"],
  },
  {
    key: "PROFESSIONAL",
    points: ["Hasta 10 páginas", "Reservas online incluidas", "Blog y SEO avanzado"],
  },
  {
    key: "PREMIUM",
    points: ["Lo de Professional, con páginas ilimitadas", "Tienda online de hasta 50 productos", "Pago con tarjeta en tu web"],
  },
  {
    key: "CUSTOM",
    points: ["Desarrollo 100% a medida", "Portal de clientes y panel de gestión", "Integración con tus herramientas"],
  },
];

const steps = [
  {
    title: "Hablamos 15 minutos",
    desc: "Me cuentas tu negocio y qué necesitas. Es gratis y sin compromiso.",
  },
  {
    title: "Te enseño un boceto",
    desc: "Antes de construir nada ves cómo quedará. Si no te convence, lo dejamos ahí y no pagas nada.",
  },
  {
    title: "Construyo tu web",
    desc: `La ves en un enlace de prueba y tienes ${REVISION_ROUNDS} rondas de cambios para dejarla a tu gusto.`,
  },
  {
    title: "Pagas al final y la publico",
    desc: "Solo pagas cuando la web está terminada. Entonces la publico en tu dominio y, si quieres, me encargo del mantenimiento.",
  },
];

export default function Home() {
  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden bg-gradient-to-br from-primary/5 via-white to-accent/5">
        <div className="mx-auto grid max-w-6xl items-center gap-12 px-4 py-20 sm:py-28 lg:grid-cols-[minmax(0,1fr)_minmax(0,32rem)] lg:gap-14 lg:py-32">
          <div className="max-w-3xl">
            <p className="text-sm font-semibold tracking-widest text-primary uppercase">
              Diseño web · Trabajo en toda España
            </p>
            <h1 className="mt-4 text-4xl font-extrabold tracking-tight text-dark sm:text-5xl">
              Webs para pequeños negocios{" "}
              <span className="whitespace-nowrap text-primary">en Madrid</span>
            </h1>
            <p className="mt-6 text-lg leading-relaxed text-gray-600 sm:text-xl">
              Enseña tus trabajos y deja que tus clientes te escriban por
              WhatsApp.
            </p>
            <div className="mt-10 flex flex-col gap-4 sm:flex-row">
              <Link
                href="/portfolio"
                className="rounded-xl bg-primary px-8 py-4 text-center font-semibold text-white shadow-lg shadow-primary/25 hover:bg-primary-dark transition-all hover:shadow-xl hover:shadow-primary/30"
              >
                Ver ejemplos
              </Link>
              <Link
                href="#planes"
                className="rounded-xl border-2 border-gray-200 px-8 py-4 text-center font-semibold text-dark hover:border-primary hover:text-primary transition-colors"
              >
                Ver planes y precios
              </Link>
            </div>
          </div>
          <HeroVideo />
        </div>
        <div className="absolute -right-32 -top-32 h-96 w-96 rounded-full bg-primary/5 blur-3xl" />
        <div className="absolute -bottom-32 -left-32 h-96 w-96 rounded-full bg-accent/5 blur-3xl" />
      </section>

      {/* Ejemplos */}
      <section className="bg-gray-light py-16 sm:py-20">
        <div className="mx-auto max-w-6xl px-4">
          <div className="text-center">
            <h2 className="text-3xl font-bold text-dark sm:text-4xl">Webs de ejemplo</h2>
            <p className="mx-auto mt-4 max-w-2xl text-gray-600">
              Negocios inventados, webs que puedes abrir y probar. Las tres son del plan{" "}
              {PLANS.STARTER.name}.
            </p>
          </div>
          <div className="mt-10 grid gap-6 lg:grid-cols-3">
            {examples.map((example) => (
              <a
                key={example.url}
                href={example.url}
                target="_blank"
                rel="noopener noreferrer"
                className="group overflow-hidden rounded-2xl border border-gray-200 bg-white transition-shadow hover:shadow-xl"
              >
                <Image
                  src={example.image}
                  alt={`Portada de la web de ejemplo ${example.name}`}
                  width={800}
                  height={500}
                  sizes="(min-width: 1024px) 360px, 100vw"
                  className="h-auto w-full border-b border-gray-100"
                />
                <div className="p-5">
                  <p className="text-xs font-semibold tracking-widest text-primary uppercase">
                    {example.sector}
                  </p>
                  <h3 className="mt-1 text-lg font-bold text-dark">{example.name}</h3>
                  <p className="mt-1 text-sm text-gray-500">
                    <span className="font-semibold text-dark">{euros(example.price)}</span> +{" "}
                    {euros(PLANS.STARTER.monthly)}/mes opcional
                  </p>
                  <p className="mt-2 text-sm font-medium text-primary group-hover:text-primary-dark">
                    Ver en vivo →
                  </p>
                </div>
              </a>
            ))}
          </div>
          <p className="mt-8 text-center">
            <Link href="/portfolio" className="font-semibold text-primary hover:text-primary-dark">
              Ver todos los ejemplos →
            </Link>
          </p>
        </div>
      </section>

      {/* Resumen de planes */}
      <section id="planes" className="scroll-mt-20 bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-6xl px-4">
          <div className="text-center">
            <h2 className="text-3xl font-bold text-dark sm:text-4xl">Planes y precios</h2>
            <p className="mx-auto mt-4 max-w-2xl text-gray-600">
              La web se paga una vez, al entregarla. La cuota mensual es opcional y, si la
              quieres, el primer mes es gratis.
            </p>
          </div>
          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {planSummaries.map(({ key, points }) => (
              <div key={key} className="rounded-2xl border border-gray-200 p-6">
                <h3 className="text-lg font-bold text-dark">{PLANS[key].name}</h3>
                <p className="mt-3 text-3xl font-extrabold text-dark">
                  {key === "CUSTOM" && <span className="mr-1 text-base font-semibold text-gray-500">desde</span>}
                  {euros(PLANS[key].price)}
                </p>
                <p className="mt-1 text-sm text-gray-500">+ {euros(PLANS[key].monthly)}/mes opcional</p>
                <ul className="mt-5 space-y-2 text-sm text-gray-600">
                  {points.map((point) => (
                    <li key={point} className="flex gap-2">
                      <span aria-hidden="true" className="text-primary">✓</span>
                      {point}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
          <p className="mx-auto mt-8 max-w-3xl text-center text-sm leading-relaxed text-gray-600">
            <FeeNote />
          </p>
          <p className="mt-8 text-center">
            <Link
              href="/servicios"
              className="inline-block rounded-xl bg-primary px-8 py-4 font-semibold text-white hover:bg-primary-dark transition-colors"
            >
              Ver detalles de los planes
            </Link>
          </p>
        </div>
      </section>

      {/* Qué es Vexel */}
      <section className="border-t border-gray-100 bg-white py-20 sm:py-28">
        <div className="mx-auto max-w-6xl px-4">
          <div className="text-center">
            <h2 className="text-3xl font-bold text-dark sm:text-4xl">
              ¿Por qué <span className="text-primary">Vexel</span>?
            </h2>
            <p className="mx-auto mt-4 max-w-2xl text-gray-600">
              Trabajo solo, y eso juega a tu favor: hablas siempre directamente
              conmigo, sin intermediarios ni comerciales. Quien te atiende es
              quien diseña y cuida tu web.
            </p>
          </div>

          <div className="mt-16 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {[
              {
                icon: (
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M9.53 16.122a3 3 0 0 0-5.78 1.128 2.25 2.25 0 0 1-2.4 2.245 4.5 4.5 0 0 0 8.4-2.245c0-.399-.078-.78-.22-1.128m0 0a15.998 15.998 0 0 0 3.388-1.62m-5.043-.025a15.994 15.994 0 0 1 1.622-3.395m3.42 3.42a15.995 15.995 0 0 0 4.764-4.648l3.876-5.814a1.151 1.151 0 0 0-1.597-1.597L14.146 6.32a15.996 15.996 0 0 0-4.649 4.763m3.42 3.42a6.776 6.776 0 0 0-3.42-3.42"
                  />
                ),
                title: "Diseño adaptado a ti",
                desc: "Parto de un diseño ya probado y lo adapto a tu negocio: tus colores, tu logo, tus fotos y tus textos. Así tienes tu web antes y a mejor precio.",
              },
              {
                icon: (
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M3.75 13.5l10.5-11.25L12 10.5h8.25L9.75 21.75 12 13.5H3.75z"
                  />
                ),
                title: "Webs rápidas",
                desc: "Optimizadas para cargar rápido en el móvil. Antes de entregarte la web te enseño su nota en Google PageSpeed, para que lo compruebes tú.",
              },
              {
                icon: (
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M9 12.75L11.25 15 15 9.75m-3-7.036A11.959 11.959 0 013.598 6 11.99 11.99 0 003 9.749c0 5.592 3.824 10.29 9 11.623 5.176-1.332 9-6.03 9-11.622 0-1.31-.21-2.571-.598-3.751h-.152c-3.196 0-6.1-1.248-8.25-3.285z"
                  />
                ),
                title: "Mantenimiento opcional",
                desc: `Si lo quieres, me encargo de todo: hosting, actualizaciones, seguridad y hasta ${MONTHLY_CHANGES} cambios pequeños al mes.`,
              },
            ].map((item) => (
              <div
                key={item.title}
                className="rounded-2xl border border-gray-100 bg-gray-light p-8 transition-shadow hover:shadow-lg"
              >
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10">
                  <svg
                    className="h-6 w-6 text-primary"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth={1.5}
                    viewBox="0 0 24 24"
                  >
                    {item.icon}
                  </svg>
                </div>
                <h3 className="mt-5 text-lg font-bold text-dark">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-gray-600">
                  {item.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Cómo trabajo */}
      <section className="bg-gray-light py-20 sm:py-28">
        <div className="mx-auto max-w-6xl px-4">
          <div className="text-center">
            <h2 className="text-3xl font-bold text-dark sm:text-4xl">Cómo trabajo</h2>
            <p className="mx-auto mt-4 max-w-2xl text-gray-600">
              Sabes lo que va a pasar en cada momento. Y no pagas nada hasta que tu web está
              terminada.
            </p>
          </div>
          <ol className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {steps.map((step, i) => (
              <li key={step.title} className="rounded-2xl border border-gray-100 bg-white p-6">
                <span className="flex h-10 w-10 items-center justify-center rounded-full bg-primary text-sm font-bold text-white">
                  {i + 1}
                </span>
                <h3 className="mt-4 font-bold text-dark">{step.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-gray-600">{step.desc}</p>
              </li>
            ))}
          </ol>
          <p className="mt-8 text-center text-sm text-gray-600">
            Todos los detalles en las{" "}
            <Link href="/condiciones" className="text-primary underline hover:text-primary-dark">
              condiciones del servicio
            </Link>
            .
          </p>
        </div>
      </section>

      {/* Sobre mí */}
      <section className="bg-white py-20 sm:py-28">
        <div className="mx-auto flex max-w-4xl flex-col items-center gap-8 px-4 text-center sm:flex-row sm:text-left">
          <div
            aria-hidden="true"
            className="flex h-32 w-32 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-primary to-accent text-4xl font-bold text-white shadow-lg"
          >
            ÁR
          </div>
          <div>
            <p className="text-sm font-semibold tracking-widest text-primary uppercase">
              Quién está detrás
            </p>
            <h2 className="mt-2 text-3xl font-bold text-dark">Hola, soy Álvaro Ramírez</h2>
            <p className="mt-4 leading-relaxed text-gray-600">
              Vexel soy yo. Hago webs para negocios que quieren estar bien presentados en
              internet sin complicarse. Trabajo solo, así que hablas siempre conmigo: desde la
              primera llamada hasta que tu web está publicada, y también después, cuando necesitas
              cambiar algo.
            </p>
            <a
              href={WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-6 inline-flex items-center gap-2 rounded-xl bg-[#25D366] px-5 py-3 text-sm font-semibold text-white hover:bg-[#1ebe5b] transition-colors"
            >
              <WhatsAppIcon className="h-5 w-5" />
              Escríbeme por WhatsApp
            </a>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-primary py-16 sm:py-20">
        <div className="mx-auto max-w-4xl px-4 text-center">
          <h2 className="text-3xl font-bold text-white sm:text-4xl">
            ¿Listo para dar el salto digital?
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-blue-100">
            Cuéntame tu idea y te preparo una propuesta personalizada sin
            compromiso.
          </p>
          <div className="mt-10 flex flex-col gap-4 sm:flex-row sm:justify-center">
            <Link
              href="/servicios"
              className="rounded-xl bg-white px-8 py-4 font-semibold text-primary shadow-lg hover:bg-gray-50 transition-colors"
            >
              Ver servicios
            </Link>
            <Link
              href="/contacto"
              className="rounded-xl border-2 border-white/30 px-8 py-4 font-semibold text-white hover:bg-white/10 transition-colors"
            >
              Contactar ahora
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
