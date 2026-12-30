import type { Metadata } from "next";
import Link from "next/link";
import { PLANS, PAINTERS_PRICE, euros } from "@/lib/plans";
import { pageMetadata } from "@/lib/site";
import FeeNote from "@/components/fee-note";
import ExampleCard from "@/components/example-card";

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
    name: "Lindero",
    url: "https://vexel500.netlify.app",
    image: "/ejemplos/lindero.webp",
  },
  {
    sector: "belleza",
    plan: "STARTER",
    name: "Brezo",
    url: "https://vexel-belleza500.netlify.app",
    image: "/ejemplos/brezo.webp",
  },
  {
    sector: "belleza",
    plan: "STARTER",
    name: "Flequi",
    url: "https://magenta-yeot-bfb472.netlify.app",
    image: "/ejemplos/flequi.webp",
  },
  {
    sector: "reformas",
    plan: "PROFESSIONAL",
    name: "Encina Reformas",
    url: "https://vexel800.netlify.app",
    image: "/ejemplos/encina.webp",
  },
  {
    sector: "belleza",
    plan: "PROFESSIONAL",
    name: "Mecha",
    url: "https://vexel-belleza800.netlify.app",
    image: "/ejemplos/mecha.webp",
  },
  {
    sector: "reformas",
    plan: "PREMIUM",
    name: "Estudio Ávila",
    url: "https://vexel1500.netlify.app",
    image: "/ejemplos/avila.webp",
  },
  {
    sector: "pintores",
    plan: "STARTER",
    price: PAINTERS_PRICE,
    name: "Pinturas Ejemplo Madrid",
    url: "https://vexel-pintores.netlify.app",
    image: "/ejemplos/pintores.webp",
  },
  {
    sector: "otros",
    plan: "CUSTOM",
    name: "Aether",
    url: "https://vexel2500.netlify.app",
    image: "/ejemplos/aether.webp",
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
              <div className="mt-8 grid gap-6 lg:grid-cols-3">
                {projects
                  .filter((project) => project.sector === section.id)
                  .map((project) => (
                    <ExampleCard
                      key={project.url}
                      label={PLANS[project.plan].name}
                      name={project.name}
                      url={project.url}
                      image={project.image}
                      price={`${project.plan === "CUSTOM" ? "desde " : ""}${euros(
                        "price" in project ? project.price : PLANS[project.plan].price,
                      )}`}
                      monthly={euros(PLANS[project.plan].monthly)}
                    />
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
