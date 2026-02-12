"use client"

import { motion } from "framer-motion"
import Link from "next/link"
import { Github, Linkedin, MessageCircle } from "lucide-react"

// Definición de la interfaz para las redes sociales
interface SocialLink {
    id: number
    name: string
    url: string
    icon: React.ComponentType<{ className?: string }>
}

const socialLinks: SocialLink[] = [
    {
        id: 1,
        name: "GitHub",
        url: "https://github.com/your-username",
        icon: Github,
    },
    {
        id: 2,
        name: "LinkedIn",
        url: "https://linkedin.com/in/your-username",
        icon: Linkedin,
    }
]

export default function ContactSection() {
    // Número de WhatsApp (reemplaza con el tuyo, formato internacional sin espacios ni guiones)
    const whatsappNumber = "+542612528276"
    const whatsappMessage = encodeURIComponent("¡Hola! Me interesa contactarte por un proyecto.")
    const whatsappUrl = `https://wa.me/${whatsappNumber}?text=${whatsappMessage}`

    return (
        <section className="py-12 md:py-20 bg-gradient-to-b from-background to-secondary/20" id="contacto">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                {/* Header */}
                <motion.div
                    className="text-center mb-12 md:mb-16"
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6 }}
                    viewport={{ once: true }}
                >
                    <h2 className="text-2xl md:text-3xl lg:text-4xl font-bold text-foreground mb-4">
                        Mis{" "}
                        <span className="text-gradient bg-gradient-to-r from-emerald-500 to-blue-500 bg-clip-text text-transparent">
                            Contactos
                        </span>
                    </h2>
                    <p className="text-muted-foreground text-sm md:text-base max-w-2xl mx-auto">
                        Conéctate conmigo a través de mis redes sociales o envíame un mensaje directo por WhatsApp.
                    </p>
                </motion.div>

                {/* Social Links and WhatsApp Button */}
                <motion.div
                    className="flex flex-col items-center gap-6 md:gap-8"
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, delay: 0.2 }}
                    viewport={{ once: true }}
                >
                    {/* Social Links */}
                    <div className="flex flex-wrap justify-center gap-4 md:gap-6">
                        {socialLinks.map((social) => (
                            <Link
                                key={social.id}
                                href={social.url}
                                target="_blank"
                                rel="noopener noreferrer"
                                scroll={false}
                                className="group flex items-center gap-2 px-4 py-2 bg-background rounded-full border border-border hover:border-emerald-500/20 hover:bg-emerald-500/10 transition-all duration-300"
                            >
                                <social.icon className="w-5 h-5 text-muted-foreground group-hover:text-emerald-500 transition-colors" />
                                <span className="text-sm md:text-base text-foreground group-hover:text-emerald-500 transition-colors">
                                    {social.name}
                                </span>
                            </Link>
                        ))}
                    </div>

                    {/* WhatsApp Button */}
                    <Link
                        href={whatsappUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        scroll={false}
                        className="inline-flex items-center gap-2 bg-emerald-500 text-white px-6 py-3 rounded-full hover:bg-emerald-600 transition-colors font-medium text-sm md:text-base"
                    >
                        <MessageCircle className="w-5 h-5" />
                        <span>Contáctame por WhatsApp</span>
                    </Link>
                </motion.div>
            </div>
        </section>
    )
}