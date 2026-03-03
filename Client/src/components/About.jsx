import React from 'react';

const About = () => {
  return (
    <section className="py-24 bg-[var(--color-sacred-dark)] text-[var(--color-text-primary)] relative z-10 border-t border-[var(--color-saffron-muted)] border-opacity-10">
      <div className="container mx-auto px-6 md:px-12">
        <div className="flex flex-col md:flex-row items-center gap-16">
          <div className="md:w-1/2">
            <h2 className="text-4xl md:text-5xl font-heading font-bold mb-8 text-[var(--color-text-sanskrit)]">
              The Power of Change
            </h2>
            <p className="text-lg leading-relaxed font-body text-[var(--color-text-secondary)] mb-6">
              "Geeta for GenZ" is a dedicated initiative blending the cosmic elements of the Bhagavad Gita
              with modern transformational needs. It's not just about reading an ancient text; it's about applying
              actionable wisdom to bring profound changes into your life.
            </p>
            <p className="text-lg leading-relaxed font-body text-[var(--color-text-secondary)]">
              Through focused community efforts, interactive learning, and deep introspection, we help you uncover
              your true potential. Our movement focuses on self-realization, duty without attachment, and leading
              a purposeful life.
            </p>
          </div>
          <div className="md:w-1/2 grid grid-cols-2 gap-6 w-full max-w-lg mx-auto">
            {/* Aesthetic placeholder cards representing the cosmos/wisdom */}
            {[
              { title: "Inner Peace", delay: "0", translateY: "translate-y-0" },
              { title: "Mindful Action", delay: "100", translateY: "md:translate-y-8" },
              { title: "Cosmic Truth", delay: "200", translateY: "md:-translate-y-8" },
              { title: "Liberation", delay: "300", translateY: "translate-y-0" },
            ].map((card, idx) => (
              <div
                key={idx}
                className={`h-48 rounded-xl flex items-center justify-center p-6 text-center shadow-none transition-all duration-500 ease-out flex-col
                  bg-[var(--color-sacred-dark-sec)] border border-[rgba(196,113,59,0.06)] 
                  hover:bg-[var(--color-sacred-dark-ter)] hover:border-[rgba(196,113,59,0.12)] hover:-translate-y-0.5
                  ${card.translateY}`}
              >
                <div className="w-8 h-8 rounded-full border border-[var(--color-brass-antique)] border-opacity-30 mb-4 flex items-center justify-center text-[var(--color-brass-antique)] opacity-50 font-heading">✧</div>
                <h3 className="font-heading font-medium text-xl text-[var(--color-text-primary)] tracking-wide">{card.title}</h3>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
