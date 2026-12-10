import {
  Monitor,
  Network,
  Camera,
  Code2,
  Headphones,
  ShieldCheck
} from 'lucide-react';

const services = [
  {
    icon: Monitor,
    title: 'Computer Maintenance',
    description: 'Computer diagnostics, hardware troubleshooting, operating system installation and routine maintenance.'
  },
  {
    icon: Network,
    title: 'Networking & Wi-Fi',
    description: 'Router configuration, Wi-Fi troubleshooting, network setup and connectivity support.'
  },
  {
    icon: Camera,
    title: 'CCTV Solutions',
    description: 'CCTV camera configuration, DVR/NVR setup assistance and system maintenance.'
  },
  {
    icon: Code2,
    title: 'Web Development',
    description: 'Responsive business websites, web applications and modern digital experiences.'
  },
  {
    icon: Headphones,
    title: 'Technical Support',
    description: 'Software installation, printer troubleshooting and everyday IT assistance.'
  },
  {
    icon: ShieldCheck,
    title: 'Software Solutions',
    description: 'Application configuration, software updates and Windows troubleshooting.'
  }
];

const Services = () => {
  return (
    <section className="inner-page">
      <div className="inner-heading">
        <span className="section-label">WHAT WE OFFER</span>
        <h1>Our Technology Services</h1>
        <p>
          Practical IT and digital solutions for individuals
          and businesses.
        </p>
      </div>

      <div className="services-grid">
        {services.map((service) => {
          const Icon = service.icon;

          return (
            <article className="service-card" key={service.title}>
              <div className="service-icon">
                <Icon size={28} />
              </div>
              <h3>{service.title}</h3>
              <p>{service.description}</p>
            </article>
          );
        })}
      </div>
    </section>
  );
};

export default Services;