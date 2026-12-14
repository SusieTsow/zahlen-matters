import { CATEGORIES } from "../utils/generators";

export default function CategorySelector({ selected, onToggle }) {
  return (
    <section className="section-block">
      <h2>Practice types · Kategorien</h2>
      <div className="chips" role="group" aria-label="Practice types">
        {CATEGORIES.map((category) => (
          <button
            key={category.id}
            className="chip"
            aria-pressed={selected.includes(category.id)}
            onClick={() => onToggle(category.id)}
          >
            {category.en}
            <small>{category.de}</small>
          </button>
        ))}
      </div>
    </section>
  );
}
