export const Ticker = () => {
  const items = ['UI/UX Design', 'Frontend Dev', 'Brand Identity', 'Motion Design', 'React / Next.js', 'Figma / Design', 'Photography', 'Digital Strategy'];
  return (
    <div className="ticker">
      <div className="ticker-track">
        {[...items, ...items].map((item, idx) => (
          <div key={idx} className="ticker-item">{item}</div>
        ))}
      </div>
    </div>
  );
};