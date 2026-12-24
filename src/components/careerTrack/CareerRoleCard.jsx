import React from "react";
import { motion } from "framer-motion";

const CareerRoleCard = ({ role, index }) => {
  return (
    <motion.article
      className="od-role-card"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{
        ease: [0.6, 0.01, -0.05, 0.9],
        duration: 0.5,
        delay: Math.min(index * 0.08, 0.32),
      }}
    >
      <div>
        <h3 className="od-role-title">{role.title}</h3>
        <p className="od-role-summary">{role.summary}</p>
      </div>

      {role.technicalSkills?.length > 0 && (
        <div>
          <p className="od-role-group-label">Technical Skills</p>
          <div className="od-chip-list">
            {role.technicalSkills.map((skill) => (
              <span key={skill} className="od-chip">
                {skill}
              </span>
            ))}
          </div>
        </div>
      )}

      {role.languagesAndTools?.length > 0 && (
        <div>
          <p className="od-role-group-label">Languages &amp; Tools</p>
          <div className="od-chip-list">
            {role.languagesAndTools.map((tool) => (
              <span key={tool} className="od-chip od-chip--accent">
                {tool}
              </span>
            ))}
          </div>
        </div>
      )}

      {role.concepts?.length > 0 && (
        <div>
          <p className="od-role-group-label">Key Concepts</p>
          <div className="od-chip-list">
            {role.concepts.map((concept) => (
              <span key={concept} className="od-chip">
                {concept}
              </span>
            ))}
          </div>
        </div>
      )}

      {role.preparationTopics?.length > 0 && (
        <div>
          <p className="od-role-group-label">Recommended Preparation</p>
          <ul className="od-prep-list">
            {role.preparationTopics.map((topic) => (
              <li key={topic}>{topic}</li>
            ))}
          </ul>
        </div>
      )}
    </motion.article>
  );
};

export default CareerRoleCard;
