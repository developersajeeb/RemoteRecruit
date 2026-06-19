import Reveal from '../motion/Reveal';
import FaqItem from '../ui/FaqItem';
import faqData from '../../data/faqData';

export default function CommonQuestions() {
  return (
    <section className="pt-16 lg:pt-[150px] bg-white">
      <div className="max-w-container mx-auto px-5 lg:px-8">
        <Reveal>
          <h2 className="text-h2-mob lg:text-h2 font-medium text-heading-navy mb-10">
            Common Questions
          </h2>
        </Reveal>

        <div>
          {faqData.map((item, i) => (
            <Reveal key={item.id} delay={i * 0.1}>
              <FaqItem
                question={item.question}
                answer={item.answer}
                defaultOpen={i === 0}
              />
            </Reveal>
          ))}
        </div>

        <Reveal delay={0.3} className="mt-10">
          <button
            className="inline-flex items-center justify-center
            bg-white text-brand-blue border-2 border-eyebrow-bg
            text-btn font-medium rounded-xl px-[30px] py-[22px]
            hover:bg-brand-blue hover:border-brand-blue hover:text-white
            transition-all duration-300 ease-out"
          >
            More Questions
          </button>
        </Reveal>
      </div>
    </section>
  );
}
