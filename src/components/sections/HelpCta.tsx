import { ArrowRight } from 'lucide-react';
import Reveal from '../motion/Reveal';
import dashboardSsImg from '../../assets/dashboard-ss.png';
import helpBgImg from '../../assets/help-bg.png';

export default function HelpCta() {
  return (
    <section
      className="relative py-16 lg:py-[150px] overflow-hidden"
      style={{ backgroundImage: `url(${helpBgImg})`, backgroundSize: 'cover', backgroundPosition: 'center' }}
    >

      {/* Dashboard image — flush to bottom-left */}
      <img
        src={dashboardSsImg}
        alt="RemoteRecruit app dashboard preview"
        loading="lazy"
        className="absolute bottom-0 left-0 w-auto h-auto pointer-events-none select-none hidden lg:block"
      />

      <div className="max-w-container mx-auto px-5 lg:px-8">
        <div className="flex flex-col lg:flex-row items-center">

          {/* Spacer — occupies left half on desktop so text sits on the right */}
          <div className="hidden lg:block flex-1 min-w-0" />

          <Reveal className="flex-1 min-w-0">
            <p className="text-mini-h3 font-medium text-brand-blue mb-3">
              Are you ready?
            </p>
            <h2 className="text-h2-mob lg:text-h2 font-medium text-heading-navy mb-5 max-w-[440px]">
              Help is only a few clicks away!
            </h2>
            <p className="text-body-mob lg:text-body-lg text-body-gray max-w-[420px] mb-8">
              Click Below to get set up super quickly and find help now!
            </p>
            <button
              className="group px-[10px] py-2 bg-[#d6e3ff] rounded-full text-[#1E3E85] font-medium flex items-center pr-5
              hover:bg-[#c2d6ff] hover:shadow-lg hover:scale-[1.03] active:scale-100
              transition-all duration-300 ease-out focus:outline-none"
            >
              <span className='w-[46px] h-[46px] bg-[#52B4DA] rounded-full inline-flex items-center justify-center mr-2
              group-hover:bg-[#3a9ec4] transition-colors duration-300'>
                <ArrowRight
                  size={28}
                  className="text-white transition-transform duration-300 group-hover:translate-x-0.5"
                />
              </span>
              Get Started
            </button>
          </Reveal>

        </div>
      </div>
    </section>
  );
}
