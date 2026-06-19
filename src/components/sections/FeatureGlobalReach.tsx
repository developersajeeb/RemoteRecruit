import { motion } from 'framer-motion';
import EyebrowPill from '../ui/EyebrowPill';
import Reveal from '../motion/Reveal';
import ss1Img from '../../assets/ss1.png';
import chat1Img from '../../assets/chat-1.png';
import chat2Img from '../../assets/chat-2.png';
import logoElementImg from '../../assets/logo-element.png';
import colorDotImg from '../../assets/color-dot.svg';

const ease = 'easeOut' as const;

const fromRight = (delay: number) => ({
  initial: { opacity: 0, x: 50 },
  whileInView: { opacity: 1, x: 0 },
  viewport: { once: true, amount: 0.2 as const },
  transition: { duration: 0.7, delay, ease },
});

const fromLeft = (delay: number) => ({
  initial: { opacity: 0, x: -36 },
  whileInView: { opacity: 1, x: 0 },
  viewport: { once: true, amount: 0.2 as const },
  transition: { duration: 0.6, delay, ease },
});

const popIn = (delay: number) => ({
  initial: { opacity: 0, scale: 0.55 },
  whileInView: { opacity: 1, scale: 1 },
  viewport: { once: true, amount: 0.2 as const },
  transition: { duration: 0.5, delay, ease },
});

export default function FeatureGlobalReach() {
  return (
    <section className="pt-16 lg:pt-[80px] lg:pb-[0px] bg-white overflow-hidden">
      <div className="max-w-container mx-auto px-5 lg:px-8">
        <div className="flex flex-col lg:flex-row items-center gap-12 lg:gap-16">

          {/* Text — left */}
          <Reveal className="flex-1 min-w-0">
            <EyebrowPill className="mb-5">Global Reach</EyebrowPill>
            <h2 className="text-h2-mob lg:text-h2 font-medium text-heading-navy mt-4 mb-5 max-w-[480px]">
              The First Fully Global Job Board, Anywhere, Ever
            </h2>
            <p className="text-body-mob lg:text-body-lg text-body-gray max-w-[440px]">
              RemoteRecruit connects candidates with opportunities around the world. With today’s remote-first workforce, you need to be able to find the best jobs and the best people for them, wherever they may be.
            </p>
          </Reveal>

          {/* Right: layered illustration */}
          <div className="flex-1 min-w-0 flex justify-center lg:justify-end">
            <div className="relative w-full max-w-[520px] select-none">

              {/* Decorative color dot — top-left */}
              <motion.img
                {...popIn(0.55)}
                src={colorDotImg}
                alt=""
                className="absolute top-[6.6%] left-[8.5%] w-[22px] h-[22px] z-10"
              />

              {/* Main dashboard screenshot */}
              <motion.div {...fromRight(0.1)}>
                <img
                  src={ss1Img}
                  alt="RemoteRecruit dashboard showing job listings"
                  className="w-full"
                  loading="lazy"
                />
              </motion.div>

              {/* Logo mark — top-right corner, overlaps ss1 */}
              <motion.img
                src={logoElementImg}
                alt=""
                aria-hidden="true"
                {...popIn(0.3)}
                className="absolute top-[26%] right-0 w-[37%] z-10"
                loading="lazy"
              />

              {/* chat-2 — Python Developer / Felonious Gru */}
              <motion.img
                src={chat2Img}
                alt="Python Developer candidate — Felonious Gru"
                {...fromLeft(0.5)}
                className="absolute top-[41%] left-[8%] w-[70%] z-20"
                loading="lazy"
              />

              {/* chat-1 — Front End Wizard / Mel Muselphiem */}
              <motion.img
                src={chat1Img}
                alt="Front End Wizard candidate — Mel Muselphiem"
                {...fromLeft(0.65)}
                className="absolute top-[57%] left-[25%] w-[70%] z-20"
                loading="lazy"
              />

            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
