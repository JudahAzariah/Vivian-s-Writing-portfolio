/**
 * Two-column page opening, matching the Home page: text on the left,
 * a framed photo with its citation on the right (stacked on phones).
 */
import type { ReactNode } from 'react';
import { motion } from 'framer-motion';
import FramedPhoto from './FramedPhoto';

const fadeUp = {
  hidden: { opacity: 0, y: 18 },
  show: (i = 0) => ({ opacity: 1, y: 0, transition: { duration: 0.6, delay: 0.1 * i, ease: 'easeOut' as const } }),
};

type Props = {
  eyebrow?: string;
  title: string;
  text?: string;
  image: string;
  imageAlt: string;
  citation: string;
  shape?: 'portrait' | 'landscape';
  children?: ReactNode;
};

export default function PageHero({ eyebrow, title, text, image, imageAlt, citation, shape = 'portrait', children }: Props) {
  return (
    <section className="mx-auto grid max-w-6xl items-center gap-16 px-5 pt-12 pb-20 sm:px-8 md:grid-cols-[1.1fr_1fr] md:pt-20">
      <div className="text-center md:text-left">
        {eyebrow && (
          <motion.p variants={fadeUp} initial="hidden" animate="show" custom={0} className="mb-4 font-display text-sm font-semibold tracking-[0.3em] text-olive-dark uppercase">
            {eyebrow}
          </motion.p>
        )}
        <motion.h1 variants={fadeUp} initial="hidden" animate="show" custom={1} className="font-script text-[3.6rem] leading-[1.05] text-plum sm:text-7xl lg:text-[5.5rem]">
          {title}
        </motion.h1>
        {text && (
          <motion.p variants={fadeUp} initial="hidden" animate="show" custom={2} className="mx-auto mt-6 max-w-lg text-lg leading-relaxed text-ink-soft md:mx-0">
            {text}
          </motion.p>
        )}
        {children && (
          <motion.div variants={fadeUp} initial="hidden" animate="show" custom={3} className="mt-9 flex flex-wrap justify-center gap-3 md:justify-start">
            {children}
          </motion.div>
        )}
      </div>
      <motion.div initial={{ opacity: 0, scale: 0.96 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.8, delay: 0.25 }}>
        <FramedPhoto src={image} alt={imageAlt} citation={citation} shape={shape} priority />
      </motion.div>
    </section>
  );
}
