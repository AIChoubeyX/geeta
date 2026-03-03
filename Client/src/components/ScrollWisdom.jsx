import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Button from '../components/Button';

import slide1Img from '../assets/slide1.png';
import slide2Img from '../assets/slide2.png';
import slide3Img from '../assets/slide3.png';
import slide4Img from '../assets/slide4.png';
import slide5Img from '../assets/slide5.png';

gsap.registerPlugin(ScrollTrigger);

const ScrollWisdom = () => {
    const containerRef = useRef(null);
    const slidesRef = useRef([]);

    useEffect(() => {
        // Basic setup
        const mm = gsap.matchMedia();
        const slides = slidesRef.current;

        // We create a ScrollTrigger timeline that scrubs through 5 transitions
        // 6 states total: [0=Init, 1=Slide1, 2=Slide2, 3=Slide3, 4=Slide4, 5=Slide5]

        mm.add("(min-width: 320px)", () => {
            const tl = gsap.timeline({
                scrollTrigger: {
                    trigger: containerRef.current,
                    start: "top top",
                    end: "+=500%", // 5 viewport heights to complete the 5 scrolls
                    scrub: 1.5, // Smooth lag scrub for buttery seamless experience
                    pin: true,
                }
            });

            // Initially, only Slide 0 is visible. Ensure others are hidden properly
            gsap.set(slides.slice(1), { autoAlpha: 0, display: "none" });

            tl.to(slides[0], {
                autoAlpha: 0,
                duration: 1.2,
                ease: "power2.inOut"
            }, 0)
                .fromTo(slides[1], {
                    yPercent: 20,
                    autoAlpha: 0,
                    display: "flex"
                }, {
                    yPercent: 0,
                    autoAlpha: 1,
                    duration: 1.2,
                    ease: "power2.out"
                }, 0.5);

            // TRANSITION 2
            tl.to(slides[1], {
                autoAlpha: 0,
                yPercent: -10,
                duration: 1.2,
                ease: "power2.inOut"
            }, 2)
                .fromTo(slides[2], {
                    yPercent: 20,
                    autoAlpha: 0,
                    display: "flex"
                }, {
                    yPercent: 0,
                    autoAlpha: 1,
                    duration: 1.2,
                    ease: "power2.out"
                }, 2.5);

            // TRANSITION 3
            tl.to(slides[2], {
                autoAlpha: 0,
                yPercent: -10,
                duration: 1.2,
                ease: "power2.inOut"
            }, 4)
                .fromTo(slides[3], {
                    yPercent: 20,
                    autoAlpha: 0,
                    display: "flex"
                }, {
                    yPercent: 0,
                    autoAlpha: 1,
                    duration: 1.2,
                    ease: "power2.out"
                }, 4.5);

            // TRANSITION 4
            tl.to(slides[3], {
                autoAlpha: 0,
                yPercent: -10,
                duration: 1.2,
                ease: "power2.inOut"
            }, 6)
                .fromTo(slides[4], {
                    yPercent: 20,
                    autoAlpha: 0,
                    display: "flex"
                }, {
                    yPercent: 0,
                    autoAlpha: 1,
                    duration: 1.2,
                    ease: "power2.out"
                }, 6.5);

            // TRANSITION 5
            tl.to(slides[4], {
                autoAlpha: 0,
                yPercent: -10,
                duration: 1.2,
                ease: "power2.inOut"
            }, 8)
                .fromTo(slides[5], {
                    yPercent: 20,
                    autoAlpha: 0,
                    display: "flex"
                }, {
                    yPercent: 0,
                    autoAlpha: 1,
                    duration: 1.2,
                    ease: "power2.out"
                }, 9);

            // Add a fade out to the container so it seamlessly blends with next section if needed
            tl.to({}, { duration: 1 }); // Padding

            return () => {
                tl.kill();
            };
        });

        return () => {
            mm.revert();
        };
    }, []);

    return (
        <section ref={containerRef} className="relative w-full h-screen bg-[var(--color-sacred-dark)] overflow-hidden text-[var(--color-text-primary)]">

            {/* STICKY CONTENTS CONTAINER */}
            <div className="relative z-10 w-full h-full flex items-center justify-center pointer-events-none">
                <div className="container mx-auto px-6 lg:px-12 w-full h-full relative pointer-events-auto">

                    {/* SLIDE 0: Initial State */}
                    <div ref={el => slidesRef.current[0] = el} className="absolute inset-0 flex flex-col items-center justify-center text-center">
                        <div className="relative group perspective-1000">
                            <h2 className="text-4xl md:text-6xl font-bold text-[var(--color-text-sanskrit)] mb-4 font-sanskrit sanskrit-text transition-transform duration-500">
                                योगस्थः कुरु कर्माणि सङ्गं त्यक्त्वा धनञ्जय
                            </h2>
                            <p className="text-[var(--color-text-secondary)] italic text-xl">
                                (Perform your duty established in yoga, O Arjuna)
                            </p>
                        </div>
                        <div className="absolute bottom-12 flex flex-col items-center opacity-60 transition-opacity duration-[3s] ease-in-out">
                            <span className="text-sm font-ui uppercase tracking-widest text-[var(--color-saffron-muted)]">↓ Scroll to explore</span>
                        </div>
                    </div>

                    <div ref={el => slidesRef.current[1] = el} className="absolute inset-0 flex flex-col md:flex-row items-center justify-center gap-12">
                        <div className="flex-1 w-full max-w-lg aspect-square rounded-2xl border border-[var(--color-saffron-muted)] border-opacity-10 bg-[var(--color-sacred-dark-sec)] flex items-center justify-center p-4 md:p-8 hover:bg-[var(--color-sacred-dark-ter)] transition-colors duration-500 relative overflow-hidden group">
                            <img src={slide1Img} alt="Krishna & Arjuna" className="w-full h-full object-cover rounded-xl transition-opacity duration-700 opacity-90 group-hover:opacity-100" />
                        </div>
                        <div className="flex-1 space-y-6 border-l pointer-events-none border-[var(--color-saffron-muted)] border-opacity-20 pl-6">
                            <span className="text-xs md:text-sm font-ui font-medium tracking-widest text-[var(--color-saffron-light)] uppercase px-3 py-1">
                                📖 18 Chapters · 700 Shlokas · Infinite Wisdom
                            </span>
                            <h3 className="text-4xl md:text-5xl font-heading font-bold text-[var(--color-text-sanskrit)]">
                                Discover Ancient Wisdom
                            </h3>
                            <p className="text-[var(--color-text-secondary)] text-lg md:text-xl font-body leading-relaxed">
                                700 shlokas from the Bhagavad Gita, each explained in a way that actually makes sense to you. No jargon, no boring lectures — just real talk about real life.
                            </p>
                        </div>
                    </div>

                    {/* SLIDE 2: AI-Powered Understanding */}
                    <div ref={el => slidesRef.current[2] = el} className="absolute inset-0 flex flex-col-reverse md:flex-row items-center justify-center gap-12">
                        <div className="flex-1 space-y-6 border-l pointer-events-none border-[var(--color-spirit-blue)] border-opacity-30 pl-6">
                            <span className="text-xs md:text-sm font-ui font-medium tracking-widest text-[var(--color-spirit-blue)] uppercase px-3 py-1">
                                🤖 Groq LLM · Smart Explanations · Modern Analogies
                            </span>
                            <h3 className="text-4xl md:text-5xl font-heading font-bold text-[#7B9BB8]">
                                AI That Speaks Your Language
                            </h3>
                            <p className="text-[var(--color-text-secondary)] text-lg md:text-xl font-body leading-relaxed">
                                Powered by advanced AI, every shloka comes with Gen Z explanations, modern analogies, and real-life examples. It's like having Krishna as your personal life coach.
                            </p>
                        </div>
                        <div className="flex-1 w-full max-w-lg aspect-square rounded-2xl border border-[var(--color-spirit-blue)] border-opacity-10 bg-[var(--color-sacred-dark-sec)] flex items-center justify-center p-4 md:p-8 hover:bg-[var(--color-sacred-dark-ter)] transition-colors duration-500 relative overflow-hidden group">
                            <img src={slide2Img} alt="AI Brain merged with divine lotus" className="w-full h-full object-cover rounded-xl relative z-10 transition-opacity duration-700 opacity-90 group-hover:opacity-100" />
                        </div>
                    </div>

                    {/* SLIDE 3: Listen & Feel */}
                    <div ref={el => slidesRef.current[3] = el} className="absolute inset-0 flex flex-col md:flex-row items-center justify-center gap-12">
                        <div className="flex-1 w-full max-w-lg aspect-square rounded-2xl border border-[var(--color-brass-warm)] border-opacity-10 bg-[var(--color-sacred-dark-sec)] flex items-center justify-center p-4 md:p-8 hover:bg-[var(--color-sacred-dark-ter)] transition-colors duration-500 relative overflow-hidden group">
                            <img src={slide3Img} alt="Cosmic sound waves with Om symbol" className="w-full h-full object-cover rounded-xl relative z-10 transition-opacity duration-700 opacity-90 group-hover:opacity-100" />
                        </div>
                        <div className="flex-1 space-y-6 border-l pointer-events-none border-[var(--color-brass-warm)] border-opacity-30 pl-6">
                            <span className="text-xs md:text-sm font-ui font-medium tracking-widest text-[#C4A882] uppercase px-3 py-1">
                                🎧 AI Audio · Sanskrit Chants · Multi-language
                            </span>
                            <h3 className="text-4xl md:text-5xl font-heading font-bold text-[#C4A882]">
                                Listen to Divine Wisdom
                            </h3>
                            <p className="text-[var(--color-text-secondary)] text-lg md:text-xl font-body leading-relaxed">
                                AI-generated audio narration in multiple voices — Sanskrit chanting, Hindi explanation, and English commentary. Like a spiritual podcast, but for every single shloka.
                            </p>
                        </div>
                    </div>

                    {/* SLIDE 4: Your Spiritual AI Friend */}
                    <div ref={el => slidesRef.current[4] = el} className="absolute inset-0 flex flex-col-reverse md:flex-row items-center justify-center gap-12">
                        <div className="flex-1 space-y-6 border-l pointer-events-none border-[var(--color-spirit-green)] border-opacity-30 pl-6 relative">
                            <span className="text-xs md:text-sm font-ui font-medium tracking-widest text-[var(--color-spirit-green)] uppercase px-3 py-1">
                                💬 AI Chatbot · Mood Matching · Life Guidance
                            </span>
                            <h3 className="text-4xl md:text-5xl font-heading font-bold text-[#7BA88F]">
                                Ask Krishna Anything
                            </h3>
                            <p className="text-[var(--color-text-secondary)] text-lg md:text-xl font-body leading-relaxed">
                                Feeling anxious? Confused about life? Lost motivation? Chat with our AI Krishna — it responds with Gita's timeless wisdom in a way that hits different. Your 24/7 spiritual buddy.
                            </p>
                        </div>
                        <div className="flex-1 w-full max-w-lg aspect-square rounded-2xl border border-[var(--color-spirit-green)] border-opacity-10 bg-[var(--color-sacred-dark-sec)] flex items-center justify-center p-4 md:p-8 hover:bg-[var(--color-sacred-dark-ter)] transition-colors duration-500 relative overflow-hidden group">
                            <img src={slide4Img} alt="Chat interface with cosmic Krishna AI" className="w-full h-full object-cover rounded-xl relative z-10 transition-opacity duration-700 opacity-90 group-hover:opacity-100" />
                        </div>
                    </div>

                    {/* SLIDE 5: Join the Movement */}
                    <div ref={el => slidesRef.current[5] = el} className="absolute inset-0 flex flex-col items-center justify-center text-center gap-6 w-full max-w-5xl mx-auto px-4">
                        <div className="w-full relative rounded-2xl overflow-hidden mb-2 border border-[var(--color-saffron-muted)] border-opacity-10 aspect-[21/9] max-h-[30vh]">
                            <img src={slide5Img} alt="Join the Movement" className="absolute inset-0 w-full h-full object-cover opacity-60 mix-blend-screen" />
                            <div className="absolute inset-0 bg-gradient-to-t from-[var(--color-sacred-dark)] via-transparent to-transparent"></div>
                            <div className="absolute inset-0 bg-gradient-to-b from-[var(--color-sacred-dark)]/50 via-transparent to-transparent"></div>
                        </div>

                        <h3 className="text-4xl md:text-6xl lg:text-7xl font-bold font-heading text-[var(--color-text-sanskrit)] relative z-10 mt-[-40px]">
                            Begin Your Journey Today
                        </h3>
                        <p className="text-[var(--color-text-secondary)] text-xl md:text-2xl font-body leading-relaxed max-w-2xl">
                            Join thousands of Gen Z seekers who are discovering that ancient wisdom is the ultimate life hack.
                        </p>

                        <div className="flex flex-col sm:flex-row gap-6 mt-8">
                            <Button variant="primary" className="px-10 py-5 text-xl font-bold rounded-full group">
                                Start Exploring
                            </Button>
                            <Button variant="secondary" className="px-10 py-5 text-xl font-bold rounded-full">
                                View on GitHub
                            </Button>
                        </div>

                        <div className="mt-12 flex flex-wrap justify-center gap-4 md:gap-8 text-sm md:text-base font-medium font-ui text-[var(--color-text-tertiary)]">
                            <span className="flex items-center gap-2"><span className="text-[var(--color-saffron-muted)]">18</span> Chapters</span>
                            <span className="opacity-30">|</span>
                            <span className="flex items-center gap-2"><span className="text-[var(--color-saffron-muted)]">700</span> Shlokas</span>
                            <span className="opacity-30">|</span>
                            <span className="flex items-center gap-2"><span className="text-[var(--color-saffron-muted)]">∞</span> Wisdom</span>
                            <span className="opacity-30">|</span>
                            <span className="flex items-center gap-2"><span className="text-[var(--color-saffron-muted)]">100%</span> Free</span>
                        </div>
                    </div>

                </div>
            </div>

            {/* Dark gradient fade at bottom to transition to next section */}
            <div className="absolute bottom-0 left-0 w-full h-32 bg-gradient-to-t from-[var(--color-sacred-dark)] to-transparent z-20 pointer-events-none"></div>
        </section>
    );
};

export default ScrollWisdom;
