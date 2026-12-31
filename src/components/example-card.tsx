import Image from "next/image";

// La tarjeta de una web de ejemplo. Se usa en el inicio y en /portfolio.
export default function ExampleCard({
  label,
  name,
  url,
  image,
  price,
  monthly,
}: {
  label: string;
  name: string;
  url: string;
  image: string;
  price: string;
  monthly: string;
}) {
  return (
    <a
      href={url}
      target="_blank"
      rel="noopener noreferrer"
      className="group overflow-hidden rounded-2xl border border-gray-200 bg-white transition-shadow hover:shadow-xl"
    >
      <Image
        src={image}
        alt={`Portada de la web de ejemplo ${name}`}
        width={800}
        height={500}
        sizes="(min-width: 1024px) 360px, 100vw"
        className="h-auto w-full border-b border-gray-100"
      />
      <div className="p-5">
        <p className="text-xs font-semibold tracking-widest text-primary uppercase">{label}</p>
        <h3 className="mt-1 text-lg font-bold text-dark">{name}</h3>
        <p className="mt-1 text-sm text-gray-500">
          <span className="font-semibold text-dark">{price}</span> + {monthly}/mes opcional · IVA incluido
        </p>
        <p className="mt-2 text-sm font-medium text-primary group-hover:text-primary-dark">
          Ver en vivo →
        </p>
      </div>
    </a>
  );
}
