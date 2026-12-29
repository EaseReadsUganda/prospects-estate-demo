import { WHY_US_FACTS } from '../data/realEstateData';

export function AboutSection() {
  const handleFactClick = (targetSection: string) => {
    const el = document.querySelector(targetSection);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <section id="why-us" className="bg-white py-20 sm:py-24 lg:py-32">
      <div className="max-w-[1440px] mx-auto px-4 sm:px-8 lg:px-12">
        {/* Asymmetric Editorial Top Row */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start mb-14 sm:mb-20">
          <div className="lg:col-span-5">
            <h2 className="font-serif text-[44px] sm:text-[58px] lg:text-[68px] leading-[1.02] tracking-[-0.02em] font-normal text-[#1A1A1A]">
              Why <em className="italic font-normal">us</em>
            </h2>
          </div>

          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-6 sm:gap-10 lg:pt-3">
            <p className="text-[14px] sm:text-[15px] leading-[1.65] text-[#404040] max-w-[36ch]">
              Prospects Estate Agency UG Ltd is based in Kyanja, Kampala, Uganda, helping buyers,
              renters, and owners connect around Naalya condos, Kyanja apartment blocks, plots, and
              homes across Kampala.
            </p>
            <p className="text-[14px] sm:text-[15px] leading-[1.65] text-[#404040] max-w-[36ch]">
              Trusted by an audience of 51K Facebook followers, we offer direct communication and
              private property viewings coordinated personally with Calvin Anguria on WhatsApp.
            </p>
          </div>
        </div>

        {/* 4 Edge-to-Edge Soft-Gray Circular Highlights (only verified facts) */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4 lg:gap-2">
          {WHY_US_FACTS.map((fact) => (
            <button
              key={fact.label}
              type="button"
              onClick={() => handleFactClick(fact.targetSection)}
              className="group w-full aspect-square rounded-full bg-[#F5F5F4] hover:bg-[#ECECE9] transition-colors duration-200 flex flex-col items-center justify-center text-center p-4 sm:p-6 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1A1A1A]"
            >
              <span className="font-serif text-[34px] sm:text-[54px] lg:text-[64px] xl:text-[74px] leading-none tracking-[-0.02em] font-normal text-[#1A1A1A] tabular-nums transition-transform duration-200 group-hover:-translate-y-0.5">
                {fact.value}
              </span>
              <span className="mt-2 sm:mt-3.5 text-[11.5px] sm:text-[13.5px] font-normal text-[#5C5C5C] max-w-[16ch]">
                {fact.label}
              </span>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
