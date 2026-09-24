const DECO_REPEATS = 10;

export default function CircuitDecoration() {
  return (
    <>
      <div className="side-deco side-deco-left">
        {Array.from({ length: DECO_REPEATS }).map((_, i) => (
          <img
            key={i}
            src="/circuit-left.png"
            alt=""
            aria-hidden="true"
            className={i % 2 === 1 ? "flipped" : undefined}
          />
        ))}
      </div>
      <div className="side-deco side-deco-right">
        {Array.from({ length: DECO_REPEATS }).map((_, i) => (
          <img
            key={i}
            src="/circuit-left.png"
            alt=""
            aria-hidden="true"
            className={i % 2 === 1 ? "flipped" : undefined}
          />
        ))}
      </div>
    </>
  );
}
