import { useState, useEffect, useRef } from 'react';
import InfiniteScroll from './components/InfiniteScroll';
import SpotlightCard from './components/SpotlightCard';
import StaggeredMenu from './components/StaggeredMenu';
import './App.css';

function App() {
  

  // Scroll animations
  useEffect(() => {
    const animatedElements = document.querySelectorAll("[data-animate]");
    
    const revealObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            revealObserver.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.18 }
    );

    animatedElements.forEach((el) => revealObserver.observe(el));

    return () => {
      animatedElements.forEach((el) => revealObserver.unobserve(el));
    };
  }, []);

  // Shiny text initialization
  useEffect(() => {
    const shinyTextElements = document.querySelectorAll('[data-shiny-text]');
    
    shinyTextElements.forEach((element) => {
      element.classList.add('shiny-text');
      
      const speed = element.dataset.shinyText;
      if (speed === 'slow') {
        element.classList.add('shiny-slow');
      } else if (speed === 'fast') {
        element.classList.add('shiny-fast');
      }
    });
  }, []);

  const menuItems = [
    { label: 'Experience', ariaLabel: 'See my experience', link: '#experience' },
    { label: 'Work', ariaLabel: 'View my work', link: '#work' },
    { label: 'Process', ariaLabel: 'Learn about my process', link: '#process' },
    { label: 'Testimonials', ariaLabel: 'Read testimonials', link: '#testimonials' },
    { label: 'Contact', ariaLabel: 'Get in touch', link: '#contact' }
  ];

  const socialItems = [
    { label: 'LinkedIn', link: 'www.linkedin.com/in/wee-kiat-tan-552769197' },
    { label: 'GitHub', link: 'https://github.com/weekiatscis' },
    { label: 'Email', link: 'mailto:weekiat.tan.2023@smu.edu.sg' }
  ];

  return (
    <>
      <StaggeredMenu
        position="left"
        items={menuItems}
        socialItems={socialItems}
        displaySocials={true}
        displayItemNumbering={true}
        menuButtonColor="#1a1a1a"
        openMenuButtonColor="#000"
        changeMenuColorOnOpen={true}
        colors={['#f0f0f5', '#ffffff']}
        accentColor="#77A8A8"
        isFixed={true}
      />

      <header className="site-header">
        <HeroSection />
      </header>

      <main>
        <MetricsSection />
        <ExperienceSection />
        <CaseStudiesSection />
        <ProcessSection />
        <TestimonialsSection />
      </main>

      <footer id="contact" className="contact" data-animate="rise">
        <div className="contact__content">
          <h2 data-blur-text="words">Let's build the next defining product experience.</h2>
          <p>Currently partnering with teams shaping intelligent systems, spatial computing, and purposeful wellness.</p>
          <div className="contact__actions">
            <a className="btn btn--solid" href="mailto:weekiat.tan.2023@smu.edu.sg">weekiat.tan.2023@smu.edu.sg</a>
            <a className="btn btn--ghost" href="#" download>Download Resume</a>
          </div>
        </div>
      </footer>
    </>
  );
}

function HeroSection() {
  const heroRef = useRef(null);

  useEffect(() => {
    const heroSection = heroRef.current;
    if (!heroSection) return;

    const setGradientFromEvent = (clientX, clientY) => {
      const rect = heroSection.getBoundingClientRect();
      const x = ((clientX - rect.left) / rect.width) * 100;
      const y = ((clientY - rect.top) / rect.height) * 100;
      heroSection.style.setProperty("--mx", `${Math.max(0, Math.min(100, x))}%`);
      heroSection.style.setProperty("--my", `${Math.max(0, Math.min(100, y))}%`);
    };

    const handleMouseMove = (event) => {
      setGradientFromEvent(event.clientX, event.clientY);
    };

    const handleTouchMove = (event) => {
      const touch = event.touches && event.touches[0];
      if (!touch) return;
      setGradientFromEvent(touch.clientX, touch.clientY);
    };

    const handleMouseLeave = () => {
      heroSection.style.removeProperty("--mx");
      heroSection.style.removeProperty("--my");
    };

    heroSection.addEventListener("mousemove", handleMouseMove);
    heroSection.addEventListener("touchmove", handleTouchMove, { passive: true });
    heroSection.addEventListener("mouseleave", handleMouseLeave);

    return () => {
      heroSection.removeEventListener("mousemove", handleMouseMove);
      heroSection.removeEventListener("touchmove", handleTouchMove);
      heroSection.removeEventListener("mouseleave", handleMouseLeave);
    };
  }, []);

  return (
    <section className="hero" data-parallax ref={heroRef} style={{ position: 'relative' }}>
      {/* Background Infinite Scroll */}
      <div style={{ 
        position: 'absolute',
        right: 0,
        top: 0,
        height: '100vh', 
        width: '50vw',
        zIndex: 1
      }}>
        <InfiniteScroll
          items={[
            { content: "Product Design" },
            { content: "User Research" },
            { content: "Prototyping" },
            { content: "Design Systems" },
            { content: "Figma Expert" },
            { content: "React/Vue" },
            { content: "Accessibility" },
            { content: "UX Strategy" },
            { content: "Design Thinking" },
            { content: "Wireframing" },
            { content: "User Testing" },
            { content: "Visual Design" },
            { content: "Interaction Design" },
            { content: "Front-end Dev" }
          ]}
          width="100%"
          itemMinHeight={180}
          isTilted={true}
          tiltDirection='left'
          autoplay={true}
          autoplaySpeed={0.1}
          autoplayDirection="down"
          pauseOnHover={true}
        />
      </div>

      {/* Hero Content */}
      <div className="hero__content" style={{ position: 'relative', zIndex: 10, pointerEvents: 'none' }}>
        <div className="hero__text" data-animate="rise" style={{ pointerEvents: 'auto' }}>
          <p className="hero__eyebrow">Product Design Intern · Singapore</p>
          <DecryptText speed={30} loop={false}>
            Actively seeking internships to turn ideas into <span data-shiny-text style={{fontWeight: 600}}>reliable</span>, <span data-shiny-text style={{fontWeight: 700}}>user-first products</span>.
          </DecryptText>
          <p className="hero__body">
            I design and build <span data-shiny-text style={{fontWeight: 600}}>practical</span>, <span data-shiny-text style={{fontWeight: 600}}>human-centred</span> products that are <span data-shiny-text style={{fontWeight: 600}}>backed by data</span>. My toolkit spans <span style={{fontWeight: 500}}>Figma</span> and <span style={{fontWeight: 500}}>Design Thinking</span> through to <span style={{fontWeight: 500}}>React/Vue</span> front-ends.
          </p>
          <div className="hero__actions">
            <a href="#work" className="btn btn--solid">View Selected Work</a>
            <a href="#contact" className="btn btn--ghost"><span data-shiny-text>Download Resume</span></a>
          </div>
        </div>
      </div>
    </section>
  );
}

function MetricsSection() {
  return (
    <section className="metrics" data-animate="fade">
      <div className="metrics__grid">
        <Counter label="Years crafting products" target={12} />
        <Counter label="Products shipped" target={28} />
        <Counter label="Patents & awards" target={9} />
        <Counter label="Customer NPS lift" target={24} suffix=" pts" />
      </div>
    </section>
  );
}

function Counter({ label, target, suffix = '' }) {
  const [count, setCount] = useState(0);
  const counterRef = useRef(null);
  const [hasAnimated, setHasAnimated] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting && !hasAnimated) {
            setHasAnimated(true);
            const duration = 1200;
            const startTimestamp = performance.now();

            const step = (now) => {
              const progress = Math.min((now - startTimestamp) / duration, 1);
              const eased = 1 - Math.pow(1 - progress, 3);
              const value = Math.floor(eased * target);
              setCount(value);
              if (progress < 1) {
                requestAnimationFrame(step);
              }
            };

            requestAnimationFrame(step);
          }
        });
      },
      { threshold: 0.6 }
    );

    if (counterRef.current) {
      observer.observe(counterRef.current);
    }

    return () => {
      if (counterRef.current) {
        observer.unobserve(counterRef.current);
      }
    };
  }, [target, hasAnimated]);

  return (
    <article className="metric" ref={counterRef}>
      <span className="metric__label">{label}</span>
      <span className={`metric__value ${suffix ? 'metric__value--suffix' : ''}`}>{count}{suffix}</span>
    </article>
  );
}

function ExperienceSection() {
  const timelineRef = useRef(null);

  useEffect(() => {
    const timelineEl = timelineRef.current;
    if (!timelineEl) return;

    const markerEls = timelineEl.querySelectorAll('.timeline-marker');
    const itemEls = timelineEl.querySelectorAll('.timeline-item');

    function updateTimelineProgress() {
      if (!timelineEl) return;
      const rect = timelineEl.getBoundingClientRect();
      const viewportH = window.innerHeight || document.documentElement.clientHeight;

      // Calculate progress within the viewport
      const total = rect.height + viewportH;
      const start = viewportH - 80;
      const visible = Math.min(Math.max(start - rect.top, 0), total);
      let progress = visible / total;
      progress = Math.max(0, Math.min(1, progress));

      timelineEl.style.setProperty('--progress', progress.toFixed(4));

      // Activate markers whose center is above the fill height
      const timelineTop = rect.top + window.scrollY;
      const fillPx = rect.height * progress;
      markerEls.forEach((marker) => {
        const y = marker.getBoundingClientRect().top + window.scrollY - timelineTop + marker.offsetHeight / 2;
        if (y <= fillPx) {
          marker.classList.add('is-active');
        } else {
          marker.classList.remove('is-active');
        }
      });

      // Reveal items as they become active
      itemEls.forEach((item) => {
        const itemRect = item.getBoundingClientRect();
        const mid = itemRect.top + itemRect.height / 2;
        const timelineMid = rect.top + rect.height * progress;
        const active = mid <= timelineMid;
        item.classList.toggle('is-active', active);
      });
    }

    // Use rAF for smooth updates
    let timelineTicking = false;
    function onTimelineScrollOrResize() {
      if (!timelineTicking) {
        window.requestAnimationFrame(() => {
          updateTimelineProgress();
          timelineTicking = false;
        });
        timelineTicking = true;
      }
    }

    window.addEventListener('scroll', onTimelineScrollOrResize, { passive: true });
    window.addEventListener('resize', onTimelineScrollOrResize);
    updateTimelineProgress();

    return () => {
      window.removeEventListener('scroll', onTimelineScrollOrResize);
      window.removeEventListener('resize', onTimelineScrollOrResize);
    };
  }, []);

  return (
    <section id="experience" className="experience">
      <header className="section-heading" data-animate="rise">
        <p className="section-heading__eyebrow" data-shiny-text="slow">Professional experience</p>
        <BlurText mode="words">Leading product outcomes across public and private innovation teams.</BlurText>
      </header>
      <div className="timeline" ref={timelineRef}>
        <TimelineItem
          logo="/assets/logos/gic.jpg"
          title="Product Designer"
          company="Government Investment Corporation"
          period="May 2025 – Present"
          description="Designing user-centric products and interfaces; partnering with cross-functional teams to validate concepts, run usability tests, and deliver production-ready designs."
          details={[
            "Built scalable design system tokens and components",
            "Rapid prototyping in Figma; validated with usability tests",
            "Worked closely with engineers on accessible, production-ready UI"
          ]}
        />
        <TimelineItem
          logo="/assets/logos/smua.jpg"
          title="Student Assistant"
          company="Singapore Management University Academy"
          period="April 2024 – Present"
          description="Supporting academic operations and learner experience, coordinating course logistics, and assisting with materials, events, and stakeholder communication."
          details={[
            "Coordinated schedules, venues, and materials for courses",
            "Provided on-site and remote learner support",
            "Streamlined documentation and communications"
          ]}
        />
        <TimelineItem
          logo="/assets/logos/sanmina.jpg"
          title="Human Resources Intern"
          company="Sanmina SCI Inc."
          period="April 2021 – July 2021"
          description="Assisted HR with recruitment coordination, onboarding, and employee records while improving internal workflows and documentation."
          details={[
            "Coordinated interviews and candidate communications",
            "Supported onboarding and maintained employee records",
            "Helped digitize HR processes and templates"
          ]}
        />
      </div>
    </section>
  );
}

function TimelineItem({ logo, title, company, period, description, details }) {
  return (
    <div className="timeline-item">
      <div className="timeline-marker"></div>
      <div className="timeline-content">
        {/* Header with logo and title */}
        <div className="timeline-header">
          <div className="timeline-logo-wrapper">
            <img className="timeline-logo" src={logo} alt={`${company} logo`} loading="lazy" />
          </div>
          <div className="timeline-headings">
            <h3 className="timeline-title">{title}</h3>
            <p className="timeline-company">{company}</p>
          </div>
        </div>
        
        {/* Period with improved spacing */}
        <div className="timeline-meta">
          <span className="timeline-period">{period}</span>
        </div>
        
        {/* Description with better line height */}
        <p className="timeline-description">{description}</p>
      </div>
      
      {/* Detail panel */}
      <div className="timeline-detail">
        <div className="detail-header">
          <h4 className="detail-title">Key Contributions</h4>
        </div>
        <ul className="detail-list">
          {details.map((detail, index) => (
            <li key={index}>
              <span className="detail-bullet">→</span>
              <span className="detail-text">{detail}</span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

function CaseStudiesSection() {
  return (
    <section id="work" className="case-studies">
      <header className="section-heading" data-animate="rise">
        <p className="section-heading__eyebrow" data-shiny-text="slow">Selected work</p>
        <BlurText mode="words">Shaping end-to-end experiences that ship and scale.</BlurText>
      </header>
      <div className="case-studies__list">
        <CaseCard
          role="Lead Designer · 2023"
          title="Spatial Commerce OS"
          summary="Orchestrated a multi-device shopping platform that blends AR, in-store, and mobile to create a continuous retail experience."
          details={[
            { label: "Outcome", text: "32% conversion lift and 18-point NPS growth." },
            { label: "Contribution", text: "Spearheaded service blueprinting, prototyping, and shipping V1 across 4 device surfaces." },
            { label: "Team", text: "2 PMs, 6 engineers, research, motion, brand." }
          ]}
        />
        <CaseCard
          alt
          role="Product Design Lead · 2022"
          title="HomeOS Connected Living"
          summary="Built an adaptive interface for the modern smart home, prioritizing calm technology and privacy-first design."
          details={[
            { label: "Outcome", text: "2.3× daily active engagement within first 90 days." },
            { label: "Contribution", text: "Drove design system foundations, accessibility, and cross-platform orchestration." },
            { label: "Team", text: "Platform PM, 8 engineers, data science, industrial design." }
          ]}
        />
        <CaseCard
          role="Principal Designer · 2021"
          title="Pulse Health Companion"
          summary="Delivered a proactive health insights companion with real-time biometrics, contextual insights, and mindful guidance."
          details={[
            { label: "Outcome", text: "41% improvement in adherence to wellness goals." },
            { label: "Contribution", text: "Synthesized research, defined product narrative, designed motion system & shipped V2." },
            { label: "Team", text: "Clinical partners, research, ML, hardware." }
          ]}
        />
      </div>
    </section>
  );
}

function CaseCard({ role, title, summary, details, alt }) {
  return (
    <article className={`case-card ${alt ? 'case-card--alt' : ''}`} data-animate="fade">
      <div className="case-card__meta">
        <p className="case-card__role" data-shiny-text="slow">{role}</p>
        <h3>{title}</h3>
        <p className="case-card__summary">{summary}</p>
      </div>
      <ul className="case-card__details">
        {details.map((detail, index) => (
          <li key={index}><strong>{detail.label}:</strong> {detail.text}</li>
        ))}
      </ul>
    </article>
  );
}

function ProcessSection() {
  return (
    <section id="process" className="process" data-animate="fade">
      <header className="section-heading">
        <p className="section-heading__eyebrow" data-shiny-text="slow">Design operating system</p>
        <BlurText mode="words">Scaling quality through a considered, measurable process.</BlurText>
      </header>
      <div className="process__track" data-scroll-hint>
        <ProcessCard number="01" title="Discover" description="Frame the problem through immersive research, analytics, and stakeholder workshops to align on the opportunity worth pursuing." />
        <ProcessCard number="02" title="Define" description="Translate insights into clear product narratives, success metrics, and experience principles that anchor decision-making." />
        <ProcessCard number="03" title="Design" description="Prototype high-fidelity flows and motion systems that articulate the end vision, iterating with cross-functional partners." />
        <ProcessCard number="04" title="Deliver" description="Shepherd production, ensure QA coverage, and measure against defined outcomes to inform the next iteration." />
      </div>
    </section>
  );
}

function ProcessCard({ number, title, description }) {
  return (
    <SpotlightCard className="process__card" spotlightColor="rgba(15, 93, 240, 0.2)" data-animate="rise">
      <span>{number}</span>
      <h3>{title}</h3>
      <p>{description}</p>
    </SpotlightCard>
  );
}

function TestimonialsSection() {
  return (
    <section id="testimonials" className="testimonials">
      <header className="section-heading" data-animate="rise">
        <p className="section-heading__eyebrow" data-shiny-text="slow">Partner voices</p>
        <BlurText mode="words">Trusted collaborator across product, engineering, and leadership.</BlurText>
      </header>
      <div className="testimonials__wrap">
        <Testimonial
          quote="Weekiat combines visionary storytelling with rigor in execution. Our launch would not have shipped with this level of polish without him."
          name="Amelia Chen"
          title="VP of Product, Nova Labs"
        />
        <Testimonial
          quote="He creates a culture of craft and empathy. Weekiat connects the dots from customer insight to technical feasibility like few designers can."
          name="Jordan Miles"
          title="Director of Engineering, Lumen"
        />
        <Testimonial
          quote="A rare leader who balances product strategy with delightful details. Stakeholders feel heard, and users feel seen."
          name="Priya Desai"
          title="Head of Research, Aria Health"
        />
      </div>
    </section>
  );
}

function Testimonial({ quote, name, title }) {
  return (
    <figure className="testimonial" data-animate="fade">
      <blockquote>{quote}</blockquote>
      <figcaption>
        <span className="testimonial__name">{name}</span>
        <span className="testimonial__title">{title}</span>
      </figcaption>
    </figure>
  );
}

// Text Animation Components
function BlurText({ children, mode = 'words' }) {
  const ref = useRef(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setIsVisible(true);
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.2 }
    );

    if (ref.current) {
      observer.observe(ref.current);
    }

    return () => {
      if (ref.current) {
        observer.unobserve(ref.current);
      }
    };
  }, []);

  const renderText = () => {
    if (typeof children !== 'string') return children;

    if (mode === 'words') {
      const words = children.split(' ');
      return words.map((word, index) => (
        <span key={index}>
          <span className="blur-text-word">{word}</span>
          {index < words.length - 1 && ' '}
        </span>
      ));
    }
    return children;
  };

  return (
    <h2 ref={ref} className={`blur-text ${isVisible ? 'is-visible' : ''}`} data-blur-text={mode}>
      {renderText()}
    </h2>
  );
}

function DecryptText({ children, speed = 30, loop = false, loopDelay = 3000 }) {
  const ref = useRef(null);
  const [displayText, setDisplayText] = useState('');
  const intervalRef = useRef(null);
  const timeoutRef = useRef(null);
  const hasAnimated = useRef(false);

  useEffect(() => {
    const text = typeof children === 'string' ? children : ref.current?.textContent || '';
    setDisplayText(text); // Start with final text to establish height
    
    const runDecryptAnimation = () => {
      const characters = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789!@#$%^&*';
      let iteration = 0;

      if (intervalRef.current) clearInterval(intervalRef.current);

      intervalRef.current = setInterval(() => {
        setDisplayText(
          text
            .split('')
            .map((char, index) => {
              if (char === ' ') return ' ';
              if (index < iteration) return text[index];
              return characters[Math.floor(Math.random() * characters.length)];
            })
            .join('')
        );

        iteration++;

        if (iteration > text.length) {
          clearInterval(intervalRef.current);
          setDisplayText(text);
          
          // Loop the animation if enabled
          if (loop) {
            timeoutRef.current = setTimeout(() => {
              runDecryptAnimation();
            }, loopDelay);
          }
        }
      }, speed);
    };

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting && !hasAnimated.current) {
            hasAnimated.current = true;
            runDecryptAnimation();
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.2 }
    );

    const element = ref.current;
    if (element) {
      observer.observe(element);
    }

    return () => {
      if (intervalRef.current) clearInterval(intervalRef.current);
      if (timeoutRef.current) clearTimeout(timeoutRef.current);
      if (element) {
        observer.unobserve(element);
      }
    };
  }, [children, speed, loop, loopDelay]);

  return (
    <div style={{ position: 'relative', width: '100%' }}>
      {/* Hidden element to maintain height and width */}
      <h1 aria-hidden="true" style={{ 
        visibility: 'hidden',
        pointerEvents: 'none'
      }}>
        {children}
      </h1>
      {/* Visible animated text */}
      <h1 ref={ref} className="decrypt-text" data-decrypt-text={speed} style={{
        position: 'absolute',
        top: 0,
        left: 0,
        width: '100%',
        wordBreak: 'break-word',
        overflowWrap: 'break-word'
      }}>
        {displayText || children}
      </h1>
    </div>
  );
}

export default App;
