"use client"

import Link from "next/link"
import { PiCertificate } from "react-icons/pi";
import { MdOutlineContactMail } from "react-icons/md";
import { AiOutlineFundProjectionScreen } from "react-icons/ai";
import { MdOutlineWorkOutline } from "react-icons/md";

interface NavItem {
  name: string
  href: string
  icon: React.ComponentType<{ className?: string }>
}

const navItems: NavItem[] = [
  {
    name: "Experiencia",
    href: "#experiencia",
    icon: MdOutlineWorkOutline,
  },
  {
    name: "Mis Proyectos",
    href: "#proyectos",
    icon: AiOutlineFundProjectionScreen,
  },
  {
    name: "Mis Certificaciones",
    href: "#certificaciones",
    icon: PiCertificate,
  },
  {
    name: "Contacto",
    href: "#contacto",
    icon: MdOutlineContactMail,
  },
]

export default function Footer() {
  return (
    <footer className="bg-gradient-to-t from-secondary/20 to-background border-t border-border">
      <div className="mx-auto max-w-7xl px-6 py-12 sm:py-16 lg:px-8">
        {/* Navigation Links */}
        <nav
          className="flex flex-wrap justify-center gap-4 sm:gap-6 md:gap-8 mb-8"
          aria-label="Footer"
        >
          {navItems.map((item) => (
            <div key={item.name} className="group">
              <Link
                href={item.href}
                scroll={false}
                className="flex items-center gap-2 text-sm md:text-base text-muted-foreground hover:text-emerald-500 transition-colors duration-300"
              >
                <item.icon className="w-4 h-4 md:w-5 md:h-5 group-hover:text-emerald-500 transition-colors" />
                <span>{item.name}</span>
              </Link>
            </div>
          ))}
        </nav>

        {/* Copyright */}
        <p className="text-center text-sm md:text-base text-muted-foreground">
          Diseñado y desarrollado con ❤️ por{" "}
          <Link
            href="/"
            rel="noopener noreferrer"
            className="text-emerald-500 hover:text-emerald-600 transition-colors"
          >
            Esteban
          </Link>
          . © {new Date().getFullYear()} Todos los derechos reservados.
        </p>
      </div>
    </footer>
  )
}