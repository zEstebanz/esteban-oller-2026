"use client"

import { useRef, useEffect, useState } from "react"
import { motion, useAnimation, useMotionValue } from "framer-motion"
import { Database, Shield, Smartphone } from "lucide-react"
import { FaReact, FaNode, FaAws, FaGithub, FaDocker } from "react-icons/fa";
import { RiNextjsFill } from "react-icons/ri";
import { SiTypescript } from "react-icons/si";
import { FcLinux } from "react-icons/fc";

const skills = [
  {
    title: "React",
    description: "Desarrollo de interfaces modernas y componentes reutilizables",
    icon: FaReact,
    level: "Avanzado",
    color: "from-blue-500 to-cyan-500",
  },
  {
    title: "Next.js",
    description: "Framework full-stack para aplicaciones React optimizadas",
    icon: RiNextjsFill,
    level: "Avanzado",
    color: "from-gray-700 to-gray-900",
  },
  {
    title: "Node.js",
    description: "Desarrollo backend escalable y APIs RESTful",
    icon: FaNode,
    level: "Avanzado",
    color: "from-green-500 to-emerald-600",
  },
  {
    title: "TypeScript",
    description: "JavaScript tipado para código más robusto y mantenible",
    icon: SiTypescript,
    level: "Intermedio",
    color: "from-blue-600 to-blue-800",
  },
  {
    title: "AWS",
    description: "Servicios en la nube, EC2, S3, Lambda y más",
    icon: FaAws,
    level: "Intermedio",
    color: "from-orange-500 to-yellow-500",
  },
  {
    title: "Linux",
    description: "Administración de sistemas y servidores Unix/Linux",
    icon: FcLinux,
    level: "Intermedio",
    color: "from-gray-800 to-black",
  },
  {
    title: "Ciberseguridad",
    description: "Análisis de vulnerabilidades y seguridad informática",
    icon: Shield,
    level: "Estudiante",
    color: "from-red-500 to-pink-600",
  },
  {
    title: "Git",
    description: "Control de versiones y colaboración en equipo",
    icon: FaGithub,
    level: "Avanzado",
    color: "from-orange-600 to-red-600",
  },
  {
    title: "Bases de Datos",
    description: "MySQL, PostgreSQL, MongoDB y diseño de esquemas",
    icon: Database,
    level: "Intermedio",
    color: "from-purple-500 to-indigo-600",
  },
  {
    title: "DevOps",
    description: "CI/CD, Docker, automatización y deployment",
    icon: FaDocker,
    level: "Básico",
    color: "from-teal-500 to-cyan-600",
  },
]

const getLevelColor = (level: string) => {
  switch (level) {
    case "Avanzado":
      return "bg-emerald-500"
    case "Intermedio":
      return "bg-yellow-500"
    case "Básico":
      return "bg-orange-500"
    case "Estudiante":
      return "bg-blue-500"
    default:
      return "bg-gray-500"
  }
}

export default function FeatureCarousel() {
  const [width, setWidth] = useState(0)
  const carousel = useRef<HTMLDivElement>(null)
  const x = useMotionValue(0)
  const controls = useAnimation()

  useEffect(() => {
    if (carousel.current) {
      setWidth(carousel.current.scrollWidth - carousel.current.offsetWidth)
    }
  }, [])

  const handleDragEnd = () => {
    const currentX = x.get()
    if (currentX > 0) {
      controls.start({ x: 0, transition: { type: "spring", stiffness: 300, damping: 30 } })
    } else if (currentX < -width) {
      controls.start({ x: -width, transition: { type: "spring", stiffness: 300, damping: 30 } })
    }
  }

  return (
    <div className="py-12 md:py-20 bg-gradient-to-b from-background to-secondary/20" id="habilidades">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-8 md:mb-12">
          <motion.h2
            className="text-2xl md:text-3xl lg:text-4xl font-bold text-foreground mb-4"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            Mis{" "}
            <span className="text-gradient bg-gradient-to-r from-emerald-500 to-blue-500 bg-clip-text text-transparent">
              Habilidades
            </span>
          </motion.h2>
          <motion.p
            className="text-muted-foreground text-sm md:text-base max-w-2xl mx-auto"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            viewport={{ once: true }}
          >
            Tecnologías y herramientas que domino para crear soluciones innovadoras
          </motion.p>
        </div>

        {/* Carousel */}
        <motion.div
          ref={carousel}
          className="cursor-grab overflow-hidden"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          viewport={{ once: true }}
        >
          <motion.div
            drag="x"
            dragConstraints={{ right: 0, left: -width }}
            whileTap={{ cursor: "grabbing" }}
            animate={controls}
            style={{ x }}
            onDragEnd={handleDragEnd}
            className="flex gap-4 md:gap-6 pb-4"
          >
            {skills.map((skill, index) => (
              <motion.div
                key={index}
                className="min-w-[280px] md:min-w-[320px] h-[320px] md:h-[360px] p-6 md:p-8 bg-background rounded-2xl md:rounded-3xl shadow-lg border border-border hover:border-emerald-500/20 transition-all duration-300 ease-in-out group hover:shadow-xl flex flex-col justify-between relative overflow-hidden"
                whileHover={{ y: -5, scale: 1.02 }}
                transition={{ type: "spring", stiffness: 300, damping: 20 }}
              >
                {/* Background gradient */}
                <div
                  className={`absolute inset-0 bg-gradient-to-br ${skill.color} opacity-0 group-hover:opacity-5 transition-opacity duration-300`}
                />

                {/* Content */}
                <div className="relative z-10">
                  {/* Icon and Level */}
                  <div className="flex items-start justify-between mb-4">
                    <div className={`p-3 md:p-4 rounded-xl bg-gradient-to-br ${skill.color} shadow-lg`}>
                      <skill.icon className="w-6 h-6 md:w-8 md:h-8 text-white" />
                    </div>
                    <span
                      className={`px-2 py-1 rounded-full text-xs font-medium text-white ${getLevelColor(skill.level)}`}
                    >
                      {skill.level}
                    </span>
                  </div>

                  {/* Title */}
                  <h3 className="text-lg md:text-xl font-bold text-foreground mb-3 group-hover:text-emerald-500 transition-colors">
                    {skill.title}
                  </h3>

                  {/* Description */}
                  <p className="text-muted-foreground text-sm md:text-base leading-relaxed">{skill.description}</p>
                </div>

                {/* Progress bar */}
                <div className="relative z-10 mt-6">
                  <div className="w-full bg-secondary rounded-full h-2">
                    <motion.div
                      className={`h-2 rounded-full bg-gradient-to-r ${skill.color}`}
                      initial={{ width: 0 }}
                      whileInView={{
                        width:
                          skill.level === "Avanzado"
                            ? "90%"
                            : skill.level === "Intermedio"
                              ? "70%"
                              : skill.level === "Básico"
                                ? "50%"
                                : "30%",
                      }}
                      transition={{ duration: 1, delay: index * 0.1 }}
                      viewport={{ once: true }}
                    />
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </motion.div>

        {/* Instructions */}
        <motion.div
          className="text-center mt-8 md:mt-12"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.8 }}
          viewport={{ once: true }}
        >
          <p className="text-muted-foreground text-xs md:text-sm flex items-center justify-center gap-2">
            <Smartphone className="w-4 h-4" />
            Desliza para ver más habilidades
          </p>
        </motion.div>
      </div>
    </div>
  )
}
