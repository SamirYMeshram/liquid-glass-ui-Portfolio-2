export function AmbientScene() {
  return (
    <div className="ambient-scene" aria-hidden="true">
      <div className="ambient-scene__water-shimmer" />
      <div className="ambient-scene__mist ambient-scene__mist--one" />
      <div className="ambient-scene__mist ambient-scene__mist--two" />
      <div className="ambient-scene__light-rays">
        <span />
        <span />
        <span />
      </div>
      <div className="ambient-scene__glass-lines">
        <span />
        <span />
        <span />
        <span />
      </div>
      <div className="ambient-scene__floating-bubbles">
        <i />
        <i />
        <i />
        <i />
        <i />
      </div>
    </div>
  );
}
