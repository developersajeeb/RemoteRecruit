import { motion } from 'framer-motion';
import EyebrowPill from '../ui/EyebrowPill';
import Reveal from '../motion/Reveal';
import ss3Img from '../../assets/ss3.png';
import chat4Img from '../../assets/chat-4.png';
import persionAvatar1Img from '../../assets/persion-avatar-1.png';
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

export default function FeatureShowcase() {
  return (
    <section className=" lg:py-[20px] bg-white">
      <div className="max-w-container mx-auto px-5 lg:px-8">
        <div className="flex flex-col lg:flex-row items-center gap-12 lg:gap-16">

          {/* Text — left */}
          <Reveal className="flex-1 min-w-0">
            <EyebrowPill className="mb-5">Custom Profile</EyebrowPill>
            <h2 className="text-h2-mob lg:text-h2 font-medium text-heading-navy mt-4 mb-5 max-w-[480px]">
              Showcase Your Talents
            </h2>
            <p className="text-body-mob lg:text-body-lg text-body-gray max-w-[440px]">
              Personalize your profile with everything that makes you unique. Add an introductory video and other media for a personal touch that stands out to employers and candidates.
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

              {/* Main screenshot */}
              <motion.div {...fromRight(0.1)}>
                <img
                  src={ss3Img}
                  alt="RemoteRecruit showcase profile"
                  className="w-full"
                  loading="lazy"
                />
              </motion.div>

              {/* Person avatar — top-right corner */}
              <motion.img
                src={persionAvatar1Img}
                alt=""
                aria-hidden="true"
                {...popIn(0.3)}
                className="absolute top-[26%] right-0 w-[37%] z-10"
                loading="lazy"
              />

              {/* Chat card */}
              <motion.img
                src={chat4Img}
                alt="Python Developer candidate"
                {...fromLeft(0.5)}
                className="absolute top-[41%] left-[8%] w-[70%] z-20"
                loading="lazy"
              />

            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
