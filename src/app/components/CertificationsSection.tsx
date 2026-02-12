"use client"

import { useState } from "react"
import { motion } from "framer-motion"
import Image, { StaticImageData } from "next/image"
import Link from "next/link"
import { ExternalLink, Calendar, Award, Building2, CheckCircle, X } from "lucide-react"
import { Badge } from "@/components/ui/badge"

// Importar imágenes de certificados
import backendDev from "../../../public/cert/Back End Development and APIs.png"
import ResponsiveWebDesign from "../../../public/cert/Responsive Web Design.png"
import Hacking from "../../../public/cert/UC-0f08c198-6283-42a6-8ac3-35cc705e6497.jpg"
import Hacking2 from "../../../public/cert/UC-8a708f48-5c43-4386-8500-4d49377b8aea.jpg"
import AWS from "../../../public/cert/UC-6a63f69b-53dd-4564-b178-e4c1a7fb0ce3.jpg"
import Docker from "../../../public/cert/UC-f5f89dc2-924c-4760-9868-7750b2a41a47.jpg"

// Definición de la interfaz para las certificaciones
interface Certification {
  id: number
  title: string
  institution: string
  description: string
  imageUrl: StaticImageData // Cambiado de 'any' a 'StaticImageData'
  category: string
  date: string
  validationUrl: string
  skills: string[]
  verified: boolean
}

const certifications: Certification[] = [
  {
    id: 1,
    title: "Back End Development and APIs",
    institution: "freeCodeCamp",
    description: "Certificación en desarrollo de back-end y APIs, cubriendo Node.js, Express, y bases de datos como MongoDB, con enfoque en la creación de servicios RESTful.",
    imageUrl: backendDev,
    category: "BackEnd",
    date: "2024",
    validationUrl: "https://www.freecodecamp.org/certification/your-username/back-end-development-and-apis",
    skills: ["Node.js", "Express", "MongoDB", "REST APIs"],
    verified: true,
  },
  {
    id: 2,
    title: "Como iniciarse en hacking y ciberseguridad",
    institution: "Udemy",
    description: "Curso introductorio sobre hacking ético y ciberseguridad, cubriendo técnicas básicas de pentesting, análisis de vulnerabilidades y protección de sistemas.",
    imageUrl: Hacking,
    category: "Cybersecurity",
    date: "2025",
    validationUrl: "https://www.udemy.com/certificate/UC-0f08c198-6283-42a6-8ac3-35cc705e6497/",
    skills: ["Pentesting", "Cybersecurity", "Network Security"],
    verified: true,
  },
  {
    id: 3,
    title: "Hacking Ético, protección y penetración de redes",
    institution: "Udemy",
    description: "Curso avanzado de hacking ético, enfocado en la protección y penetración de redes, con técnicas de explotación, mitigación de riesgos y herramientas como Metasploit.",
    imageUrl: Hacking2,
    category: "Cybersecurity",
    date: "2024",
    validationUrl: "https://www.udemy.com/certificate/UC-8a708f48-5c43-4386-8500-4d49377b8aea/",
    skills: ["Ethical Hacking", "Metasploit", "Network Penetration"],
    verified: true,
  },
  {
    id: 4,
    title: "Despliegue de Proyecto de Node.js en Amazon Web Services AWS",
    institution: "Udemy",
    description: "Certificación en despliegue de aplicaciones Node.js en AWS, cubriendo servicios como EC2, S3, y RDS, con énfasis en escalabilidad y seguridad.",
    imageUrl: AWS,
    category: "Cloud Computing",
    date: "2025",
    validationUrl: "https://www.udemy.com/certificate/UC-6a63f69b-53dd-4564-b178-e4c1a7fb0ce3/",
    skills: ["AWS", "Node.js", "EC2", "S3"],
    verified: true,
  },
  {
    id: 5,
    title: "Docker para desarrolladores",
    institution: "Udemy",
    description: "Curso sobre el uso de Docker para desarrolladores, incluyendo la creación de contenedores, orquestación con Docker Compose, y despliegue en entornos de producción.",
    imageUrl: Docker,
    category: "Cloud Computing",
    date: "2024",
    validationUrl: "https://www.udemy.com/certificate/UC-f5f89dc2-924c-4760-9868-7750b2a41a47/",
    skills: ["Docker", "Docker Compose", "Containerization"],
    verified: true,
  },
  {
    id: 6,
    title: "Responsive Web Design",
    institution: "freeCodeCamp",
    description: "Certificación en diseño web responsivo, abarcando HTML, CSS, y técnicas para crear sitios web adaptables a diferentes dispositivos.",
    imageUrl: ResponsiveWebDesign,
    category: "FrontEnd",
    date: "2022",
    validationUrl: "https://www.freecodecamp.org/certification/your-username/responsive-web-design",
    skills: ["HTML", "CSS", "Responsive Design"],
    verified: true,
  },
]

const categories: string[] = [
  "Todos",
  "BackEnd",
  "Cybersecurity",
  "FrontEnd",
  "Cloud Computing",
]

export default function CertificationsSection() {
  const [selectedCategory, setSelectedCategory] = useState<string>("Todos")
  const [selectedCertification, setSelectedCertification] = useState<Certification | null>(null)

  const filteredCertifications =
    selectedCategory === "Todos" ? certifications : certifications.filter((cert) => cert.category === selectedCategory)

  const openModal = (cert: Certification) => {
    setSelectedCertification(cert)
    document.body.style.overflow = "hidden"
  }

  const closeModal = () => {
    setSelectedCertification(null)
    document.body.style.overflow = ""
  }

  return (
    <section className="py-12 md:py-20 bg-gradient-to-b from-secondary/20 to-background" id="certificaciones">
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
              Certificaciones
            </span>
          </h2>
          <p className="text-muted-foreground text-sm md:text-base max-w-2xl mx-auto">
            Certificaciones oficiales que validan mis conocimientos y habilidades técnicas
          </p>
        </motion.div>

        {/* Category Filter */}
        <motion.div
          className="flex flex-wrap justify-center gap-2 md:gap-3 mb-8 md:mb-12"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          viewport={{ once: true }}
        >
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => setSelectedCategory(category)}
              className={`px-3 py-1.5 md:px-4 md:py-2 rounded-full text-xs md:text-sm font-medium transition-all duration-300 ${
                selectedCategory === category
                  ? "bg-emerald-500 text-white shadow-lg scale-105"
                  : "bg-secondary text-muted-foreground hover:bg-emerald-500/10 hover:text-emerald-500"
              }`}
            >
              {category}
            </button>
          ))}
        </motion.div>

        {/* Certifications Grid */}
        <div
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8 transition-opacity duration-300 ease-in-out"
          style={{ opacity: 1 }}
        >
          {filteredCertifications.map((cert) => (
            <div
              key={cert.id}
              className="group bg-background rounded-2xl shadow-lg border border-border hover:border-emerald-500/20 overflow-hidden transition-all duration-300 hover:shadow-xl cursor-pointer hover:-translate-y-1"
              onClick={() => openModal(cert)}
            >
              {/* Certificate Image */}
              <div className="relative h-48 md:h-56 overflow-hidden">
                <Image
                  src={cert.imageUrl || "/placeholder.svg"}
                  alt={`Certificado ${cert.title}`}
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-300"
                />
                {/* Verified Badge */}
                {cert.verified && (
                  <div className="absolute top-3 right-3 bg-emerald-500 text-white p-1.5 rounded-full shadow-lg">
                    <CheckCircle className="w-4 h-4" />
                  </div>
                )}
                {/* Category Badge */}
                <div className="absolute top-3 left-3">
                  <Badge variant="secondary" className="bg-black/70 text-white border-none">
                    {cert.category}
                  </Badge>
                </div>
              </div>

              {/* Content */}
              <div className="p-6">
                {/* Institution and Date */}
                <div className="flex items-center justify-between mb-3">
                  <div className="flex items-center gap-2 text-muted-foreground text-xs md:text-sm">
                    <Building2 className="w-4 h-4" />
                    <span>{cert.institution}</span>
                  </div>
                  <div className="flex items-center gap-1 text-muted-foreground text-xs">
                    <Calendar className="w-3 h-3" />
                    <span>{cert.date}</span>
                  </div>
                </div>

                {/* Title */}
                <h3 className="text-lg md:text-xl font-bold text-foreground mb-2 group-hover:text-emerald-500 transition-colors">
                  {cert.title}
                </h3>

                {/* Description */}
                <p className="text-muted-foreground text-sm md:text-base mb-4 line-clamp-3">{cert.description}</p>

                {/* Skills */}
                <div className="flex flex-wrap gap-1.5 mb-4">
                  {cert.skills.map((skill) => (
                    <Badge
                      key={skill}
                      variant="outline"
                      className="text-xs border-emerald-500/20 text-emerald-500 hover:bg-emerald-500/10"
                    >
                      {skill}
                    </Badge>
                  ))}
                </div>

                {/* Validation Link */}
                <Link
                  href={cert.validationUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  scroll={false}
                  className="inline-flex items-center gap-2 text-emerald-500 hover:text-emerald-600 font-medium text-sm transition-colors group/link"
                  onClick={(e) => e.stopPropagation()}
                >
                  <Award className="w-4 h-4" />
                  <span>Verificar Certificado</span>
                  <ExternalLink className="w-3 h-3 group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5 transition-transform" />
                </Link>
              </div>
            </div>
          ))}
        </div>

        {/* Modal */}
        {selectedCertification && (
          <div
            className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4"
            onClick={closeModal}
          >
            <motion.div
              className="bg-background rounded-2xl shadow-2xl max-w-lg w-full md:max-w-3xl overflow-y-auto max-h-[90vh] border border-border"
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.8, opacity: 0 }}
              transition={{ duration: 0.3 }}
              onClick={(e) => e.stopPropagation()}
            >
              {/* Modal Content */}
              <div className="p-6 md:p-8 bg-background relative">
                {/* Close Button */}
                <button
                  className="absolute top-4 right-4 p-2 bg-background/80 rounded-full hover:bg-background transition-colors z-10"
                  onClick={closeModal}
                >
                  <X className="w-5 h-5 text-foreground" />
                </button>

                {/* Certificate Image */}
                <div className="relative mb-6">
                  <Link href={selectedCertification.imageUrl.src} target="_blank" rel="noopener noreferrer">
                    <Image
                      src={selectedCertification.imageUrl}
                      alt={`Certificado ${selectedCertification.title}`}
                      className="w-full h-auto object-contain rounded-lg cursor-zoom-in"
                    />
                  </Link>
                  {selectedCertification.verified && (
                    <div className="absolute top-3 right-3 bg-emerald-500 text-white p-1.5 rounded-full shadow-lg">
                      <CheckCircle className="w-4 h-4" />
                    </div>
                  )}
                </div>

                {/* Title and Category */}
                <div className="flex items-center justify-between mb-4">
                  <h3 className="text-xl md:text-2xl font-bold text-foreground">{selectedCertification.title}</h3>
                  <Badge variant="secondary" className="bg-black/70 text-white border-none">
                    {selectedCertification.category}
                  </Badge>
                </div>

                {/* Institution and Date */}
                <div className="flex items-center gap-1 text-muted-foreground text-sm mb-4">
                  <Building2 className="w-4 h-4" />
                  <span>{selectedCertification.institution}</span>
                  <span className="mx-2">•</span>
                  <Calendar className="w-4 h-4" />
                  <span>{selectedCertification.date}</span>
                </div>

                {/* Description */}
                <p className="text-muted-foreground text-sm md:text-base mb-6">
                  {selectedCertification.description || "No hay descripción disponible."}
                </p>

                {/* Skills */}
                <div className="mb-6">
                  <h4 className="text-sm font-semibold text-foreground mb-2">Habilidades</h4>
                  <div className="flex flex-wrap gap-2">
                    {selectedCertification.skills.map((skill) => (
                      <Badge
                        key={skill}
                        variant="outline"
                        className="text-xs border-emerald-500/20 text-emerald-500 hover:bg-emerald-500/10"
                      >
                        {skill}
                      </Badge>
                    ))}
                  </div>
                </div>

                {/* Validation Link */}
                <Link
                  href={selectedCertification.validationUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  scroll={false}
                  className="inline-flex items-center gap-2 bg-emerald-500 text-white px-6 py-2 rounded-full hover:bg-emerald-600 transition-colors font-medium"
                >
                  Verificar Certificado
                  <ExternalLink className="w-4 h-4" />
                </Link>
              </div>
            </motion.div>
          </div>
        )}

        {/* Stats */}
        <motion.div
          className="mt-12 md:mt-16 grid grid-cols-2 md:grid-cols-4 gap-6 md:gap-8"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.8 }}
          viewport={{ once: true }}
        >
          <div className="text-center">
            <div className="text-2xl md:text-3xl font-bold text-emerald-500 mb-1">{certifications.length}</div>
            <div className="text-muted-foreground text-sm">Certificaciones</div>
          </div>
          <div className="text-center">
            <div className="text-2xl md:text-3xl font-bold text-emerald-500 mb-1">
              {certifications.filter((cert) => cert.verified).length}
            </div>
            <div className="text-muted-foreground text-sm">Verificadas</div>
          </div>
          <div className="text-center">
            <div className="text-2xl md:text-3xl font-bold text-emerald-500 mb-1">
              {new Set(certifications.map((cert) => cert.category)).size}
            </div>
            <div className="text-muted-foreground text-sm">Categorías</div>
          </div>
          <div className="text-center">
            <div className="text-2xl md:text-3xl font-bold text-emerald-500 mb-1">2025</div>
            <div className="text-muted-foreground text-sm">Último Año</div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}