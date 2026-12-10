import { Code2, Monitor, Network } from 'lucide-react';

const projects = [
  {
    icon: Monitor,
    title: 'Business Websites',
    category: 'Web Development',
    description: 'Responsive websites designed to help businesses establish an online presence.'
  },
  {
    icon: Code2,
    title: 'Web Applications',
    category: 'Software Development',
    description: 'Modern web applications with practical interfaces and useful business features.'
  },
  {
    icon: Network,
    title: 'IT Infrastructure',
    category: 'IT Support',
    description: 'Networking, computer support and technology maintenance solutions.'
  }
];

const Portfolio = () => {
  return (
    <section className="inner-page">
      <div className="inner-heading">
        <span className="section-label">OUR CAPABILITIES</span>
        <h1>Projects & Solutions</h1>
        <p>
          Explore the types of technology solutions we develop
          and support. Verified project showcases will be added
          as they are ready.
        </p>
      </div>

      <div className="services-grid">
        {projects.map((project) => {
          const Icon = project.icon;

          return (
            <article className="service-card" key={project.title}>
              <div className="service-icon">
                <Icon size={28} />
              </div>
              <span className="section-label">{project.category}</span>
              <h3>{project.title}</h3>
              <p>{project.description}</p>
            </article>
          );
        })}
      </div>
    </section>
  );
};

export default Portfolio;