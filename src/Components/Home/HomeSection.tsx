'use client'

import { motion } from 'framer-motion'
import Image from 'next/image'
import Link from 'next/link'
import { LuArrowUpRight } from 'react-icons/lu'

const ease = [0.22, 1, 0.36, 1] as const

const rise = (delay: number) => ({
  initial: { opacity: 0, y: 8 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.4, delay, ease },
})

const HomeSection = (_props: { id?: string }) => {
  return (
    <section id="home" className="relative w-full">
      <div className="mx-auto grid min-h-[100svh] max-w-[1200px] items-center gap-12 px-5 pb-16 pt-28 md:px-8 lg:grid-cols-[1.1fr_1fr] lg:gap-12 lg:pb-12 lg:pt-20">
        {/* Text */}
        <div className="flex flex-col items-start">
          <motion.p {...rise(0)} className="meta">
            sde ii at codewinglet · surat, india
          </motion.p>

          <motion.h1
            {...rise(0.05)}
            className="font-display mt-6 text-[44px] leading-[1.05] tracking-[-0.02em] text-primary text-balance md:text-[60px] md:tracking-[-0.03em] lg:text-[64px]"
          >
            I build full stack web apps, from the database to the interface
          </motion.h1>

          <motion.p
            {...rise(0.1)}
            className="mt-6 max-w-[36rem] text-pretty text-[18px] leading-[28px] text-secondary md:text-[19px] md:leading-[30px]"
          >
            I&apos;m Darshil Thummar, a developer working with React, Next.js,
            Node.js and MongoDB. Open to freelance projects and full-time roles.
          </motion.p>

          <motion.div {...rise(0.15)} className="mt-10 flex flex-wrap items-center gap-3">
            <Link href="#contact" className="btn btn-primary">
              Get in touch
            </Link>
            <Link href="#projects" className="btn btn-secondary">
              View projects
              <LuArrowUpRight size={16} strokeWidth={1.5} className="text-muted" />
            </Link>
          </motion.div>
        </div>

        {/* Visual: the late-night desk, blended into the page */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5, delay: 0.1, ease }}
          className="relative w-full"
        >
          <div
            className="relative aspect-[3/2] w-full mix-blend-lighten"
            style={{
              maskImage:
                'radial-gradient(ellipse 70% 68% at 54% 54%, #000 55%, transparent 100%)',
              WebkitMaskImage:
                'radial-gradient(ellipse 70% 68% at 54% 54%, #000 55%, transparent 100%)',
            }}
          >
            <Image
              src="/hero-illustration.png"
              alt="Illustration of Darshil Thummar coding at his desk at night"
              fill
              priority
              className="object-contain"
              sizes="(max-width: 1024px) 100vw, 640px"
            />
          </div>
        </motion.div>
      </div>
    </section>
  )
}

export default HomeSection
