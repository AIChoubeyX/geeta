import React from 'react';

const Features = () => {
  const features = [
    {
      title: "Wisdom Workshops",
      description: "Engage in deep-dive webinars that extract actionable principles from the cosmic teachings.",
      icon: "🌌"
    },
    {
      title: "Community Outreach",
      description: "Apply your learnings by contributing to social causes that matter and drive actual change.",
      icon: "🤝"
    },
    {
      title: "Guided Meditation",
      description: "Connect with your inner self through daily guided sessions focused on clarity and peace.",
      icon: "🧘"
    }
  ];

  return (
    <section className="py-24 bg-[var(--color-sacred-dark)] border-t border-[var(--color-saffron-muted)] border-opacity-10">
      <div className="container mx-auto px-6 md:px-12 text-center">
        <h2 className="text-4xl md:text-5xl font-heading font-bold mb-6 text-[var(--color-text-sanskrit)]">Transformative Paths</h2>
        <p className="text-lg md:text-xl font-body text-[var(--color-text-secondary)] mb-16 max-w-2xl mx-auto leading-relaxed">
          Embark on three unique pathways crafted to elevate your physical, mental, and spiritual states.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
          {features.map((feature, idx) => (
            <div key={idx} className="bg-[var(--color-sacred-dark-sec)] p-8 rounded-2xl shadow-none hover:bg-[var(--color-sacred-dark-ter)] transition-all duration-400 ease-out border border-[rgba(196,113,59,0.06)] hover:border-[rgba(196,113,59,0.12)] hover:-translate-y-0.5">
              <div className="text-5xl mb-6 opacity-80 mix-blend-luminosity grayscale sepia-[.3]">{feature.icon}</div>
              <h3 className="text-2xl font-heading font-bold mb-4 text-[var(--color-text-primary)]">{feature.title}</h3>
              <p className="font-body text-[var(--color-text-secondary)] leading-relaxed">
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Features;
