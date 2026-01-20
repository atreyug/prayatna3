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
            Acropolis Institute of Technology and Research announces Prayatna 3.0, the third edition of its nationwide flagship hackathon, organized by the AITR ACM, ACM-W & ACM SIGAI. Designed as a high-intensity, build-focused experience, Prayatna brings together students from across the country to tackle meaningful problems through technology. With a refined structure, stronger mentorship, and an emphasis on real-world execution, Prayatna 3.0 creates an environment where ideas are tested, teams are challenged, and solutions take shape.
          </p>

          <p>
            This 36-hour onsite hackathon is about more than writing code. It is about thinking critically, collaborating under pressure, and transforming concepts into working outcomes. Prayatna 3.0 invites innovators to push their limits, learn by doing, and create solutions with tangible impact turning ambition into action and creativity into results.
          </p>
        </div>

        
      </div>
    </section>
  );
}
