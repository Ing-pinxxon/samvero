import Link from "next/link";
import { ArrowRight, Truck, ShieldCheck } from "lucide-react";
import ProductImage from "./ProductImage";
import WoodBackdrop from "./brand/WoodBackdrop";

export default function Hero() {
  return (
    <section className="surface-wood relative overflow-hidden">
      <WoodBackdrop />
      <div className="container-page relative grid items-center gap-12 pb-20 pt-16 lg:grid-cols-2 lg:pb-28 lg:pt-24">
        <div className="animate-fade-in">
          <p className="eyebrow flex items-center gap-3 text-brand-200">
            <span className="alpha-bars" aria-hidden>
              <i />
              <i />
              <i />
            </span>
            Tecnología · Hogar · Innovación
          </p>
          <h1 className="mt-5 text-4xl font-semibold leading-[1.05] sm:text-5xl lg:text-6xl">
            Innovación para <span className="text-honey italic">tu día a día</span>.
          </h1>
          <p className="mt-5 max-w-lg text-lg text-brand-100/80">
            Todo lo que necesitas, en un solo lugar. Descubre productos
            seleccionados de tecnología, hogar e iluminación con envíos a todo
            Colombia.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link href="/tienda" className="btn-primary px-6 py-3.5 text-base">
              Comprar ahora <ArrowRight className="h-5 w-5" />
            </Link>
            <Link href="/ofertas" className="btn-ghost px-6 py-3.5 text-base">
              Ver ofertas
            </Link>
          </div>
          <div className="mt-8 flex flex-wrap gap-6 text-sm text-brand-200">
            <span className="flex items-center gap-2">
              <Truck className="h-5 w-5 text-brand-100" /> Envíos a todo Colombia
            </span>
            <span className="flex items-center gap-2">
              <ShieldCheck className="h-5 w-5 text-brand-100" /> Compra 100% segura
            </span>
          </div>
        </div>

        <div className="relative animate-fade-in">
          <div className="frame-warm relative mx-auto aspect-[4/3] w-full max-w-lg">
            <ProductImage
              src="https://images.unsplash.com/photo-1498049794561-7780e7231661?auto=format&fit=crop&w=1000&q=80"
              alt="Productos ALPHA"
              fill
              priority
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="object-cover"
            />
            {/* Velo cálido suave para que la foto se funda con la madera */}
            <div aria-hidden className="absolute inset-0 bg-gradient-to-t from-ink-950/35 via-transparent to-glow/10" />
          </div>
          {/* Estante flotante con luz debajo: firma de la marca */}
          <div aria-hidden className="wood-shelf mx-auto mt-8 w-[86%] max-w-[30rem]" />
        </div>
      </div>
    </section>
  );
}
