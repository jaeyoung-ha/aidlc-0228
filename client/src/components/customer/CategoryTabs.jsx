import '../../styles/customer.css';

export default function CategoryTabs({ categories, selectedId, onSelect }) {
  return (
    <div className="category-tabs" role="tablist" aria-label="메뉴 카테고리">
      <button
        className={`category-tab ${!selectedId ? 'category-tab--active' : ''}`}
        onClick={() => onSelect(null)}
        role="tab"
        aria-selected={!selectedId}
        data-testid="category-tab-all"
      >
        전체
      </button>
      {categories.map((cat) => (
        <button
          key={cat.id}
          className={`category-tab ${selectedId === cat.id ? 'category-tab--active' : ''}`}
          onClick={() => onSelect(cat.id)}
          role="tab"
          aria-selected={selectedId === cat.id}
          data-testid={`category-tab-${cat.id}`}
        >
          {cat.name}
        </button>
      ))}
    </div>
  );
}
