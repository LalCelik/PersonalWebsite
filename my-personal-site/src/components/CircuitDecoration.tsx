const DECO_REPEATS = 10;

export default function CircuitDecoration() {
  return (
    <>
      <div className="side-deco side-deco-left">
        {Array.from({ length: DECO_REPEATS }).map((_, i) => (
          <span
            key={i}
            className={i % 2 === 1 ? "circuit-icon flipped" : "circuit-icon"}
            aria-hidden="true"
          />
        ))}
      </div>
      <div className="side-deco side-deco-right">
        {Array.from({ length: DECO_REPEATS }).map((_, i) => (
          <span
            key={i}
            className={i % 2 === 1 ? "circuit-icon flipped" : "circuit-icon"}
            aria-hidden="true"
          />
        ))}
      </div>
    </>
  );
}
