import React, { useRef } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { FiArrowUpRight, FiSearch } from "react-icons/fi";

const CategoryTabs = ({
  categories,
  activeCategory,
  onSelectCategory,
  countsByCategory,
  searchQuery,
  onSearchChange,
  smartSuggestions = [],
  companySuggestions = [],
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
            placeholder="Search companies, roles, skills, or tags..."
            aria-label="Search organizations by company, skill, programming language, role, or tag"
            className="ct-search-input"
          />
        </div>

        {searchQuery.trim() && smartSuggestions.length > 0 && (
          <div className="ct-search-suggestions" aria-label="Search suggestions">
            <span className="ct-suggestion-label">Filter by:</span>
            {smartSuggestions.map((item) => (
              <button
                key={`${item.kind}-${item.label}`}
                type="button"
                className="ct-suggestion-chip"
                onClick={() => onSearchChange(item.label)}
              >
                {item.label}
              </button>
            ))}
          </div>
        )}

        {searchQuery.trim() && companySuggestions.length > 0 && (
          <div
            className="ct-company-suggestions"
            aria-label="Matching company suggestions"
          >
            <div className="ct-company-suggestions-header">
              Suggested Organizations
            </div>
            <div className="ct-company-suggestion-list">
              {companySuggestions.map((item) => (
                <Link
                  key={`${item.category}-${item.slug}`}
                  to={`/opportunities/${item.category}/${item.slug}`}
                  className="ct-company-suggestion-item"
                >
                  <div className="ct-company-suggestion-main">
                    <span className="ct-company-suggestion-name">
                      {item.name}
                    </span>
                    <span className="ct-company-suggestion-reason">
                      {item.reason}
                    </span>
                  </div>
                  <div
                    style={{
                      display: "inline-flex",
                      alignItems: "center",
                      gap: "0.45rem",
                    }}
                  >
                    <span className="ct-company-suggestion-cat">
                      {item.categoryLabel}
                    </span>
                    <FiArrowUpRight aria-hidden="true" />
                  </div>
                </Link>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default CategoryTabs;
