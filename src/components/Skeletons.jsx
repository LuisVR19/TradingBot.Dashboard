// Loading placeholders shown before the first data snapshot.

export default function Skeletons() {
  return (
    <div className="skeleton-wrap">
      <div className="skeleton-kpis">
        {[0, 0.15, 0.3, 0.45].map((delay, i) => (
          <div
            key={i}
            className="skel"
            style={{ height: 96, animationDelay: `${delay}s` }}
          />
        ))}
      </div>
      <div className="skel" style={{ height: 180, animationDelay: "0.2s" }} />
      <div className="skel" style={{ height: 260, animationDelay: "0.4s" }} />
    </div>
  );
}
