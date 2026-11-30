"use client";

import { useEffect, useState } from "react";

export default function MilestoneCard({ item, index }) {
  const [isCurrentMonth, setIsCurrentMonth] = useState(false);

  useEffect(() => {
    const currentMonth = new Intl.DateTimeFormat("en-US", { month: "short" })
      .format(new Date())
      .toUpperCase();
    setIsCurrentMonth(item.month.toUpperCase() === currentMonth);
  }, [item.month]);

  return (
    <li className={`year-item${isCurrentMonth ? " year-item--current" : ""}`} style={{ animationDelay: `${index * 320}ms` }}>
      <span>{isCurrentMonth ? `${item.month}, THIS MONTH` : item.month}</span>
      <strong>{String(index + 1).padStart(2, "0")}</strong>
      <p className="year-item__title">{item.title}</p>
      <p>{item.detail}</p>
    </li>
  );
}
