"use client"

import type React from "react"

import { useState, useEffect } from "react"
import Link from "next/link"
import { useTheme } from "next-themes"
import { Menu, X, Sun, Moon } from "lucide-react"

import { PiCertificate } from "react-icons/pi";
import { MdOutlineContactMail } from "react-icons/md";
import { AiOutlineFundProjectionScreen } from "react-icons/ai";
import { MdOutlineWorkOutline } from "react-icons/md";

// Define the navigation items with icons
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

export default function Header() {
  const [mounted, setMounted] = useState(false)
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const { theme, setTheme } = useTheme()

  // Avoid incorrect hydration on server
  useEffect(() => {
    setMounted(true)
  }, [])

  // Handle scroll to change header appearance
  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50)
    }
    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  // Close mobile menu when resizing to desktop
  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth >= 1024) {
        setIsMenuOpen(false)
      }
    }

    window.addEventListener("resize", handleResize)
    return () => window.removeEventListener("resize", handleResize)
  }, [])

  if (!mounted) {
    return null // Or a placeholder/skeleton
  }

  const scrollToSection = (href: string) => {
    const element = document.querySelector(href)
    if (element) {
      element.scrollIntoView({ behavior: "smooth" })
    }
    setIsMenuOpen(false)
  }

  // Determine text color based on scroll position and theme
  const textColor = scrolled ? "text-foreground" : theme === "dark" ? "text-white" : "text-foreground"

  const hoverTextColor = scrolled
    ? "hover:text-primary"
    : theme === "dark"
      ? "hover:text-gray-300"
      : "hover:text-primary"

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${scrolled ? "bg-background/95 backdrop-blur-md shadow-lg" : "bg-transparent"
        }`}
    >
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <div className="flex items-center space-x-2">
            <Link href="/" className="-m-1.5 p-1.5">
              <span className="sr-only">Esteban Oller</span>
              {/* <img
                className="h-8 w-auto"
                src="/tu-logo.png" // Change to your path
                alt="Esteban Oller_"
              /> */}
              <span className={`font-bold text-lg transition-colors ${textColor}`}>Esteban Oller_</span>
            </Link>
          </div>

          {/* Desktop Menu */}
          <div className="hidden lg:flex items-center space-x-8">
            {navItems.map((item) => (
              <button
                key={item.name}
                onClick={() => scrollToSection(item.href)}
                className={`text-sm font-medium transition-colors ${textColor} ${hoverTextColor}`}
              >
                {item.name}
              </button>
            ))}

            {/* Theme toggle for desktop */}
            <button
              onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
              className={`p-2 rounded-full transition-colors ${scrolled ? "bg-primary/10 text-primary hover:bg-primary/20" : "text-foreground hover:bg-background/10"
                }`}
              aria-label="Toggle dark mode"
            >
              {theme === "dark" ? <Sun className="h-5 w-5" /> : <Moon className="h-5 w-5" />}
            </button>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className={`lg:hidden p-2 rounded-md transition-colors ${scrolled ? "text-foreground hover:bg-gray-100" : "text-foreground hover:bg-white/10"
              }`}
          >
            {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {/* Mobile Menu */}
        <div
          className={`lg:hidden transition-all duration-300 overflow-hidden ${isMenuOpen ? "max-h-96 opacity-100" : "max-h-0 opacity-0"
            }`}
        >
          <div className="py-4 space-y-2 bg-background/95 backdrop-blur-md rounded-lg mt-2 shadow-lg">
            {navItems.map((item) => {
              const Icon = item.icon
              return (
                <button
                  key={item.name}
                  onClick={() => scrollToSection(item.href)}
                  className="flex items-center space-x-3 w-full px-4 py-3 text-left text-foreground hover:bg-gray-100 hover:text-primary transition-colors"
                >
                  <Icon className="w-5 h-5" />
                  <span>{item.name}</span>
                </button>
              )
            })}

            {/* Theme toggle for mobile */}
            <button
              onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
              className="flex items-center space-x-3 w-full px-4 py-3 text-left text-foreground hover:bg-gray-100 hover:text-primary transition-colors"
            >
              {theme === "dark" ? (
                <>
                  <Sun className="w-5 h-5" />
                  <span>Modo claro</span>
                </>
              ) : (
                <>
                  <Moon className="w-5 h-5" />
                  <span>Modo oscuro</span>
                </>
              )}
            </button>
          </div>
        </div>
      </div>
    </nav>
  )
}
