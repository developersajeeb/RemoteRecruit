import crossIcon from '../../assets/cross-icon.svg';
import { motion } from 'framer-motion';
import { PricingFeature } from '../../data/pricingData';
import proIcon from '../../assets/pro-Icon.svg';
import checkIcon from '../../assets/check-Icon.svg';

interface PricingCardProps {
  tier: string;
  price: string;
  priceLabel?: string;
  features: PricingFeature[];
  cta: string;
  highlighted?: boolean;
}

export default function PricingCard({
  tier,
  price,
  priceLabel,
  features,
  cta,
  highlighted,
}: PricingCardProps) {
  return (
    <motion.div
      whileHover={{ y: -5, boxShadow: '0 24px 48px rgba(43,95,217,0.13)' }}
      transition={{ duration: 0.3, ease: 'easeOut' }}
      className="bg-white rounded-3xl p-4 sm:p-5 shadow-[0_4px_28px_rgba(0,0,0,0.08)] flex flex-col gap-4 h-full"
    >
      {/* Top section: stacks on mobile, side-by-side on sm+ */}
      <div className="flex flex-col sm:flex-row gap-4 items-stretch flex-1">

        {/* Price block */}
        <div className="w-full sm:w-[148px] sm:shrink-0 rounded-2xl bg-[#EBF0FF] flex flex-row sm:flex-col items-center justify-center py-4 sm:py-6 px-4 sm:px-3 gap-4 sm:gap-3 relative">
          {highlighted && (
            <div className="absolute -top-3 flex items-center gap-1.5 bg-[#C2EEFF] rounded-full pl-1.5 pr-3 py-1 shadow-sm whitespace-nowrap">
              <img src={proIcon} alt="" className="w-7 h-7 sm:w-[36px] sm:h-[36px] object-contain" />
              <span className="text-sm sm:text-base font-bold text-heading-navy">{tier}</span>
            </div>
          )}

          <div>
            <p className="text-[28px] sm:text-[32px] font-bold leading-tight text-[#52B4DA]">
              {price}
            </p>
            <p className="text-body-gray text-sm sm:text-center">
              {priceLabel ?? tier}
            </p>
          </div>
        </div>

        {/* Feature list */}
        <ul className="flex flex-col justify-center gap-3 sm:gap-5 flex-1 py-1 sm:py-2">
          {features.map((f) => (
            <li key={f.label} className="flex items-start gap-2.5">
              {f.included ? (
                <img src={checkIcon} alt="" aria-hidden="true" className="shrink-0 w-5 h-5 mt-0.5" />
              ) : (
                <img src={crossIcon} alt="" aria-hidden="true" className="shrink-0 w-5 h-5 mt-0.5" />
              )}
              <span className={`text-sm sm:text-base leading-snug ${f.included ? 'text-heading-navy font-medium' : 'text-[#B0BAC9]'}`}>
                {f.label}
              </span>
            </li>
          ))}
        </ul>
      </div>

      {/* CTA button */}
      <button
        className={`
          w-full py-4 sm:py-[23px] rounded-3xl text-base sm:text-[20px] font-semibold
          transition-all duration-300 ease-out
          focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-blue
          ${highlighted
            ? 'text-white hover:opacity-90 hover:shadow-lg active:scale-[0.98]'
            : 'text-[#1E3E85] active:scale-[0.98]'
          }
        `}
        style={highlighted
          ? { background: 'linear-gradient(135deg, #3B82C4 0%, #1E48B0 100%)' }
          : {
            border: '2px solid transparent',
            backgroundImage: 'linear-gradient(white, white), linear-gradient(135deg, #52B4DA 0%, #1E3E85 100%)',
            backgroundOrigin: 'border-box',
            backgroundClip: 'padding-box, border-box',
          }
        }
      >
        {cta}
      </button>
    </motion.div>
  );
}
