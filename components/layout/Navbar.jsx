"use client"; // Next.js: esse componente roda no navegador (precisa de interatividade)

import HamburgerIcon from "@/components/ui/HamburgerIcon"; // o botão que você separou
import { useState, useEffect } from "react"; // hook que cria a "trava" (open/fechado)
import Image from "next/image";   // componente otimizado de imagem do Next.js
import Link from "next/link";     // componente de navegação do Next.js

function Navbar() {

  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 80);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Cria a trava. "open" é o valor atual (true/false), "setOpen" é a função que muda ele
  const [open, setOpen] = useState(false); // começa fechado

  return (
    <header
      className={`fixed top-0 w-full z-50 transition-all duration-300 flex-between      ${
        scrolled
          ? "bg-nav shadow-md border-b border-white"
          : "bg-transparent text-white border-none"
      }`}
    >

      {/* ===== LOGO ===== */}
      <div id="image-container" className="flex items-center lg:mx-60">
        <a href="#hero">
          <Image src="/images/logo-default-removebg.png" alt="Logo" width={140} height={100} />
        </a>
      </div>

      {/* ===== BOTÃO HAMBÚRGUER =====
          Recebe duas props:
          - open: pra saber qual ícone mostrar (☰ ou ✕)
          - onClick: função que inverte a trava (!open = oposto do valor atual) */}
      <HamburgerIcon open={open} onClick={() => setOpen(!open)} />

      {/* ===== LINKS DESKTOP =====
          "hidden" = escondido por padrão (mobile)
          "md:flex" = vira flex a partir de 768px (desktop)
          Ou seja: invisível no mobile, visível no desktop */}
      <ul className="hidden md:flex gap-5 font-semibold mx-10 lg:mx-auto">
        <li className="transition-[color, box-shadow] duration-300 ease-in-out shadow-[inset_0_0_0_0_#FFB800] hover:shadow-[inset_50px_0_0_0_#FFB800] hover:text-black"><Link href="/">Início</Link></li>
        <li className="transition-[color, box-shadow] duration-300 ease-in-out shadow-[inset_0_0_0_0_#FFB800] hover:shadow-[inset_70px_0_0_0_#FFB800] hover:text-black" ><Link href="/events">Eventos</Link></li>
        <li className="transition-[color, box-shadow] duration-300 ease-in-out shadow-[inset_0_0_0_0_#FFB800] hover:shadow-[inset_100px_0_0_0_#FFB800] hover:text-black" ><Link href="/affiliations">Filiações</Link></li>
        <li className="transition-[color, box-shadow] duration-300 ease-in-out shadow-[inset_0_0_0_0_#FFB800] hover:shadow-[inset_100px_0_0_0_#FFB800] hover:text-black" ><Link href="/rankings">Rankings</Link></li>
        <li className="transition-[color, box-shadow] duration-300 ease-in-out shadow-[inset_0_0_0_0_#FFB800] hover:shadow-[inset_100px_0_0_0_#FFB800] hover:text-black" ><Link href="/contact">Contato</Link></li>
        <li className="transition-[color, box-shadow] duration-300 ease-in-out shadow-[inset_0_0_0_0_#FFB800] hover:shadow-[inset_50px_0_0_0_#FFB800] hover:text-black" ><Link href="/about">Sobre</Link></li>
        <li className="transition-[color, box-shadow] duration-300 ease-in-out shadow-[inset_0_0_0_0_#FFB800] hover:shadow-[inset_50px_0_0_0_#FFB800] hover:text-black" ><Link href="/login">Login</Link></li>
      </ul>

      {/* ===== MENU MOBILE =====
          "open &&" = só renderiza esse bloco se open for true
          Quando open é false, esse trecho nem existe na tela */}
      {open && (
        <ul className="
          md:hidden          // some no desktop (só pro mobile)
          absolute           // sai do fluxo normal e flutua sobre o conteúdo
          top-16             // fica logo abaixo da navbar (64px do topo)
          left-0             // começa na borda esquerda
          w-full             // ocupa a largura toda da tela
          bg-nav             // mesma cor de fundo da navbar
          flex flex-col      // links empilhados verticalmente
          gap-4              // espaço entre os links
          font-semibold p-6  // estilo dos textos e padding interno
        ">
          {/* Cada link fecha o menu ao ser clicado (onClick={() => setOpen(false)})
              Sem isso o menu ficaria aberto mesmo depois de navegar */}
          <li><Link href="/" onClick={() => setOpen(false)}>Início</Link></li>
          <li><Link href="/events" onClick={() => setOpen(false)}>Eventos</Link></li>
          <li><Link href="/affiliations" onClick={() => setOpen(false)}>Filiações</Link></li>
          <li><Link href="/rankings" onClick={() => setOpen(false)}>Rankings</Link></li>
          <li><Link href="/contact" onClick={() => setOpen(false)}>Contato</Link></li>
          <li><Link href="/about" onClick={() => setOpen(false)}>Sobre</Link></li>
          <li><Link href="/login" onClick={() => setOpen(false)}>Login</Link></li>
        </ul>
      )}

    </header>
  );
}

export default Navbar; // exporta pra poder importar em outros arquivos