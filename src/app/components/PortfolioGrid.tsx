"use client"

import { useState } from "react"
import { motion } from "framer-motion"
import Image, { StaticImageData } from "next/image"
import Link from "next/link"
import { ExternalLink, Calendar, ArrowRight, X } from "lucide-react"
import { Badge } from "@/components/ui/badge"

// Importaciones de imágenes
import mendoplegImg from "../../../public/projects/mendopleg.png"
import ubuntu from "../../../public/projects/ubuntu.png"
import pixelaventure from "../../../public/projects/pixelaventure.gif"
import blog from "../../../public/projects/blog.png"
import Azul from "../../../public/projects/Azul.png"
import BlackSun from "../../../public/projects/blacksun-logo.png"
import AuthPage from "../../../public/projects/auth-page.png"
import EconomicoPet from "../../../public/projects/economicopet.png"

// Definición de la interfaz para los proyectos
interface Project {
  id: number
  title: string
  description: string
  shortDescription: string
  imageUrl: StaticImageData // Cambiado de 'any' a 'StaticImageData'
  category: string
  url: string
  technologies: string[]
  year: string
  status: string
  featured: boolean
}

const projects: Project[] = [
  {
    id: 1,
    title: "AUTH. - Ecommerce",
    description: "Sitio web de comercio electrónico con sistema de autenticación, carrito de compras, facturacion automaticas en arca y pasarela de pago integrada.",
    shortDescription: "Sistema ERP + Ecommerce",
    imageUrl: AuthPage,
    category: "Ecommerce",
    url: "https://authformen.com/",
    technologies: ["Next.js", "Fastify", "VPS", "Prisma", "PostgresSQL"],
    year: "2025 - Actualidad",
    status: "En Producción",
    featured: true,
  },
  {
    id: 2,
    title: "EconomicoPet - Ecommerce",
    description: "Sitio web de comercio electrónico con sistema de autenticación, carrito de compras, facturacion automaticas en arca y pasarela de pago integrada.",
    shortDescription: "Sistema ERP + Ecommerce",
    imageUrl: EconomicoPet,
    category: "Ecommerce",
    url: "https://economicopet.com/",
    technologies: ["Next.js", "Fastify", "VPS", "Prisma", "PostgresSQL"],
    year: "2025 - Actualidad",
    status: "Finalizado",
    featured: true,
  },
  {
    id: 3,
    title: "Industria Mendopleg S.A.",
    description: "Sitio web corporativo para empresa industrial, con diseño elegante y funcionalidades de catálogo de productos interactivo.",
    shortDescription: "Sitio web corporativo industrial",
    imageUrl: mendoplegImg,
    category: "Web Design",
    url: "https://mendopleg.com.ar/",
    technologies: ["HTML", "CSS", "JavaScript", "Responsive Design"],
    year: "2024",
    status: "Completado",
    featured: true,
  },
  {
    id: 4,
    title: "Azul - IA",
    description: "Desarrollando junto al Laboratorio de Polo TIC, una red neuronal meteorológica predictiva para análisis de datos climáticos en tiempo real.",
    shortDescription: "Red Neuronal Meteorológica - Predictiva",
    imageUrl: Azul,
    category: "Inteligencia Artificial",
    url: "https://pixel-arcade-46i4ia5em-zestebanzs-projects.vercel.app/",
    technologies: ["Python", "Numpy", "Pandas", "PostgresSQL"],
    year: "2025 - Actualidad",
    status: "En Desarrollo",
    featured: false,
  },
  {
    id: 5,
    title: "BlackSun - Project",
    description: "Formé parte del equipo BlackSun, un proyecto innovador que busca captar agua de las nubes mediante un globo atmosférico a 8.000 metros de altura. Me desempeñé como desarrollador FullStack, implementando una API RESTful con Node.js, Express y PostgreSQL. Desarrollé un sistema de autenticación con JWT, integración con servicios externos mediante Axios y estructuré el backend aplicando buenas prácticas como arquitectura en capas, middlewares y validaciones. También colaboré en el desarrollo del frontend con React. El trabajo fue realizado en equipo, con control de versiones en GitHub y enfoque en la entrega de un MVP funcional. El proyecto obtuvo el primer puesto a nivel provincial y el octavo lugar a nivel nacional entre 131 propuestas en el Rally Latinoamericano de Innovación 2024, destacándose por su impacto tecnológico y ambiental.",
    shortDescription: "Plataforma web con diseño minimalista",
    imageUrl: BlackSun,
    category: "Proyecto",
    url: "https://black-sun-project.vercel.app/",
    technologies: ["Next.js", "Tailwind CSS", "Vercel"],
    year: "2024",
    status: "Completado",
    featured: false,
  },
  {
    id: 6,
    title: "Blog Personal",
    description: "Blog personal con sistema de gestión de contenido, diseño responsive y optimización SEO para mejorar la visibilidad en buscadores.",
    shortDescription: "Blog personal con CMS integrado",
    imageUrl: blog,
    category: "Web Design",
    url: "https://diario-mk.vercel.app/",
    technologies: ["Next.js", "MDX", "Tailwind CSS", "SEO"],
    year: "2024",
    status: "Completado",
    featured: false,
  },
  {
    id: 7,
    title: "Ubuntu - Móvil",
    description: "Aplicación móvil desarrollada con React.js y Material UI, integrada con APIs REST para gestión de datos en tiempo real.",
    shortDescription: "App móvil con React.js y Material UI",
    imageUrl: ubuntu,
    category: "Mobile",
    url: "https://ubuntu-semillero.vercel.app/",
    technologies: ["React.js", "Material UI", "APIs REST"],
    year: "2024",
    status: "Completado",
    featured: false,
  },
  {
    id: 8,
    title: "PixelAventure - Game",
    description: "Videojuego 2D desarrollado en Unity con mecánicas de plataformas y aventura, disponible en itch.io para jugadores casuales.",
    shortDescription: "Videojuego 2D de plataformas en Unity",
    imageUrl: pixelaventure,
    category: "Unity",
    url: "https://esteban-oller.itch.io/pixel-aventure",
    technologies: ["Unity", "C#", "Game Design", "2D Graphics"],
    year: "2023",
    status: "Completado",
    featured: false,
  },
]

const categories: string[] = ["Todos", ...new Set(projects.map((project) => project.category))]

const categoryColors: { [key: string]: string } = {
  Mobile: "from-blue-500 to-cyan-500",
  "Web Design": "from-purple-500 to-pink-500",
  Unity: "from-orange-500 to-red-500",
  "Inteligencia Artificial": "from-emerald-500 to-teal-500",
  "Proyecto": "from-indigo-500 to-purple-500", // Añadido color para la categoría Proyecto
}

export default function EnhancedPortfolio() {
  const [filter, setFilter] = useState<string>("Todos")
  const [selectedProject, setSelectedProject] = useState<Project | null>(null)

  const filteredProjects = filter === "Todos" ? projects : projects.filter((project) => project.category === filter)
  const featuredProjects = projects.filter((project) => project.featured)

  const openModal = (project: Project) => {
    setSelectedProject(project)
    document.body.style.overflow = "hidden"
  }

  const closeModal = () => {
    setSelectedProject(null)
    document.body.style.overflow = ""
  }

  // Número de WhatsApp
  const whatsappNumber = "+542612528276"
  const whatsappMessage = encodeURIComponent("¡Hola! Me interesa contactarte por un proyecto.")
  const whatsappUrl = `https://wa.me/${whatsappNumber}?text=${whatsappMessage}`

  return (
    <section className="py-12 md:py-20 bg-gradient-to-b from-background to-secondary/20" id="proyectos">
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
              Proyectos
            </span>
          </h2>
          <p className="text-muted-foreground text-sm md:text-base max-w-2xl mx-auto">
            Una selección de proyectos que demuestran mis habilidades en desarrollo de software
          </p>
        </motion.div>

        {/* Featured Projects Stats */}
        <motion.div
          className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6 mb-8 md:mb-12"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          viewport={{ once: true }}
        >
          <div className="text-center p-4 bg-background rounded-xl border border-border">
            <div className="text-xl md:text-2xl font-bold text-emerald-500">{projects.length}</div>
            <div className="text-xs md:text-sm text-muted-foreground">Proyectos</div>
          </div>
          <div className="text-center p-4 bg-background rounded-xl border border-border">
            <div className="text-xl md:text-2xl font-bold text-emerald-500">{featuredProjects.length}</div>
            <div className="text-xs md:text-sm text-muted-foreground">Destacados</div>
          </div>
          <div className="text-center p-4 bg-background rounded-xl border border-border">
            <div className="text-xl md:text-2xl font-bold text-emerald-500">{categories.length - 1}</div>
            <div className="text-xs md:text-sm text-muted-foreground">Categorías</div>
          </div>
          <div className="text-center p-4 bg-background rounded-xl border border-border">
            <div className="text-xl md:text-2xl font-bold text-emerald-500">2025</div>
            <div className="text-xs md:text-sm text-muted-foreground">Último Año</div>
          </div>
        </motion.div>

        {/* Category Filter */}
        <motion.div
          className="flex flex-wrap justify-center gap-2 md:gap-3 mb-8 md:mb-12"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          viewport={{ once: true }}
        >
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => setFilter(category)}
              className={`px-3 py-1.5 md:px-4 md:py-2 rounded-full text-xs md:text-sm font-medium transition-all duration-300 ${filter === category
                ? "bg-emerald-500 text-white shadow-lg scale-105"
                : "bg-secondary text-muted-foreground hover:bg-emerald-500/10 hover:text-emerald-500"
                }`}
            >
              {category}
            </button>
          ))}
        </motion.div>

        {/* Projects Grid */}
        <div
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8 transition-opacity duration-300 ease-in-out"
          style={{ opacity: 1 }}
        >
          {filteredProjects.map((project) => (
            <div
              key={project.id}
              className="group bg-background rounded-2xl shadow-lg overflow-hidden border border-border hover:border-emerald-500/20 transition-all duration-300 hover:shadow-xl cursor-pointer hover:-translate-y-1"
              onClick={() => openModal(project)}
            >
              {/* Project Image */}
              <div className="relative h-48 md:h-56 overflow-hidden">
                <Image
                  src={project.imageUrl}
                  alt={project.title}
                  fill
                  className="object-cover transition-transform duration-500 group-hover:scale-110"
                  priority={project.featured}
                />

                {/* Featured Badge */}
                {project.featured && (
                  <div className="absolute top-3 left-3">
                    <Badge className="bg-emerald-500 text-white border-none">Destacado</Badge>
                  </div>
                )}

                {/* Category Badge */}
                <div className="absolute top-3 right-3">
                  <Badge
                    variant="secondary"
                    className={`bg-gradient-to-r ${categoryColors[project.category] || "from-gray-500 to-gray-600"
                      } text-white border-none`}
                  >
                    {project.category}
                  </Badge>
                </div>
              </div>

              {/* Project Content */}
              <div className="p-6">
                {/* Year and Status */}
                <div className="flex items-center justify-between mb-3">
                  <div className="flex items-center gap-1 text-muted-foreground text-xs">
                    <Calendar className="w-3 h-3" />
                    <span>{project.year}</span>
                  </div>
                  <Badge variant="outline" className="text-xs border-emerald-500/20 text-emerald-500">
                    {project.status}
                  </Badge>
                </div>

                {/* Title */}
                <h3 className="text-lg md:text-xl font-bold text-foreground mb-2 group-hover:text-emerald-500 transition-colors">
                  {project.title}
                </h3>

                {/* Short Description */}
                <p className="text-muted-foreground text-sm mb-4 line-clamp-2">{project.shortDescription}</p>

                {/* Technologies */}
                <div className="flex flex-wrap gap-1.5 mb-4">
                  {project.technologies.slice(0, 3).map((tech) => (
                    <Badge key={tech} variant="outline" className="text-xs border-muted text-muted-foreground">
                      {tech}
                    </Badge>
                  ))}
                  {project.technologies.length > 3 && (
                    <Badge variant="outline" className="text-xs border-muted text-muted-foreground">
                      +{project.technologies.length - 3}
                    </Badge>
                  )}
                </div>

                {/* Project Link */}
                <Link
                  href={project.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  scroll={false}
                  className="inline-flex items-center gap-2 text-emerald-500 hover:text-emerald-600 font-medium text-sm transition-colors group/link"
                  onClick={(e) => e.stopPropagation()}
                >
                  <span>Ver Proyecto</span>
                  <ArrowRight className="w-4 h-4 group-hover/link:translate-x-1 transition-transform" />
                </Link>
              </div>
            </div>
          ))}
        </div>

        {/* Modal */}
        {selectedProject && (
          <div
            className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4"
            onClick={closeModal}
          >
            <motion.div
              className="bg-background rounded-2xl shadow-2xl max-w-lg w-full md:max-w-2xl overflow-hidden border border-border"
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.8, opacity: 0 }}
              transition={{ duration: 0.3 }}
              onClick={(e) => e.stopPropagation()}
            >
              {/* Modal Header (Image) */}
              <div className="relative h-48 md:h-64">
                <Image
                  src={selectedProject.imageUrl}
                  alt={selectedProject.title}
                  fill
                  className="object-cover"
                />
                <button
                  className="absolute top-4 right-4 p-2 bg-background/80 rounded-full hover:bg-background transition-colors"
                  onClick={closeModal}
                >
                  <X className="w-5 h-5 text-foreground" />
                </button>
                {selectedProject.featured && (
                  <div className="absolute top-4 left-4">
                    <Badge className="bg-emerald-500 text-white border-none">Destacado</Badge>
                  </div>
                )}
              </div>

              {/* Modal Content */}
              <div className="p-6 md:p-8 bg-background">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="text-xl md:text-2xl font-bold text-foreground">{selectedProject.title}</h3>
                  <Badge
                    variant="secondary"
                    className={`bg-gradient-to-r ${categoryColors[selectedProject.category] || "from-gray-500 to-gray-600"
                      } text-white border-none`}
                  >
                    {selectedProject.category}
                  </Badge>
                </div>

                <div className="flex items-center gap-1 text-muted-foreground text-sm mb-4">
                  <Calendar className="w-4 h-4" />
                  <span>{selectedProject.year}</span>
                  <span className="mx-2">•</span>
                  <Badge variant="outline" className="text-xs border-emerald-500/20 text-emerald-500">
                    {selectedProject.status}
                  </Badge>
                </div>

                <p className="text-muted-foreground text-sm md:text-base mb-6">{selectedProject.description}</p>

                <div className="mb-6">
                  <h4 className="text-sm font-semibold text-foreground mb-2">Tecnologías</h4>
                  <div className="flex flex-wrap gap-2">
                    {selectedProject.technologies.map((tech) => (
                      <Badge key={tech} variant="outline" className="text-xs border-muted text-muted-foreground">
                        {tech}
                      </Badge>
                    ))}
                  </div>
                </div>

                <Link
                  href={selectedProject.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  scroll={false}
                  className="inline-flex items-center gap-2 bg-emerald-500 text-white px-6 py-2 rounded-full hover:bg-emerald-600 transition-colors font-medium"
                >
                  Ver Proyecto
                  <ExternalLink className="w-4 h-4" />
                </Link>
              </div>
            </motion.div>
          </div>
        )}

        {/* Call to Action */}
        <motion.div
          className="text-center mt-12 md:mt-16"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.8 }}
          viewport={{ once: true }}
        >
          <p className="text-muted-foreground mb-4">¿Interesado en trabajar juntos?</p>
          <Link
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            scroll={false}
            className="inline-flex items-center gap-2 bg-emerald-500 text-white px-6 py-3 rounded-full hover:bg-emerald-600 transition-colors font-medium"
          >
            Contactar
            <ExternalLink className="w-4 h-4" />
          </Link>
        </motion.div>
      </div>
    </section>
  )
}