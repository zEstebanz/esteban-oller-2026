"use client"

import { useEffect, useState } from "react"
import { motion } from "framer-motion"
import Link from "next/link"
import { Typewriter } from "react-simple-typewriter"
import Image from "next/image"
import { Github, Linkedin, Mail, Download, ChevronDown, MapPin, Coffee, X } from "lucide-react"
import { Badge } from "@/components/ui/badge"

export default function Hero() {
    const socialLinks = [
        { icon: Github, href: "https://github.com/zEstebanz", label: "GitHub" },
        { icon: Linkedin, href: "https://www.linkedin.com/in/esteban-oller-2b7a5a153/", label: "LinkedIn" },
        { icon: Mail, href: "mailto:estebanoller88@gmail.com", label: "Email" },
    ]

    const technologies = ["Node.js", "Next.js", "VPS", "Linux", "Cybersecurity"]

    const stats = [
        { number: "2+", label: "Años de experiencia" },
        { number: "8+", label: "Proyectos completados" },
        { number: "100%", label: "Dedicación" },
    ]

    // Detectar si la pantalla es móvil
    const [isMobile, setIsMobile] = useState(false)
    // Estado para controlar el modal del PDF
    const [isPdfModalOpen, setIsPdfModalOpen] = useState(false)

    useEffect(() => {
        const handleResize = () => {
            setIsMobile(window.innerWidth < 640)
        }
        handleResize()
        window.addEventListener("resize", handleResize)
        return () => window.removeEventListener("resize", handleResize)
    }, [])

    // Añadir saltos de línea para móviles
    const typewriterWords = isMobile
        ? [
            "Técnico en desarrollo\nde software",
            "Especialista en\nDesarrollo web",
            "Estudiante de\nCiberseguridad",
        ]
        : [
            "Técnico en desarrollo de software",
            "Especialista en Desarrollo web",
            "Estudiante de Ciberseguridad",
        ]

    const openPdfModal = () => {
        setIsPdfModalOpen(true)
        document.body.style.overflow = "hidden" // Bloquear scroll del fondo
    }

    const closePdfModal = () => {
        setIsPdfModalOpen(false)
        document.body.style.overflow = "" // Restaurar scroll
    }

    return (
        <div className="relative isolate overflow-hidden bg-background pt-20 sm:h-screen sm:pt-40">
            {/* Partículas animadas de fondo */}
            <div className="absolute inset-0 overflow-hidden pointer-events-none">
                {[...Array(15)].map((_, i) => (
                    <motion.div
                        key={i}
                        className="absolute w-1 h-1 sm:w-1.5 sm:h-1.5 bg-emerald-500/20 rounded-full"
                        style={{ pointerEvents: "none" }}
                        initial={{
                            x: typeof window !== "undefined" ? Math.random() * window.innerWidth : 0,
                            y: typeof window !== "undefined" ? Math.random() * window.innerHeight : 0,
                        }}
                        animate={{
                            x: typeof window !== "undefined" ? Math.random() * window.innerWidth : 0,
                            y: typeof window !== "undefined" ? Math.random() * window.innerHeight : 0,
                        }}
                        transition={{
                            duration: Math.random() * 10 + 10,
                            repeat: Infinity,
                            repeatType: "reverse",
                        }}
                    />
                ))}
            </div>

            <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 sm:py-16 lg:flex lg:items-center lg:gap-x-8 lg:px-8">
                <div className="mx-auto max-w-2xl lg:mx-0 lg:max-w-6xl lg:flex-shrink-0">
                    {/* Ubicación */}
                    <motion.div
                        className="flex items-center gap-2 text-muted-foreground mb-3 sm:mb-4"
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8 }}
                    >
                        <MapPin className="w-3 h-3 sm:w-4 sm:h-4" />
                        <span className="text-xs sm:text-sm">Argentina, Mendoza</span>
                    </motion.div>

                    {/* Nombre */}
                    <motion.h1
                        className="mt-4 text-2xl sm:text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-bold tracking-tight text-foreground"
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8 }}
                    >
                        <span className="text-gradient bg-gradient-to-r from-emerald-500 to-blue-500 bg-clip-text text-transparent">
                            Esteban Oller
                        </span>
                    </motion.h1>

                    {/* Typewriter */}
                    <motion.p
                        className="mt-3 sm:mt-4 text-lg sm:text-2xl leading-6 sm:leading-8 text-muted-foreground font-hacker whitespace-pre-line"
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8, delay: 0.2 }}
                    >
                        <Typewriter
                            words={typewriterWords}
                            loop={0}
                            cursor
                            cursorStyle="_"
                            typeSpeed={60}
                            deleteSpeed={50}
                            delaySpeed={2000}
                        />
                    </motion.p>

                    {/* Badges de tecnologías */}
                    <motion.div
                        className="mt-4 sm:mt-6 flex flex-wrap gap-1 sm:gap-2"
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8, delay: 0.3 }}
                    >
                        {technologies.map((tech) => (
                            <Badge
                                key={tech}
                                variant="secondary"
                                className="text-xs sm:text-sm bg-emerald-500/10 text-emerald-500 border-emerald-500/20 hover:bg-emerald-500/20 transition-colors"
                            >
                                {tech}
                            </Badge>
                        ))}
                    </motion.div>

                    {/* Estadísticas */}
                    <motion.div
                        className="mt-4 sm:mt-6 grid grid-cols-3 gap-2 sm:gap-4"
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8, delay: 0.35 }}
                    >
                        {stats.map((stat, index) => (
                            <div key={index} className="text-center">
                                <div className="text-lg sm:text-xl font-bold text-emerald-500">{stat.number}</div>
                                <div className="text-xs sm:text-sm text-muted-foreground">{stat.label}</div>
                            </div>
                        ))}
                    </motion.div>

                    {/* Botones */}
                    <motion.div
                        className="mt-4 sm:mt-6 flex flex-col sm:flex-row items-center gap-3 sm:gap-4"
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8, delay: 0.4 }}
                    >
                        <Link
                            href="#experiencia"
                            className="w-full sm:w-auto text-center px-4 sm:px-5 py-2 sm:py-2.5 rounded-full bg-emerald-500 text-white font-semibold transition-all duration-300 hover:bg-emerald-600 focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:ring-opacity-50 hover:scale-105 text-sm sm:text-base"
                            onClick={(e) => {
                                e.preventDefault()
                                const target = document.querySelector("#experiencia")
                                if (target) {
                                    target.scrollIntoView({ behavior: "smooth" })
                                }
                            }}
                        >
                            Mi Experiencia
                        </Link>
                        <button
                            onClick={openPdfModal}
                            className="w-full sm:w-auto text-center flex items-center justify-center gap-2 px-4 sm:px-5 py-2 sm:py-2.5 rounded-full border border-emerald-500/20 text-emerald-500 font-semibold transition-all duration-300 hover:bg-emerald-500/10 hover:scale-105 text-sm sm:text-base"
                        >
                            <Download className="w-3 h-3 sm:w-4 sm:h-4" />
                            Ver CV
                        </button>
                    </motion.div>

                    {/* Enlaces sociales */}
                    <motion.div
                        className="mt-4 sm:mt-6 flex justify-center sm:justify-start items-center gap-3 sm:gap-4"
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8, delay: 0.5 }}
                    >
                        {socialLinks.map((social, index) => (
                            <Link
                                key={index}
                                href={social.href}
                                target="_blank"
                                rel="noopener noreferrer"
                                scroll={false}
                                className="p-2 sm:p-2.5 rounded-full bg-muted hover:bg-emerald-500/10 transition-all duration-300 hover:scale-110 group"
                                aria-label={social.label}
                            >
                                <social.icon className="w-4 h-4 sm:w-5 sm:h-5 text-muted-foreground group-hover:text-emerald-500 transition-colors" />
                            </Link>
                        ))}
                    </motion.div>
                </div>

                {/* Imagen de perfil */}
                <motion.div
                    className="mx-auto mt-8 sm:mt-10 lg:mt-0 flex justify-center"
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.8, delay: 0.6 }}
                >
                    <div className="relative pb-8">
                        <div className="absolute -top-1 -left-1 w-12 h-12 sm:w-16 sm:h-16 bg-emerald-500/10 rounded-full blur-xl pointer-events-none" />
                        <div className="absolute -bottom-1 -right-1 w-16 h-16 sm:w-20 sm:h-20 bg-blue-500/10 rounded-full blur-xl pointer-events-none" />
                        <div className="relative w-[100px] h-[100px] sm:w-[250px] sm:h-[250px] md:w-[300px] md:h-[300px] lg:w-[350px] lg:h-[350px] rounded-full overflow-hidden border-4 border-emerald-500/20 shadow-lg sm:shadow-xl hover:scale-105 transition-transform duration-300">
                            <Image
                                src="/foto-carnet-oller.png"
                                alt="Foto de perfil de Esteban Oller"
                                width={500}
                                height={500}
                                className="w-full h-full object-cover"
                                priority
                            />
                            <div className="absolute inset-0 bg-gradient-to-t from-emerald-500/20 to-transparent opacity-0 hover:opacity-100 transition-opacity duration-300 pointer-events-none" />
                        </div>
                        <motion.div
                            className="absolute -top-1 -right-1 p-1.5 sm:p-2 bg-amber-500 rounded-full shadow-md sm:shadow-lg"
                            animate={{ y: [0, -5, 0] }}
                            transition={{ duration: 2, repeat: Infinity }}
                        >
                            <Coffee className="w-3 h-3 sm:w-4 sm:h-4 text-white" />
                        </motion.div>
                    </div>
                </motion.div>
            </div>

            {/* Modal para el PDF */}
            {isPdfModalOpen && (
                <div
                    className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4"
                    onClick={closePdfModal}
                >
                    <motion.div
                        className="bg-background rounded-2xl shadow-2xl max-w-3xl w-full overflow-y-auto max-h-[90vh] border border-border"
                        initial={{ scale: 0.8, opacity: 0 }}
                        animate={{ scale: 1, opacity: 1 }}
                        exit={{ scale: 0.8, opacity: 0 }}
                        transition={{ duration: 0.3 }}
                        onClick={(e) => e.stopPropagation()}
                    >
                        {/* Modal Header */}
                        <div className="flex items-center justify-between p-4 sm:p-6 bg-background border-b border-border">
                            <h3 className="text-lg sm:text-xl font-bold text-foreground">Currículum Vitae</h3>
                            <button
                                className="p-2 rounded-full hover:bg-muted transition-colors"
                                onClick={closePdfModal}
                            >
                                <X className="w-5 h-5 text-foreground" />
                            </button>
                        </div>
                        {/* Modal Footer */}
                        <div className="flex justify-end gap-4 p-4 sm:p-6 bg-background border-t border-border">
                            <Link
                                href="/doc/Esteban Oller - CV.pdf"
                                download
                                scroll={false}
                                className="flex items-center gap-2 px-4 py-2 rounded-full bg-emerald-500 text-white font-semibold transition-all duration-300 hover:bg-emerald-600 text-sm sm:text-base"
                            >
                                <Download className="w-4 h-4" />
                                Descargar CV
                            </Link>
                        </div>
                        {/* PDF Viewer */}
                        <div className="p-4 sm:p-6">
                            <div className="w-full h-[60vh] sm:h-[70vh] bg-muted rounded-lg overflow-hidden">
                                <embed
                                    src="/doc/Esteban Oller - CV.pdf"
                                    type="application/pdf"
                                    className="w-full h-full"
                                />
                            </div>
                        </div>

                        {/* Modal Footer */}
                        <div className="flex justify-end gap-4 p-4 sm:p-6 bg-background border-t border-border">
                            <Link
                                href="/doc/Esteban Oller - CV.pdf"
                                download
                                scroll={false}
                                className="flex items-center gap-1.5 px-3 py-1.5 sm:px-4 sm:py-2 rounded-full bg-emerald-500 text-white font-semibold transition-all duration-300 hover:bg-emerald-600 text-xs sm:text-base"
                            >
                                <Download className="w-3 h-3 sm:w-4 sm:h-4" />
                                Descargar CV
                            </Link>
                            <button
                                onClick={closePdfModal}
                                className="px-4 py-2 rounded-full border border-border text-foreground hover:bg-muted transition-colors text-sm sm:text-base"
                            >
                                Cerrar
                            </button>
                        </div>
                    </motion.div>
                </div>
            )}

            {/* Indicador de desplazamiento */}
            <motion.div
                className="absolute bottom-6 left-1/2 transform -translate-x-1/2"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.8, delay: 1.2 }}
            >
                <motion.div
                    className="flex flex-col items-center gap-2 text-muted-foreground cursor-pointer hover:text-emerald-500 transition-colors"
                    animate={{ y: [0, 10, 0] }}
                    transition={{ duration: 2, repeat: Number.POSITIVE_INFINITY }}
                >
                    <Link
                        href="#habilidades"
                        onClick={(e) => {
                            e.preventDefault()
                            const target = document.querySelector("#habilidades")
                            if (target) {
                                target.scrollIntoView({ behavior: "smooth" })
                            }
                        }}
                    >
                        <span className="text-xs sm:text-sm">Scroll para explorar</span>
                    </Link>
                    <ChevronDown className="w-4 h-4 sm:w-5 sm:h-5" />
                </motion.div>
            </motion.div>
        </div>
    )
}