import { useEffect, useRef } from "react";

export default function Home() {
  const homeRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      if (homeRef.current) {
        const rect = homeRef.current.getBoundingClientRect();
        const centerX = rect.width / 2;
        const centerY = rect.height / 2;

        // Calculate offset from center (reduced movement)
        const offsetX = (e.clientX - centerX) * 0.1;
        const offsetY = (e.clientY - centerY) * 0.1;

        // Calculate distance from center (0 to 1, where 1 is edge of screen)
        const distanceX = Math.abs(e.clientX - centerX) / centerX;
        const distanceY = Math.abs(e.clientY - centerY) / centerY;
        const distance = Math.min(Math.sqrt(distanceX * distanceX + distanceY * distanceY), 1);

        homeRef.current.style.setProperty("--mouse-x", `${centerX + offsetX}px`);
        homeRef.current.style.setProperty("--mouse-y", `${centerY + offsetY}px`);
        homeRef.current.style.setProperty("--distance-from-center", `${distance}`);
      }
    };

    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, []);

  return (
    <section id="home" className="home" ref={homeRef}>
      <div className="home-inner">
        <div className="home-content">
          <h1>Lal Celikbilek</h1>
          <p className="home-title">AI/ML Engineer, Full-stack Developer</p>
          <p className="home-description">
            blah blah blah blah. lah blah blah blah. lah blah blah blah.  </p>
          <p className="home-description">Avaliablity: May 2026</p>
        </div>
      </div>
      <div className="skyline-container">
        <div className="skyline-repeat">
          <img
            src="/boston1.png"
            alt="Boston Skyline"
            className="skyline-img"
          />
          <img
            src="/boston1.png"
            alt="Boston Skyline"
            className="skyline-img"
          />
          <img
            src="/boston1.png"
            alt="Boston Skyline"
            className="skyline-img"
          />
        </div>
      </div>
    </section>
  );
}
