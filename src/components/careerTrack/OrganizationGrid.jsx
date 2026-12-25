import React from "react";
import { motion } from "framer-motion";
import OrganizationCard from "./OrganizationCard";

const OrganizationGrid = ({
  categoryId,
  organizations,
  isLoading,
  searchQuery,
  onClearSearch,
}) => {
  if (isLoading) {
    return (
      <div
        id={`ct-panel-${categoryId}`}
        role="tabpanel"
        aria-labelledby={`ct-tab-${categoryId}`}
        className="ct-state-box"
      >
        <h3>Loading organizations...</h3>
        <p>Preparing verified career tracks and role guides.</p>
      </div>
    );
  }

  if (!organizations.length) {
    return (
      <div
        id={`ct-panel-${categoryId}`}
        role="tabpanel"
        aria-labelledby={`ct-tab-${categoryId}`}
        className="ct-state-box"
      >
        <h3>No matching organizations found</h3>
        <p>
          {searchQuery
            ? `Nothing matched "${searchQuery}" in this category.`
            : "No organizations are listed under this category yet."}
        </p>
        {searchQuery && (
          <button type="button" className="btn" onClick={onClearSearch}>
            Clear Search
          </button>
        )}
      </div>
    );
  }

  return (
    <motion.div
      key={categoryId}
      id={`ct-panel-${categoryId}`}
      role="tabpanel"
      aria-labelledby={`ct-tab-${categoryId}`}
      initial={{ opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ ease: [0.6, 0.01, -0.05, 0.9], duration: 0.6 }}
      className="ct-grid"
    >
      {organizations.map((item, index) => {
        const org = item.organization || item;
        return (
          <OrganizationCard
            key={org.slug}
            organization={org}
            matchSummary={item.matchSummary}
            index={index}
          />
        );
      })}
    </motion.div>
  );
};

export default OrganizationGrid;
