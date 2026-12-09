import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import {
  Calendar,
  MapPin,
  Mail,
  GraduationCap,
  ExternalLink,
  ArrowRight,
} from "lucide-react"
import { SiGithub } from "@icons-pack/react-simple-icons"
import { Linkedin } from "@/components/ui/brand-icons"
import { motion } from "framer-motion"
import { FaInstagram } from "react-icons/fa"

const reveal = {
  hidden: {
    opacity: 0,
    y: 40,
  },
  visible: {
    opacity: 1,
    y: 0,
  },
}

export default function AboutMeSection() {
  return (
    <div className="bg-background py-16 md:py-24">
      <div className="container mx-auto px-4 2xl:max-w-[1400px]">
        <div className="gap-12 md:grid md:grid-cols-12 lg:gap-16">
          {/* Profile Image and Quick Stats */}
          <motion.div
            variants={reveal}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="flex flex-col items-center md:col-span-5 lg:col-span-4"
          >
            <div className="relative mb-8 h-56 w-56 overflow-hidden rounded-full border-4 border-primary/10 md:h-64 md:w-64 lg:h-72 lg:w-72">
              <img
                src="/images/finalAvatar.png"
                alt="Mathew A. De Mesa"
                className="h-full w-full object-cover scale-150 hover:scale-140 transition-all duration-300 ease-in-out"
                fetchPriority="high"
              />
            </div>

            {/* Quick Stats */}
            <div className="w-full max-w-sm space-y-6 rounded-xl border bg-muted/30 p-6">
              <h3 className="text-lg font-semibold">Quick Facts</h3>

              <div className="grid gap-3">
                <div className="flex items-center gap-3">
                  <Calendar className="h-5 w-5 text-muted-foreground" />
                  <div>
                    <p className="text-sm text-muted-foreground">Education</p>
                    <p className="font-medium">3rd Year College Student</p>
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  <MapPin className="h-5 w-5 text-muted-foreground" />
                  <div>
                    <p className="text-sm text-muted-foreground">University</p>
                    <p className="font-medium">Pamantasan ng Cabuyao (PNC)</p>
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  <GraduationCap className="h-5 w-5 text-muted-foreground" />
                  <div>
                    <p className="text-sm text-muted-foreground">Program</p>
                    <p className="font-medium">
                      Bachelor of Science in Information Technology (BSIT)
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  <Mail className="h-5 w-5 text-muted-foreground" />
                  <div>
                    <p className="text-sm text-muted-foreground">Contact</p>
                    <a
                      href="mailto:your-email@example.com"
                      className="font-medium hover:text-primary"
                    >
                      Contact Me
                    </a>
                  </div>
                </div>
              </div>

              {/* Social Links */}
              <div className="mt-6 flex flex-wrap gap-3 [&>button]:transition-all [&>button]:duration-200 [&>button:hover]:-translate-y-1 [&>button:hover]:border-primary/50 [&>button:hover]:bg-muted [&>button:hover]:text-primary">
                <Button variant="outline" size="icon" asChild>
                  <a
                    href="https://www.linkedin.com/in/mathew-de-mesa-1393a7292/"
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="LinkedIn Profile"
                  >
                    <Linkedin className="h-4 w-4" />
                  </a>
                </Button>

                <Button variant="outline" size="icon" asChild>
                  <a
                    href="https://github.com/MrNoOne4"
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="GitHub Profile"
                  >
                    <SiGithub className="h-4 w-4" />
                  </a>
                </Button>

                <Button variant="outline" size="icon" asChild>
                  {/* <FaInstagram className="h-4 w-4" /> */}
                  <span>
                    <FaInstagram className="h-4 w-4" />
                  </span>
                </Button>
              </div>
            </div>
          </motion.div>

          {/* About Me Content */}
          <motion.div
            variants={reveal}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
            className="mt-12 flex flex-col md:col-span-7 md:mt-0 lg:col-span-8"
          >
            <div className="mb-2 flex items-center gap-2">
              <Badge
                variant="secondary"
                className="font-normal tracking-wide uppercase"
              >
                About Me
              </Badge>
            </div>

            <h1 className="mb-6 text-3xl font-bold tracking-tight sm:text-4xl md:text-5xl">
              Hi, I&apos;m{" "}
              <span className="text-primary">Mathew A. De Mesa</span>
              <br />
              Aspiring Full Stack Developer
            </h1>

            <div className="space-y-4 text-lg leading-relaxed text-muted-foreground">
              <p>
                I am a third-year Bachelor of Science in Information Technology
                student at Pamantasan ng Cabuyao, aspiring to become a Full
                Stack Developer. I specialize in building modern, responsive,
                and user-friendly web applications, with a focus on both
                front-end and back-end development.
              </p>

              <p>
                I have hands-on experience with technologies such as React,
                Next.js, TypeScript, JavaScript, Tailwind CSS, and MySQL through
                academic and personal projects. I enjoy developing functional
                systems, managing databases, and transforming ideas into
                practical digital solutions.
              </p>

              <p>
                I am continuously improving my development skills, exploring new
                technologies, and working toward creating efficient, scalable,
                and meaningful applications.
              </p>
            </div>

            <div className="mt-8 flex flex-col gap-4 sm:flex-row">
              <Button className="gap-2" asChild>
                <a href="#contact">
                  Get in Touch
                  <ArrowRight className="h-4 w-4" />
                </a>
              </Button>

              <Button variant="outline" className="gap-2" asChild>
                <a href="#projects">
                  View My Work
                  <ExternalLink className="h-4 w-4" />
                </a>
              </Button>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  )
}
