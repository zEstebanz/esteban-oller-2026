"use client"

import { useState, useRef } from "react"
import { motion, useScroll, useTransform, useSpring, useInView, MotionValue } from "framer-motion"

const timelineEvents = [
  {
    year: "Febrero - Mayo 2024",
    title: "Frontend Development - Semillero (Quinto Impacto) ",
    description: "Desarrollo de interfaces modernas",
    details:
      "Participé en el desarrollo de un sistema frontend utilizando React, Material UI y Tailwind CSS. Implementé el consumo de APIs mediante Axios y trabajé de forma colaborativa con un equipo mediante GitHub. Contribuí activamente a la construcción de un MVP funcional, que fue presentado con éxito al cliente. Mi enfoque estuvo puesto en la eficiencia del código, la reutilización de componentes y la experiencia del usuario.",
  },
  {
    year: "Mayo - Diciembre 2024",
    title: "Fullstack Development - Tecnologia Activa ",
    description: "Desarrollo Sistema ERP",
    details:
      "Participé en el desarrollo de un sistema ERP desde el lado del backend utilizando Node.js, Express y PostgreSQL. Implementé autenticación basada en JWT, integración con APIs mediante Axios y colaboré activamente a través de GitHub en un entorno de trabajo ágil. El proyecto fue desarrollado de manera colaborativa con foco en la eficiencia del sistema, logrando la entrega de un MVP funcional que fue presentado con éxito al cliente. También contribuí en la documentación técnica y la estructuración de endpoints escalables y seguros.",
  },
  {
    year: "Septiembre - Febrero 2025",
    title: "Proyecto BlackSun",
    description: "Ganador del Primer Puesto Provicial, Octavo Puesto Nacional",
    details:
      "Formé parte del equipo BlackSun, un proyecto innovador que busca captar agua de las nubes mediante un globo atmosférico a 8.000 metros de altura. Me desempeñé como desarrollador FullStack, implementando una API RESTful con Node.js, Express y PostgreSQL. Desarrollé un sistema de autenticación con JWT, integración con servicios externos mediante Axios y estructuré el backend aplicando buenas prácticas como arquitectura en capas, middlewares y validaciones. También colaboré en el desarrollo del frontend con React. El trabajo fue realizado en equipo, con control de versiones en GitHub y enfoque en la entrega de un MVP funcional. El proyecto obtuvo el primer puesto a nivel provincial y el octavo lugar a nivel nacional entre 131 propuestas en el Rally Latinoamericano de Innovación 2024, destacándose por su impacto tecnológico y ambiental.",
  },
  {
    year: "Mayo - Agosto 2025",
    title: "Desarrollo de Azul - IA",
    description: "Red Neuronal Meteorológica Predictiva",
    details:
      "El desarrollo de *Azul*, una plataforma de software basada en inteligencia artificial que integra datos meteorológicos locales e imágenes de Radar de Apertura Sintética (SAR). El objetivo del proyecto es capturar datos ambientales en tiempo real y modelar fenómenos de microclima, como islas de calor urbanas, inundaciones y flujos de viento. Junto al equipo del Laboratorio de Polo TIC, colaborando en la implementación de modelos de aprendizaje automático y en el desarrollo del backend para el procesamiento y visualización de datos, aplicando buenas prácticas de arquitectura y eficiencia computacional.",
  },
  {
    year: "Actualmente (2025)",
    title: "Desarrollador Full Stack Freelance",
    description: "Diseño, desarrollo y mantenimiento de aplicaciones web y móviles para distintos clientes.",
    details:
      "Trabajo de forma independiente liderando proyectos de software a medida. Actualmente desarrollo varias landinpage, tiendas e-commerce personalizadas, y sistemas administrativos con tecnolgias modernas. A través de mi marca personal, ofrezco soluciones completas de tecnología y acompañamiento estratégico.",
  },
]

const FlowerIcon = ({ progress }: { progress: MotionValue<number> }) => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className="w-6 h-6"
  >
    <motion.path
      d="M12 22C17.5228 22 22 17.5228 22 12C22 6.47715 17.5228 2 12 2C6.47715 2 2 6.47715 2 12C2 17.5228 6.47715 22 12 22Z"
      stroke="currentColor"
      strokeWidth="2"
      style={{ scale: progress }}
    />
    <motion.path
      d="M12 8C12 8 14 10 14 12C14 14 12 16 12 16C12 16 10 14 10 12C10 10 12 8 12 8Z"
      stroke="currentColor"
      strokeWidth="2"
      style={{ scale: progress }}
    />
  </svg>
)

export default function Timeline() {
  const [expandedEvent, setExpandedEvent] = useState<number | null>(null)
  const containerRef = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"],
  })

  const scaleX = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001,
  })

  // Transformaciones tipadas correctamente
  const flowerY = useTransform(scrollYProgress, [0, 1], [0, 100])
  const flowerScale = useTransform(scrollYProgress, [0, 1], [0.5, 1])

  return (
    <section ref={containerRef} className="py-20 overflow-hidden" id="experiencia">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          className="text-center mb-12"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
            <span className="text-gradient bg-gradient-to-r from-emerald-500 to-blue-500 bg-clip-text text-transparent">
              Experiencia
            </span>
          </h2>
          <p className="text-lg text-muted-foreground">En Desarrollo de Software</p>
        </motion.div>

        <div className="relative">
          {/* Vertical line */}
          <motion.div
            className="absolute left-1/2 transform -translate-x-1/2 w-0.5 h-full bg-gradient-to-b from-emerald-500 to-blue-500"
            style={{ scaleY: scaleX, originY: 0 }}
          />

          {/* Flower icon */}
          <motion.div
            className="sticky top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 z-10 text-emerald-500"
            style={{ y: flowerY }}
          >
            <FlowerIcon progress={flowerScale} />
          </motion.div>

          {timelineEvents.map((event, index) => (
            <TimelineEvent
              key={event.year}
              event={event}
              index={index}
              isExpanded={expandedEvent === index}
              onToggle={() => setExpandedEvent(expandedEvent === index ? null : index)}
            />
          ))}
        </div>
      </div>
    </section>
  )
}

function TimelineEvent({
  event,
  index,
  isExpanded,
  onToggle,
}: {
  event: typeof timelineEvents[0]
  index: number
  isExpanded: boolean
  onToggle: () => void
}) {
  const ref = useRef<HTMLDivElement>(null)
  const isInView = useInView(ref, { once: true, amount: 0.5 })

  return (
    <motion.div
      ref={ref}
      className={`mb-8 flex justify-between items-center w-full flex-col md:flex-row ${
        index % 2 === 0 ? "md:flex-row-reverse" : ""
      }`}
      initial={{ opacity: 0, y: 50 }}
      animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
      transition={{ duration: 0.8, delay: index * 0.1 }}
    >
      <div className="hidden md:block w-5/12" />
      
      {/* Timeline dot */}
      <div className="z-20 my-2 md:my-0">
        <div className="flex items-center justify-center w-10 h-10 bg-gradient-to-r from-emerald-500 to-blue-500 rounded-full shadow-lg">
          <div className="w-3 h-3 bg-white rounded-full" />
        </div>
      </div>
      
      {/* Content card */}
      <motion.div
        className="w-full md:w-5/12 cursor-pointer"
        whileHover={{ scale: 1.02 }}
        whileTap={{ scale: 0.98 }}
        onClick={onToggle}
      >
        <div className="p-5 md:p-6 bg-background rounded-xl shadow-lg border border-border hover:border-emerald-500/30 transition-all duration-300">
          <span className="inline-block px-3 py-1 mb-3 text-xs font-semibold text-emerald-500 bg-emerald-500/10 rounded-full">
            {event.year}
          </span>
          <h3 className="text-lg md:text-xl font-bold text-foreground mb-2">
            {event.title}
          </h3>
          <p className="text-muted-foreground text-sm md:text-base">
            {event.description}
          </p>
          
          {/* Expandable details */}
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ 
              height: isExpanded ? "auto" : 0, 
              opacity: isExpanded ? 1 : 0 
            }}
            transition={{ duration: 0.3 }}
            className="overflow-hidden"
          >
            <div className="mt-4 pt-4 border-t border-border">
              <p className="text-sm text-muted-foreground leading-relaxed">
                {event.details}
              </p>
            </div>
          </motion.div>
          
          {/* Expand/collapse indicator */}
          <div className="mt-3 flex justify-end">
            <span className="text-xs text-emerald-500 font-medium">
              {isExpanded ? "Ver menos" : "Ver más"}
            </span>
          </div>
        </div>
      </motion.div>
    </motion.div>
  )
}