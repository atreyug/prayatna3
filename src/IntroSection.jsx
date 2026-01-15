import { useEffect, useRef } from "react";

export default function IntroSection() {
  const gridRef = useRef(null);

  useEffect(() => {
    const node = gridRef.current;
    if (!node) return;

    const observer = new IntersectionObserver(
      entries => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            node.classList.add("cards-in-view");
          } else {
            node.classList.remove("cards-in-view");
          }
        });
      },
      { threshold: 0.3 }
    );

    observer.observe(node);

    return () => observer.disconnect();
  }, []);

  return (
    <section className="intro-section" id="about">
      <div className="intro-overlay"></div>

      <div className="intro-inner">
        <div className="intro-card">
          <h2 className="intro-title">What is Prayatna 3.0?</h2>

          <p>
            Acropolis Institute of Technology and Research proudly announces the
            return of Prayatna, our signature nationwide hackathon, organized by
            the AITR ACM and AITR ACM-W student chapters. Building on the
            unparalleled success of its inaugural edition, Prayatna 3.0 promises
            to be bigger, bolder, and more transformative, inviting tech
            enthusiasts from every corner of the country to join this thrilling
            journey of innovation. This edition raises the bar with an enhanced structure, fresh and exciting challenges, and unparalleled resources to empower participants. Prayatna 3.0 is a space where your ideas turn into solutions, teamwork sparks innovation, and real change begins.
          </p>

          <p>
            Step into a realm of limitless possibilities. Test your boundaries,
            collaborate with the brightest minds, and craft solutions that make
            a difference. Prayatna 3.0 is not just about coding, it is about
            building the future, one idea at a time. This 36-hour hackathon will
            challenge you to innovate, solve, and push the boundaries of what is
            possible. Join us, and be part of a legacy that transforms
            creativity into impact and dreams into reality. The future starts
            here.
          </p>
        </div>

        
      </div>
    </section>
  );
}
