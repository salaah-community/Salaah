import React, { useEffect } from "react";
import { Link, useParams } from "react-router-dom";
import { motion } from "framer-motion";
import {
  FiArrowLeft,
  FiCheckCircle,
  FiExternalLink,
  FiGlobe,
  FiMapPin,
} from "react-icons/fi";
import Navbar from "../Navbar";
import Footer from "../Footer";
import OrganizationLogo from "./OrganizationLogo";
import CareerRoleCard from "./CareerRoleCard";
import {
  CATEGORIES,
  getOrganizationBySlug,
} from "../../data/careerTrackData";
import "../../styles/CareerTrack.css";

const OrganizationDetails = () => {
  const { category, slug } = useParams();
  const organization = getOrganizationBySlug(category, slug);
  const categoryMeta =
    CATEGORIES.find((cat) => cat.id === category) || CATEGORIES[0];

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [category, slug]);

  if (!organization) {
    return (
      <div className="od-page">
        <Navbar />
        <main className="container od-main">
          <Link to="/opportunities" className="od-back-link">
            <FiArrowLeft aria-hidden="true" /> Back to Career Tracks
          </Link>
          <div className="ct-state-box">
            <h1>Organization not found</h1>
            <p>
              We could not find that career track. Head back to explore all
              categories and organizations.
            </p>
            <Link to="/opportunities" className="btn">
              Browse Career Tracks
            </Link>
          </div>
        </main>
        <Footer />
      </div>
    );
  }

  const { sectionLabels } = categoryMeta;

  return (
    <div className="od-page">
      <Navbar />

      <motion.main
        className="ct-page-container od-main"
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ ease: [0.6, 0.01, -0.05, 0.9], duration: 0.7 }}
      >
        <Link
          to={`/opportunities?category=${organization.category}`}
          className="od-back-link"
        >
          <FiArrowLeft aria-hidden="true" /> Back to {categoryMeta.label}
        </Link>

        {/* Hero / Overview Header */}
        <header className="od-hero">
          <div className="od-hero-left">
            <OrganizationLogo
              name={organization.name}
              logo={organization.logo}
              accentColor={organization.accentColor}
              size="lg"
            />
            <div>
              <h1 className="od-hero-title">{organization.name}</h1>
              <div className="od-meta-row">
                <span className="od-meta-item">
                  <strong>{organization.industry}</strong>
                </span>
                {organization.headquarters && (
                  <span className="od-meta-item">
                    <FiMapPin aria-hidden="true" />
                    {organization.headquarters}
                  </span>
                )}
              </div>
            </div>
          </div>

          <div className="od-hero-actions">
            <span className="od-verified-badge">
              <FiCheckCircle aria-hidden="true" />
              Last verified: {organization.lastVerified}
            </span>
            {organization.website && (
              <a
                href={organization.website}
                target="_blank"
                rel="noopener noreferrer"
                className="btn"
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  gap: "0.45rem",
                  fontSize: "0.92rem",
                }}
              >
                <FiGlobe aria-hidden="true" />
                Official Website
              </a>
            )}
          </div>
        </header>

        {/* A. Organization Overview */}
        <section className="od-section" aria-labelledby="od-overview-heading">
          <h2 id="od-overview-heading" className="od-section-title">
            About {organization.name}
          </h2>
          <div className="od-overview-card">
            <p>{organization.overview}</p>
            {organization.highlights && (
              <div className="od-highlight-box">
                <strong>{organization.highlightsLabel || "Key Highlight"}:</strong>{" "}
                {organization.highlights}
              </div>
            )}
          </div>
        </section>

        {/* B & C. Career Opportunities & Skills Required */}
        <section className="od-section" aria-labelledby="od-roles-heading">
          <h2 id="od-roles-heading" className="od-section-title">
            {sectionLabels.opportunities}
          </h2>
          <div className="od-roles-grid">
            {organization.roles.map((role, index) => (
              <CareerRoleCard key={role.title} role={role} index={index} />
            ))}
          </div>
        </section>

        {/* D & E. Eligibility & Hiring Process */}
        <section className="od-section" aria-label="Eligibility and Selection">
          <div className="od-two-col">
            <div className="od-info-panel">
              <h2 className="od-section-title">{sectionLabels.eligibility}</h2>
              <dl className="od-kv-list">
                <div className="od-kv-item">
                  <dt>Required Qualifications</dt>
                  <dd>
                    {organization.eligibility?.qualifications ||
                      "Not specified centrally; check the official careers portal."}
                  </dd>
                </div>
                <div className="od-kv-item">
                  <dt>Eligible Degrees / Streams</dt>
                  <dd>
                    {organization.eligibility?.eligibleBranches ||
                      "Varies by role; see individual job postings."}
                  </dd>
                </div>
                <div className="od-kv-item">
                  <dt>Experience / Graduation Window</dt>
                  <dd>
                    {organization.eligibility?.experience ||
                      "Varies by role level and hiring cycle."}
                  </dd>
                </div>
              </dl>
              {organization.eligibility?.note && (
                <p className="od-note">{organization.eligibility.note}</p>
              )}
            </div>

            <div className="od-info-panel">
              <h2 className="od-section-title">{sectionLabels.process}</h2>
              {organization.hiringProcess?.summary && (
                <p
                  style={{
                    fontSize: "0.92rem",
                    color: "rgba(255,255,255,0.8)",
                    marginBottom: "1.1rem",
                    lineHeight: 1.6,
                  }}
                >
                  {organization.hiringProcess.summary}
                </p>
              )}
              {organization.hiringProcess?.rounds?.length > 0 ? (
                <ol className="od-rounds-list">
                  {organization.hiringProcess.rounds.map((round, idx) => (
                    <li key={round.name} className="od-round-item">
                      <span className="od-round-num" aria-hidden="true">
                        {idx + 1}
                      </span>
                      <div>
                        <p className="od-round-name">{round.name}</p>
                        <p className="od-round-detail">{round.detail}</p>
                      </div>
                    </li>
                  ))}
                </ol>
              ) : (
                <p className="od-note">
                  Selection stages are announced per opening on the official
                  recruitment portal.
                </p>
              )}
            </div>
          </div>
        </section>

        {/* F. Official Opportunities & External Links */}
        <section className="od-section" aria-labelledby="od-links-heading">
          <h2 id="od-links-heading" className="od-section-title">
            {sectionLabels.links}
          </h2>
          <div className="od-links-grid">
            {organization.links.map((linkItem) => (
              <a
                key={linkItem.url}
                href={linkItem.url}
                target="_blank"
                rel="noopener noreferrer"
                className="od-ext-link"
              >
                <div>
                  <span className="od-ext-link-type">{linkItem.type}</span>
                  <span className="od-ext-link-label">{linkItem.label}</span>
                </div>
                <FiExternalLink aria-hidden="true" />
              </a>
            ))}
          </div>
        </section>
      </motion.main>

      <hr style={{ width: "80vw", margin: "auto" }} />
      <Footer />
    </div>
  );
};

export default OrganizationDetails;
