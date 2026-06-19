import { motion } from 'framer-motion';
import EyebrowPill from '../ui/EyebrowPill';
import Reveal from '../motion/Reveal';
import ss2Img from '../../assets/2nd-ss.png';
import chat3Img from '../../assets/chat-3.png';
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

export default function FeatureFeeFree() {
  return (
    <section className="lg:py-[20px] bg-white">
      <div className="max-w-container mx-auto px-5 lg:px-8">
        <div className="flex flex-col lg:flex-row-reverse items-center gap-12 lg:gap-16">

          {/* Text — right (reversed row) */}
          <Reveal className="flex-1 min-w-0">
            <EyebrowPill className="mb-5">Actually Fee Free</EyebrowPill>
            <h2 className="text-h2-mob lg:text-h2 font-medium text-heading-navy mt-4 mb-5 max-w-[480px]">
              Fee-Free Forever
            </h2>
            <p className="text-body-mob lg:text-body-lg text-body-gray max-w-[440px]">
              We don’t charge you fees and we don’t put up paywalls. We’re the bridge that connects job opportunities with the best candidates, with no middleman involved.
            </p>
          </Reveal>

          {/* Left: layered illustration */}
          <div className="flex-1 min-w-0 flex justify-center lg:justify-start">
            <div className="relative w-full max-w-[520px] select-none">

              {/* Decorative color dot — top-left */}
              <motion.img
                {...popIn(0.55)}
                src={colorDotImg}
                alt=""
                className="absolute top-[6%] left-[8.5%] w-[22px] h-[22px] z-10"
              />

              {/* Main screenshot */}
              <motion.div {...fromRight(0.1)}>
                <img
                  src={ss2Img}
                  alt="RemoteRecruit fee-free dashboard"
                  className="w-full"
                  loading="lazy"
                />
              </motion.div>

              {/* Logo mark — top-right corner */}
              <motion.img
                src={logoElementImg}
                alt=""
                aria-hidden="true"
                {...popIn(0.3)}
                className="absolute top-[24%] right-0 w-[37%] z-10"
                loading="lazy"
              />

              {/* Chat card */}
              <motion.img
                src={chat3Img}
                alt=""
                {...fromLeft(0.65)}
                className="absolute top-[62.5%] left-0 w-[70%] z-20"
                loading="lazy"
              />

            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
