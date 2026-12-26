import Link from "next/link";
import { FREE_MAINTENANCE_DAYS, MONTHLY_CHANGES } from "@/lib/terms";

// Explains the monthly fee wherever a web price is shown next to an example.
export default function FeeNote() {
  return (
    <>
      La cuota mensual cubre alojamiento, certificado SSL, actualizaciones de seguridad y hasta{" "}
      {MONTHLY_CHANGES} cambios pequeños al mes. La primera se cobra {FREE_MAINTENANCE_DAYS} días
      después de pagar la web y no hay permanencia.{" "}
      <Link href="/condiciones#mantenimiento" className="text-primary underline hover:text-primary-dark">
        Qué cuenta como cambio pequeño
      </Link>
      .
    </>
  );
}
