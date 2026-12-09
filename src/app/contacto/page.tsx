import type { Metadata } from "next";
import ContactPage from "./contact-page";
import { pageMetadata } from "@/lib/site";

export const metadata: Metadata = pageMetadata({
  title: "Contacto: pide tu boceto de web gratis",
  description:
    "Cuéntame qué necesita tu negocio y te preparo un boceto sin compromiso. Escríbeme por WhatsApp, llámame o deja tus datos y te contesto en menos de 24 horas laborables.",
  path: "/contacto",
});

export default function Contacto() {
  return <ContactPage />;
}
