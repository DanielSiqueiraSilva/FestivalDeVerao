"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { Icone } from "@/components/ui/Icone";
import { cx } from "@/lib/estilos";
import { participante } from "@/lib/dados";

const links = [
  { href: "/", rotulo: "Início" },
  { href: "/modalidades", rotulo: "Modalidades" },
  { href: "/minha-conta", rotulo: "Minhas inscrições" },
  { href: "/minha-conta/documentos", rotulo: "Documentos" },
];

function ativo(pathname: string, href: string) {
  if (href === "/") return pathname === "/";
  if (href === "/minha-conta") return pathname === "/minha-conta" || pathname.startsWith("/minha-conta/inscricoes");
  return pathname.startsWith(href);
}

export function Cabecalho() {
  const pathname = usePathname();
  const [aberto, setAberto] = useState(false);

  return (
    <header className="sticky top-0 z-40 bg-pink-fundo shadow-[0_2px_0_#231f20]">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-4 sm:h-[72px] sm:px-6">
        <Link href="/" className="flex shrink-0 items-center" aria-label="Festival de Verão Saquarema, início">
          <Image src="/marca/logo-festival.png" alt="" width={900} height={740} priority className="h-11 w-auto sm:h-14" />
        </Link>

        <nav aria-label="Principal" className="hidden items-center gap-1 lg:flex">
          {links.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              className={cx(
                "rounded-full px-4 py-2.5 text-[0.95rem] font-bold text-white transition-colors",
                ativo(pathname, l.href) ? "bg-tinta" : "hover:bg-white/15",
              )}
            >
              {l.rotulo}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <Link
            href="/minha-conta"
            className="hidden items-center gap-2 rounded-full bg-white py-1.5 pl-1.5 pr-4 text-sm font-bold text-tinta sm:flex"
          >
            <span className="titulo flex h-8 w-8 items-center justify-center rounded-full bg-amarelo text-base">M</span>
            {participante.primeiroNome}
          </Link>
          <button
            type="button"
            onClick={() => setAberto((v) => !v)}
            aria-expanded={aberto}
            aria-controls="menu-site"
            aria-label={aberto ? "Fechar menu" : "Abrir menu"}
            className="flex h-11 w-11 items-center justify-center rounded-xl bg-white/15 text-white lg:hidden"
          >
            <Icone nome={aberto ? "fechar" : "menu"} tamanho={24} traco={2.4} />
          </button>
        </div>
      </div>

      {aberto && (
        <nav id="menu-site" aria-label="Principal" className="border-t-2 border-tinta bg-white lg:hidden">
          <ul className="mx-auto flex max-w-6xl flex-col px-4 py-2">
            {links.map((l) => (
              <li key={l.href}>
                <Link
                  href={l.href}
                  onClick={() => setAberto(false)}
                  className={cx(
                    "flex min-h-12 items-center justify-between rounded-xl px-3 text-base font-bold",
                    ativo(pathname, l.href) ? "bg-pink-claro text-pink-profundo" : "text-tinta",
                  )}
                >
                  {l.rotulo}
                  <Icone nome="seta" tamanho={18} />
                </Link>
              </li>
            ))}
            <li className="mt-1 border-t border-linha pt-2">
              <Link href="/entrar" onClick={() => setAberto(false)} className="flex min-h-12 items-center px-3 text-sm font-semibold text-tinta-3">
                Conectado como {participante.nome} · trocar de conta
              </Link>
            </li>
          </ul>
        </nav>
      )}
    </header>
  );
}
