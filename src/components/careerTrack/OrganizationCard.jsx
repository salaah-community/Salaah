import React from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { FiArrowUpRight } from "react-icons/fi";
import OrganizationLogo from "./OrganizationLogo";

const OrganizationCard = ({ organization, index }) => {
  const roleCount = organization.roles?.length || 0;

  return (
    <motion.div
      initial={{ opacity: 0, y: 28 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{
        ease: [0.6, 0.01, -0.05, 0.9],
        duration: 0.55,
        delay: Math.min(index * 0.05, 0.35),
      }}
      whileHover={{ y: -5 }}
      style={{ height: "100%" }}
    >
      <Link
        to={`/opportunities/${organization.category}/${organization.slug}`}
        className="ct-card-link"
        aria-label={`Explore ${organization.name} career track`}
      >
        <article className="ct-card">
          <div className="ct-card-header">
            <OrganizationLogo
              name={organization.name}
              logo={organization.logo}
              accentColor={organization.accentColor}
            />
            <div className="ct-card-titles">
              <h2 className="ct-card-name">{organization.name}</h2>
              <span className="ct-card-industry">{organization.industry}</span>
            </div>
          </div>

          <p className="ct-card-desc">{organization.shortDescription}</p>

          <div className="ct-card-footer">
            <span className="ct-card-roles-count">
              {roleCount} {roleCount === 1 ? "career path" : "career paths"}
            </span>
            <span className="ct-explore-cta">
              Explore More <FiArrowUpRight aria-hidden="true" />
            </span>
          </div>
        </article>
      </Link>
    </motion.div>
  );
};

export default OrganizationCard;
