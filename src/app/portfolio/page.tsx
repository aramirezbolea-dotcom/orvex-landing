import type { Metadata } from "next";
import Link from "next/link";
import { PLANS, PAINTERS_PRICE, euros } from "@/lib/plans";
import { pageMetadata } from "@/lib/site";
import FeeNote from "@/components/fee-note";

export const metadata: Metadata = pageMetadata({
  title: "Ejemplos de webs para negocios: landing, web corporativa y tienda",
  description:
    "Webs de ejemplo de cada plan, desde una landing page de una sola página hasta una web con tienda online o un desarrollo completo a medida. Míralas en vivo antes de decidir.",
  path: "/portfolio",
});

const projects = [
  {
    sector: "reformas",
    plan: "STARTER",
    title: "Lindero — Landing de un estudio de reformas",
    description:
      "Landing de una sola página para un estudio de reformas en Madrid, con cinco secciones: portada con cifras, servicios con precios, obras, cómo trabajan y contacto con formulario, mapa y botón de WhatsApp. El sistema de reservas se puede añadir como extra, desde 50€.",
    url: "https://vexel500.netlify.app",
    tags: ["Landing page", "Responsive", "WhatsApp y mapa", "Reservas como extra"],
  },
  {
    sector: "belleza",
    plan: "STARTER",
    title: "Brezo — Landing de una peluquería",
    description:
      "Landing de una sola página para una peluquería, barbería y estética en Madrid: carta de precios por categorías, trabajos recientes, horario, cómo llegar y cita por WhatsApp con un toque. Pensada para negocios que hoy se mueven por Instagram y quieren aparecer en Google.",
    url: "https://vexel-belleza500.netlify.app",
    tags: ["Landing page", "Responsive", "Carta de precios", "Cita por WhatsApp"],
  },
  {
    sector: "belleza",
    plan: "STARTER",
    title: "Flequi — Landing de una peluquería y barbería joven",
    description:
      "Landing de una sola página con estética callejera para una peluquería y barbería que quiere llegar a gente joven: portada con fotos de sus trabajos, precios a la vista, horario, cómo llegar y cita por WhatsApp. Pensada para quien se mueve por Instagram y TikTok.",
    url: "https://magenta-yeot-bfb472.netlify.app",
    tags: ["Landing page", "Responsive", "Estilo joven", "Cita por WhatsApp"],
  },
  {
    sector: "reformas",
    plan: "PROFESSIONAL",
    title: "Encina Reformas — Web de una empresa de barrio",
    description:
      "Web completa para una empresa de reformas: calculadora de precio orientativo, servicios con lista de precios, obras contadas con el encargo y el resultado, quiénes somos, un blog con artículos pensados para Google y el sistema de reservas incluido: el cliente elige qué quiere reformar, el día y la hora.",
    url: "https://vexel800.netlify.app",
    tags: ["Multipágina", "Reservas incluidas", "Calculadora de precio", "Blog", "SEO"],
  },
  {
    sector: "belleza",
    plan: "PROFESSIONAL",
    title: "Mecha — Web de una peluquería con reserva online",
    description:
      "Web de varias páginas para una peluquería y barbería: servicios con precios, galería, equipo, blog y reserva online incluida. El cliente elige servicio, profesional, día y hora.",
    url: "https://vexel-belleza800.netlify.app",
    tags: ["Multipágina", "Reserva online", "Equipo y galería", "Blog", "SEO"],
  },
  {
    sector: "reformas",
    plan: "PREMIUM",
    title: "Estudio Ávila — Arquitectura e interiorismo",
    description:
      "Web de autor para un estudio de arquitectura en Madrid: una página por servicio, fichas detalladas de proyectos, equipo, blog y una tienda online con carrito y pedido de ejemplo.",
    url: "https://vexel1500.netlify.app",
    tags: ["Diseño premium", "Tienda online", "Blog"],
  },
  {
    sector: "pintores",
    plan: "STARTER",
    price: PAINTERS_PRICE,
    title: "Pinturas Ejemplo Madrid — Landing de pintores",
    description:
      "Landing de una sola página para pintores de viviendas. En la portada, el visitante elige un color y ve cómo se pinta la pared; ese color va incluido en su mensaje de WhatsApp. También tiene servicios, fotos de antes y después para comparar, zonas de trabajo, opiniones y contacto.",
    url: "https://vexel-pintores.netlify.app",
    tags: ["Landing page", "Responsive", "Prueba de colores", "Antes y después", "WhatsApp"],
  },
  {
    sector: "otros",
    plan: "CUSTOM",
    title: "Aether — Plataforma de gestión empresarial",
    description:
      "Web de producto para un software de gestión: CRM, analítica, automatización, tienda con checkout, dashboard, portal de clientes, casos de estudio y precios.",
    url: "https://vexel2500.netlify.app",
    tags: ["SaaS", "Dashboard", "E-commerce", "Portal de clientes"],
  },
] as const;

const sections = [
  {
    id: "reformas",
    title: "Reformas, arquitectura e interiorismo",
    text: "Webs para empresas de reformas, estudios de interiorismo y arquitectura.",
  },
  {
    id: "belleza",
    title: "Peluquerías y belleza",
    text: "Webs para peluquerías, barberías y centros de estética, con carta de precios y cita por WhatsApp o reserva online.",
  },
  {
    id: "pintores",
    title: "Pintores",
    text: "Webs para pintores de viviendas y fachadas, pensadas para que el cliente pida presupuesto por WhatsApp.",
  },
  {
    id: "otros",
    title: "Otros sectores",
    text: "Un ejemplo de desarrollo a medida, para negocios con necesidades más complejas.",
  },
] as const;

export default function Portfolio() {
  return (
    <>
      <section className="bg-gradient-to-b from-gray-light to-white py-20 sm:py-28">
        <div className="mx-auto max-w-6xl px-4">
          <div className="text-center">
            <p className="text-sm font-semibold tracking-widest text-primary uppercase">
              Ejemplos para cada plan
            </p>
            <h1 className="mt-3 text-3xl font-bold text-dark sm:text-4xl lg:text-5xl">
              Webs y diseños
            </h1>
            <p className="mx-auto mt-4 max-w-2xl text-gray-600">
              He hecho webs de ejemplo de cada plan, con negocios
              inventados, para que veas qué recibes en cada uno. Pronto
              estarán aquí las webs de mis primeros clientes.
            </p>
            <p className="mx-auto mt-4 max-w-2xl text-sm text-gray-600">
              <FeeNote /> El primer mes es gratis.
            </p>
          </div>

          {sections.map((section) => (
            <div key={section.id} id={section.id} className="mt-16 scroll-mt-28">
              <h2 className="text-2xl font-bold text-dark sm:text-3xl">{section.title}</h2>
              <p className="mt-2 max-w-2xl text-gray-600">{section.text}</p>
              <div className="mt-8 grid gap-8 lg:grid-cols-2">
            {projects.filter((project) => project.sector === section.id).map((project) => (
              <div
                key={project.url}
                className="group overflow-hidden rounded-2xl border border-gray-200 bg-white transition-shadow hover:shadow-xl"
              >
                {/* Preview bar */}
                <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-2 border-b border-gray-100 bg-gray-light px-6 py-4">
                  <div className="flex items-center gap-3">
                    <span className="inline-flex rounded-lg bg-primary/10 px-3 py-1 text-xs font-bold text-primary">
                      {PLANS[project.plan].name}
                    </span>
                    <span className="text-sm text-dark">
                      <span className="font-semibold">
                        {project.plan === "CUSTOM" && <span className="mr-1 font-normal text-gray-500">desde</span>}
                        {euros("price" in project ? project.price : PLANS[project.plan].price)}
                      </span>
                      <span className="text-gray-500"> + {euros(PLANS[project.plan].monthly)}/mes opcional</span>
                    </span>
                  </div>
                  <a
                    href={project.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-1.5 text-sm font-medium text-primary hover:text-primary-dark transition-colors"
                  >
                    Ver en vivo
                    <svg
                      className="h-4 w-4"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth={2}
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        d="M13.5 6H5.25A2.25 2.25 0 003 8.25v10.5A2.25 2.25 0 005.25 21h10.5A2.25 2.25 0 0018 18.75V10.5m-10.5 6L21 3m0 0h-5.25M21 3v5.25"
                      />
                    </svg>
                  </a>
                </div>

                {/* Content */}
                <div className="p-6">
                  <h3 className="text-xl font-bold text-dark">
                    {project.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-gray-600">
                    {project.description}
                  </p>
                  <div className="mt-4 flex flex-wrap gap-2">
                    {project.tags.map((tag) => (
                      <span
                        key={tag}
                        className="rounded-full bg-gray-100 px-3 py-1 text-xs font-medium text-gray-600"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="bg-primary py-16">
        <div className="mx-auto max-w-4xl px-4 text-center">
          <h2 className="text-2xl font-bold text-white sm:text-3xl">
            ¿Te gusta lo que ves?
          </h2>
          <p className="mx-auto mt-3 max-w-lg text-blue-100">
            Cada proyecto empieza con una conversación. Cuéntame tu idea y
            la hacemos realidad juntos.
          </p>
          <Link
            href="/contacto"
            className="mt-8 inline-block rounded-xl bg-white px-8 py-4 font-semibold text-primary hover:bg-gray-50 transition-colors"
          >
            Empezar mi proyecto
          </Link>
        </div>
      </section>
    </>
  );
}
