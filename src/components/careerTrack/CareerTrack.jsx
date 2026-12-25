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

const CATEGORY_LABEL_MAP = Object.fromEntries(
  CATEGORIES.map((c) => [c.id, c.label.toLowerCase()])
);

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

  const trimmedQuery = searchQuery.trim().toLowerCase();

  const { filteredResults, smartSuggestions, companySuggestions } = useMemo(() => {
    if (!trimmedQuery) {
      return {
        filteredResults: getOrganizationsByCategory(activeCategory).map(
          (org) => ({ organization: org, matchSummary: null })
        ),
        smartSuggestions: [],
        companySuggestions: [],
      };
    }

    const suggestionMap = new Map();
    const results = [];

    for (const org of ORGANIZATIONS) {
      const categoryLabel = CATEGORY_LABEL_MAP[org.category] || "";
      const matchedRoles = [];
      const matchedSkills = new Set();

      for (const role of org.roles || []) {
        const roleMatch =
          role.title.toLowerCase().includes(trimmedQuery) ||
          role.summary?.toLowerCase().includes(trimmedQuery);

        const skillMatches = [
          ...(role.languagesAndTools || []),
          ...(role.technicalSkills || []),
          ...(role.concepts || []),
          ...(role.preparationTopics || []),
        ].filter((item) => item.toLowerCase().includes(trimmedQuery));

        if (roleMatch || skillMatches.length > 0) {
          matchedRoles.push(role.title);
          skillMatches.forEach((s) => matchedSkills.add(s));
        }

        if (role.title.toLowerCase().includes(trimmedQuery)) {
          suggestionMap.set(`role:${role.title}`, {
            kind: "role",
            label: role.title,
          });
        }
        for (const lang of role.languagesAndTools || []) {
          if (lang.toLowerCase().includes(trimmedQuery)) {
            suggestionMap.set(`skill:${lang}`, { kind: "skill", label: lang });
          }
        }
      }

      const inBasic =
        org.name.toLowerCase().includes(trimmedQuery) ||
        org.category.toLowerCase().includes(trimmedQuery) ||
        categoryLabel.includes(trimmedQuery) ||
        org.industry.toLowerCase().includes(trimmedQuery) ||
        org.shortDescription.toLowerCase().includes(trimmedQuery) ||
        org.overview?.toLowerCase().includes(trimmedQuery) ||
        org.highlights?.toLowerCase().includes(trimmedQuery);

      if (org.name.toLowerCase().includes(trimmedQuery)) {
        suggestionMap.set(`org:${org.name}`, { kind: "org", label: org.name });
      }

      if (inBasic || matchedRoles.length > 0) {
        const parts = [];
        if (matchedSkills.size > 0) {
          parts.push(Array.from(matchedSkills).slice(0, 3).join(", "));
        }
        if (matchedRoles.length > 0) {
          parts.push(matchedRoles.slice(0, 2).join(", "));
        }
        const matchSummary =
          parts.length > 0 ? `Matches: ${parts.join(" • ")}` : null;

        results.push({
          organization: org,
          matchSummary,
          reason: parts.length > 0 ? parts.join(" • ") : org.industry,
        });
      }
    }

    const topCompanies = results.slice(0, 5).map((r) => ({
      slug: r.organization.slug,
      category: r.organization.category,
      categoryLabel:
        CATEGORIES.find((c) => c.id === r.organization.category)?.label ||
        r.organization.category,
      name: r.organization.name,
      reason: r.reason,
    }));

    return {
      filteredResults: results,
      smartSuggestions: Array.from(suggestionMap.values()).slice(0, 6),
      companySuggestions: topCompanies,
    };
  }, [activeCategory, trimmedQuery]);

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
        smartSuggestions={smartSuggestions}
        companySuggestions={companySuggestions}
      />

      {trimmedQuery && (
        <div className="ct-search-status" role="status" aria-live="polite">
          <span>
            Showing <strong>{filteredResults.length}</strong>{" "}
            {filteredResults.length === 1 ? "result" : "results"} across all
            categories for &ldquo;{searchQuery.trim()}&rdquo;
          </span>
          <button
            type="button"
            className="ct-search-clear-btn"
            onClick={() => setSearchQuery("")}
          >
            Clear search
          </button>
        </div>
      )}

      <OrganizationGrid
        categoryId={trimmedQuery ? "search-results" : activeCategory}
        organizations={filteredResults}
        isLoading={false}
        searchQuery={searchQuery}
        onClearSearch={() => setSearchQuery("")}
      />
    </section>
  );
};

export default CareerTrack;
