import Reveal from '../motion/Reveal';
import PricingCard from '../ui/PricingCard';
import pricingData from '../../data/pricingData';

export default function Pricing() {
  return (
    <section className="pt-16 lg:pt-[180px] relative z-10">
      <div className="max-w-container mx-auto px-5 lg:px-8">
        <Reveal>
          <h2 className="text-h2-mob lg:text-h2 font-medium text-heading-navy text-center mb-14">
            Help Is One Click Away
          </h2>
        </Reveal>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-10 items-stretch">
          {pricingData.map((plan, i) => (
            <Reveal key={plan.id} delay={i * 0.15} className="h-full">
              <PricingCard {...plan} />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
