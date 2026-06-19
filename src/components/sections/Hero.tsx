import Navbar from '../layout/Navbar';
import Reveal from '../motion/Reveal';

export default function Hero() {
  return (
    <header
      className="relative w-full flex flex-col min-h-[520px] sm:min-h-[580px] md:min-h-[640px] lg:min-h-0 lg:aspect-[4320/2112] bg-cover bg-center bg-no-repeat lg:bg-[length:100%_auto] lg:bg-top"
      style={{ backgroundImage: 'url(/hero-background.svg)' }}
    >
      <Navbar />

      <div className="flex-1 flex items-center justify-center px-5 lg:px-8 pt-14 pb-12 sm:pb-16">
        <div className="max-w-container mx-auto w-full text-center">
          <Reveal>
            <h1 className="text-[28px] sm:text-[36px] md:text-[44px] lg:text-[53px] font-bold text-white leading-[1.15] mb-4 sm:mb-6">
              RemoteRecruit's Difference
            </h1>
          </Reveal>
          <Reveal delay={0.15}>
            <p className="text-[14px] sm:text-[16px] lg:text-[20px] font-medium text-white/90 max-w-[560px] sm:max-w-[800px] mx-auto leading-relaxed">
              RemoteRecruit is connecting the world with an easy-to-use platform that lets full-time, part-time, and freelance workers showcase their talents to businesses that need them. With no pa ywalls, no fees, and no barriers, there’s nothing but you, your talents, and the next step in your career.
            </p>
          </Reveal>
        </div>
      </div>
    </header>
  );
}
