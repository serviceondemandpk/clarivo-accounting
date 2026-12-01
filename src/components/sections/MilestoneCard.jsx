export default function MilestoneCard({ item, index }) {
  return (
    <li className="year-item" style={{ animationDelay: `${index * 320}ms` }}>
      <span>{item.month}</span>
      <strong>{String(index + 1).padStart(2, "0")}</strong>
      <p className="year-item__title">{item.title}</p>
      <p>{item.detail}</p>
    </li>
  );
}
