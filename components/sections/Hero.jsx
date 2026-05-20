import Image from "next/image";
import Link from "next/link";
import PrimaryButton from "@/components/ui/PrimaryButton";
import SecundaryButton from "@/components/ui/SecundaryButton";

function Hero() {
  return (
    <section id="hero" className="relative h-screen w-full overflow-hidden">
      <Image
        src="/images/hero-img.jpg"
        alt="Professor com alunos"
        fill
        className="object-cover"
        priority
      />

      <div className="absolute inset-0 bg-linear-to-b from-black via-black/10 to-transparent" />
      <div className="absolute inset-0 bg-linear-to-t from-black via-black/10 to-transparent" />

      <div className="absolute inset-0 flex flex-col items-center justify-center text-center px-4 pt-16">
        <h1 className="flex gap-4 text-4xl md:text-5xl text-white mb-4 font-sans">
          <span>
            Encontre competições. Filiar sua academia. Subir no{" "}
            <span className="text-[#FFB800] font-semibold uppercase transition-[color, box-shadow] duration-300 ease-in-out shadow-[inset_0_0_0_0_#FFB800] hover:shadow-[inset_300px_0_0_0_#FFB800] hover:text-white">
              <Link href="/rankings">ranking.</Link>
            </span>
          </span>
        </h1>

        <p className="text-lg md:text-xl text-gray-300">
          O BJJ Go reúne eventos, filiações e rankings do Jiu-Jitsu brasileiro
          para atletas e academias.
        </p>

        <div className="flex gap-15 mt-10">
          <PrimaryButton>
            <Link href="/events">Ver Eventos</Link>
          </PrimaryButton>
          <SecundaryButton>
            <Link href="/affiliations">Filiar Academia</Link>
          </SecundaryButton>
        </div>
      </div>

      <div className="absolute bottom-8 left-1/2 text-white z-10 animate-bounce">
        <svg
          xmlns="http://www.w3.org/2000/svg"
          fill="none"
          viewBox="0 0 24 24"
          strokeWidth={1.5}
          stroke="currentColor"
          className="size-6"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M19.5 13.5 12 21m0 0-7.5-7.5M12 21V3"
          />
        </svg>
      </div>
    </section>
  );
}

export default Hero;