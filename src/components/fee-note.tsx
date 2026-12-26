import Link from "next/link";
import { FREE_MAINTENANCE_DAYS, MONTHLY_CHANGES, WITHOUT_FEE } from "@/lib/terms";

// Explains the monthly fee wherever a web price is shown next to an example.
export default function FeeNote() {
  return (
    <>
      <strong>La cuota mensual es opcional.</strong> Si la quieres, cubre alojamiento, certificado
      SSL, actualizaciones de seguridad y hasta {MONTHLY_CHANGES} cambios pequeños al mes; la primera
      se cobra {FREE_MAINTENANCE_DAYS} días después de pagar la web y no hay permanencia.{" "}
      {WITHOUT_FEE}{" "}
      <Link href="/condiciones#mantenimiento" className="text-primary underline hover:text-primary-dark">
        Qué cuenta como cambio pequeño
      </Link>
      .
    </>
  );
}
