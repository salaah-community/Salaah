import React, { useRef } from "react";
import { motion } from "framer-motion";
import { FiSearch } from "react-icons/fi";

const CategoryTabs = ({
  categories,
  activeCategory,
  onSelectCategory,
  countsByCategory,
  searchQuery,
  onSearchChange,
}) => {
  const tabRefs = useRef([]);
  const activeMeta =
    categories.find((cat) => cat.id === activeCategory) || categories[0];

  const handleKeyDown = (event, index) => {
    if (event.key === "ArrowRight") {
      event.preventDefault();
      const nextIndex = (index + 1) % categories.length;
      onSelectCategory(categories[nextIndex].id);
      tabRefs.current[nextIndex]?.focus();
    } else if (event.key === "ArrowLeft") {
      event.preventDefault();
      const prevIndex =
        (index - 1 + categories.length) % categories.length;
      onSelectCategory(categories[prevIndex].id);
      tabRefs.current[prevIndex]?.focus();
    }
  };

  return (
    <div className="ct-tabs-wrapper">
      <div
        className="ct-tablist"
        role="tablist"
        aria-label="Career track categories"
      >
        {categories.map((category, index) => {
          const isActive = category.id === activeCategory;
          return (
            <button
              key={category.id}
              ref={(el) => {
                tabRefs.current[index] = el;
              }}
              type="button"
              role="tab"
              id={`ct-tab-${category.id}`}
              aria-selected={isActive}
              aria-controls={`ct-panel-${category.id}`}
              tabIndex={isActive ? 0 : -1}
              className={`ct-tab ${isActive ? "ct-tab--active" : ""}`}
              onClick={() => onSelectCategory(category.id)}
              onKeyDown={(e) => handleKeyDown(e, index)}
            >
              <span>{category.label}</span>
              <span className="ct-tab-count">
                {countsByCategory[category.id] ?? 0}
              </span>
              {isActive && (
                <motion.span
                  layoutId="activeCategoryUnderline"
                  className="ct-tab-underline"
                  transition={{ type: "spring", stiffness: 380, damping: 32 }}
                />
              )}
            </button>
          );
        })}
      </div>

      <div className="ct-category-meta">
        <p className="ct-category-tagline">{activeMeta.tagline}</p>

        <div className="ct-search-box">
          <FiSearch className="ct-search-icon" aria-hidden="true" />
          <input
            type="search"
            value={searchQuery}
            onChange={(e) => onSearchChange(e.target.value)}
            placeholder={`Search ${activeMeta.label.toLowerCase()} or roles...`}
            aria-label={`Search ${activeMeta.label} organizations or roles`}
            className="ct-search-input"
          />
        </div>
      </div>
    </div>
  );
};

export default CategoryTabs;
