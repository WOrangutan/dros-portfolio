const SKILLS = [
  {
    group: "Analysis",
    items: ["Statistical Thinking", "Exploratory Data Analysis", "Logic Mapping", "Model Interpretability"],
  },
  {
    group: "Engineering",
    items: ["Python", "SQL", "Git", "Machine Learning Architectures"],
  },
  {
    group: "Domains",
    items: ["Healthcare & Clinical Data", "Predictive Modeling", "Business Operations", "Research Methods"],
  },
];

export default function Skills() {
  return (
    <section id="skills" className="skills">
      <p className="section-eyebrow">The Toolkit</p>
      <h2 className="section-heading">Skills as Systems</h2>
      <div className="skills-grid">
        {SKILLS.map(({ group, items }) => (
          <div key={group}>
            <h3 className="skill-group-heading">{group}</h3>
            <ul className="skill-list">
              {items.map((item) => (
                <li key={item} className="skill-item">{item}</li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
}