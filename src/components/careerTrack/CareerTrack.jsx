import React, { useMemo, useState } from "react";
import { useSearchParams } from "react-router-dom";
import {
  CATEGORIES,
  ORGANIZATIONS,
  getOrganizationsByCategory,
} from "../../data/careerTrackData";
import CategoryTabs from "./CategoryTabs";
import OrganizationGrid from "./OrganizationGrid";
import "../../styles/CareerTrack.css";

const VALID_CATEGORY_IDS = new Set(CATEGORIES.map((c) => c.id));

const CareerTrack = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const paramCategory = searchParams.get("category");
  const initialCategory = VALID_CATEGORY_IDS.has(paramCategory)
    ? paramCategory
    : CATEGORIES[0].id;

  const [activeCategory, setActiveCategory] = useState(initialCategory);
  const [searchQuery, setSearchQuery] = useState("");

  const countsByCategory = useMemo(() => {
    const counts = {};
    for (const cat of CATEGORIES) {
      counts[cat.id] = ORGANIZATIONS.filter((o) => o.category === cat.id).length;
    }
    return counts;
  }, []);

  const filteredOrganizations = useMemo(() => {
    const list = getOrganizationsByCategory(activeCategory);
    const q = searchQuery.trim().toLowerCase();
    if (!q) return list;

    return list.filter((org) => {
      const inBasic =
        org.name.toLowerCase().includes(q) ||
        org.industry.toLowerCase().includes(q) ||
        org.shortDescription.toLowerCase().includes(q);
      const inRoles = org.roles?.some((role) =>
        role.title.toLowerCase().includes(q)
      );
      return inBasic || inRoles;
    });
  }, [activeCategory, searchQuery]);

  const handleSelectCategory = (categoryId) => {
    setActiveCategory(categoryId);
    setSearchQuery("");
    setSearchParams({ category: categoryId }, { replace: true });
  };

  return (
    <section className="career-track" aria-label="Career Track Explorer">
      <CategoryTabs
        categories={CATEGORIES}
        activeCategory={activeCategory}
        onSelectCategory={handleSelectCategory}
        countsByCategory={countsByCategory}
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
      />

      <OrganizationGrid
        categoryId={activeCategory}
        organizations={filteredOrganizations}
        isLoading={false}
        searchQuery={searchQuery}
        onClearSearch={() => setSearchQuery("")}
      />
    </section>
  );
};

export default CareerTrack;
