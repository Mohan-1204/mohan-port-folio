import { Folder, ArrowUpRight } from "lucide-react";

const projects = [
  {
    title: "Mini E-Commerce Website",
    status: "Live Project",
    desc: "Full-stack e-commerce website built using React, Python Flask and MySQL.",
    link: "https://mini-ecom-frontend.onrender.com/",
  },
  {
    title: "Portfolio Website",
    status: "Live Project",
    desc: "Personal portfolio built with React and Tailwind CSS.",
    link: "https://mohan-port-folio.netlify.app/",
  },
  {
    title: "Comming soon",
    status: "Planned",
    desc: "A system to manage student records and grades.",
    link: "",
  },
];

const ProjectsSection = () => {
  return (
    <section id="projects" className="py-20">
      <div className="container mx-auto px-4">
        <h2 className="text-3xl md:text-4xl font-bold text-center mb-4">
          My <span className="gradient-text">Projects</span>
        </h2>

        <p className="text-muted-foreground text-center mb-12 max-w-xl mx-auto">
          Explore my projects and development work.
        </p>

        <div className="grid sm:grid-cols-3 gap-6 max-w-4xl mx-auto">
          {projects.map((p) => (
            <a
              key={p.title}
              href={p.link || undefined}
              target={p.link ? "_blank" : undefined}
              rel={p.link ? "noopener noreferrer" : undefined}
              onClick={(e) => {
                if (!p.link) e.preventDefault();
              }}
              className="glass rounded-xl p-6 hover:glow transition-all duration-300 group block"
            >
              <div className="flex items-center justify-between mb-4">
                <Folder size={28} className="text-primary" />

                <ArrowUpRight
                  size={18}
                  className="text-muted-foreground group-hover:text-primary transition-colors"
                />
              </div>

              <h3 className="font-semibold mb-1">{p.title}</h3>

              <span className="text-xs gradient-text font-medium">
                {p.status}
              </span>

              <p className="text-sm text-muted-foreground mt-3 leading-relaxed">
                {p.desc}
              </p>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ProjectsSection;