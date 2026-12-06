import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import {
  Factory,
  Truck,
  BadgeIndianRupee,
  Headphones,
  PackageCheck,
  ArrowUpRight,
  ShieldCheck,
} from 'lucide-react';
import founderImg from '../../assets/founder.jpg';
import './AboutUs.css';

gsap.registerPlugin(ScrollTrigger);

const COMMITMENTS = [
  {
    id: 'manufacturing',
    title: 'Manufacturing',
    badge: '10–15 Days',
    icon: Factory,
    description:
      'Usually 10–15 days from production start. Design and artwork approval time is additional.',
    highlight: 'Precision-crafted batches',
  },
  {
    id: 'delivery',
    title: 'Pan-India Delivery',
    badge: '10–15 Days',
    icon: Truck,
    description:
      'Approximately 10–15 days in transit, depending on your delivery PIN code and regional hub.',
    highlight: 'Nationwide reach',
  },
  {
    id: 'pricing',
    title: 'Transparent Pricing',
    badge: 'Zero Hidden Fees',
    icon: BadgeIndianRupee,
    description:
      'Prices depend on material, quality, and quantity—larger orders get better rates. Quoted prices include applicable taxes, shipping, and dispatch costs with no hidden add-ons.',
    highlight: 'All-inclusive quotes',
  },
  {
    id: 'support',
    title: 'Customer Support',
    badge: '1–2 Days',
    icon: Headphones,
    description:
      'We generally respond within 1–2 business days. Sundays are non-working days so our team can recharge.',
    highlight: 'Dedicated assistance',
  },
  {
    id: 'dispatch',
    title: 'After Dispatch',
    badge: 'Carrier Support',
    icon: PackageCheck,
    description:
      'Transit is handled by our transport or courier partner. While transit losses are outside our responsibility, we’ll actively help coordinate with the carrier when needed.',
    highlight: 'Guided coordination',
  },
];

const STATS = [
  { value: '2 Gen', label: 'Packaging Heritage' },
  { value: 'Low MOQs', label: 'Startup Friendly' },
  { value: '100%', label: 'Transparent Pricing' },
];

export default function AboutUs() {
  const sectionRef = useRef(null);
  const founderImgRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // 1. Header entrance
      gsap.from('.js-about-header-reveal', {
        y: 32,
        opacity: 0,
        duration: 0.8,
        stagger: 0.1,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: '.about-header-grid',
          start: 'top 82%',
          once: true,
        },
      });

      // 2. Founder showcase split reveal
      gsap.from('.js-founder-frame', {
        scale: 0.96,
        y: 36,
        opacity: 0,
        duration: 0.95,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: '.about-founder-showcase',
          start: 'top 80%',
          once: true,
        },
      });

      gsap.from('.js-story-reveal', {
        y: 28,
        opacity: 0,
        duration: 0.8,
        stagger: 0.1,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: '.about-founder-showcase',
          start: 'top 78%',
          once: true,
        },
      });

      // Subtle scrub parallax on founder portrait
      if (founderImgRef.current) {
        gsap.fromTo(
          founderImgRef.current,
          { yPercent: -5, scale: 1.08 },
          {
            yPercent: 5,
            scale: 1.08,
            ease: 'none',
            scrollTrigger: {
              trigger: '.about-founder-showcase',
              start: 'top bottom',
              end: 'bottom top',
              scrub: true,
            },
          }
        );
      }

      // 3. Commitment cards stagger
      gsap.from('.js-commit-card', {
        y: 30,
        opacity: 0,
        duration: 0.7,
        stagger: 0.08,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: '.about-commitment-grid',
          start: 'top 82%',
          once: true,
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section id="about" ref={sectionRef} className="about-section">
      <div className="about-ambient-orb about-orb-1" aria-hidden="true" />
      <div className="about-ambient-orb about-orb-2" aria-hidden="true" />

      <div className="about-container">
        {/* Top Editorial Header */}
        <div className="about-header-grid">
          <div className="about-header-left">
            <span className="about-kicker js-about-header-reveal">
              About PackAdda
            </span>
            <h2 className="about-headline js-about-header-reveal">
              Built on{' '}
              <span className="about-headline-serif">two generations</span> of
              packaging mastery.
            </h2>
          </div>

          <div className="about-header-right">
            <p className="about-lead js-about-header-reveal">
              PackAdda aims to make quality packaging accessible across India.
              Our vision is to support small businesses and startups with
              reliable, affordable packaging and{' '}
              <strong>low minimum order quantities (MOQs)</strong>, helping them
              grow without heavy initial investments.
            </p>
          </div>
        </div>

        {/* Large Editorial Founder & Brand Identity Showcase */}
        <div className="about-founder-showcase">
          <div className="about-founder-media js-founder-frame">
            <img
              ref={founderImgRef}
              src={founderImg}
              alt="Founder of PackAdda"
              className="about-founder-photo"
            />
            <div className="about-founder-gradient" aria-hidden="true" />
            <div className="about-founder-overlay-badge">
              <ShieldCheck size={20} className="about-overlay-icon" />
              <div>
                <div className="about-overlay-title">Founder, PackAdda</div>
                <div className="about-overlay-sub">
                  Two Generations of Packaging Craft
                </div>
              </div>
            </div>
          </div>

          <div className="about-founder-story">
            <span className="about-story-kicker js-story-reveal">
              Our Vision &amp; Identity
            </span>
            <h3 className="about-story-title js-story-reveal">
              Big-brand packaging quality, sized for emerging Indian brands.
            </h3>
            <p className="about-story-desc js-story-reveal">
              Whether you’re shipping your first 500 units or scaling pan-India,
              you shouldn’t have to lock up capital in massive inventories. We
              combine generational manufacturing know-how with modern,
              startup-friendly MOQs—so every package you ship carries trust.
            </p>

            <div className="about-stats-row js-story-reveal">
              {STATS.map((stat, idx) => (
                <div key={idx} className="about-stat-item">
                  <div className="about-stat-value">{stat.value}</div>
                  <div className="about-stat-label">{stat.label}</div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Our Commitment Section */}
        <div className="about-commitment-header">
          <span className="about-kicker">Our Commitment</span>
          <h3 className="about-section-title">
            Clear timelines. Honest pricing.{' '}
            <span className="about-headline-serif">Zero surprises.</span>
          </h3>
        </div>

        <div className="about-commitment-grid">
          {COMMITMENTS.map((item, idx) => {
            const Icon = item.icon;
            return (
              <article
                key={item.id}
                className={`about-commit-card js-commit-card ${
                  idx === 2 ? 'about-commit-card--featured' : ''
                }`}
              >
                <div className="about-commit-top">
                  <div className="about-commit-icon-wrap">
                    <Icon size={20} strokeWidth={1.8} />
                  </div>
                  <span className="about-commit-badge">{item.badge}</span>
                </div>

                <h4 className="about-commit-title">{item.title}</h4>
                <p className="about-commit-desc">{item.description}</p>

                <div className="about-commit-footer">
                  <span className="about-commit-highlight">
                    {item.highlight}
                  </span>
                  <ArrowUpRight size={16} className="about-commit-arrow" />
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
