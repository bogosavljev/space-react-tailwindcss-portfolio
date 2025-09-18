import { ArrowRight, ExternalLink, Github } from "lucide-react"

const projects = [
  {
    id: 1,
    title: "Portfolio Website",
    description:
      "A personal portfolio website showcasing my projects, skills, and experience, built with React and TailwindCSS.",
    image: "/projects/project1.png",
    tags: ["React", "TailwindCSS", "JavaScript"],
    demoUrl: "#",
    githubUrl: "#",
  },
  {
    id: 2,
    title: "E-commerce Store",
    description:
      "A fully functional e-commerce store with product listings, shopping cart, and checkout functionality using Stripe API.",
    image: "/projects/project2.png",
    tags: ["Next.js", "Stripe API", "CSS"],
    demoUrl: "#",
    githubUrl: "#",
  },
  {
    id: 3,
    title: "Blog Platform",
    description:
      "A modern blog platform with user authentication, post creation, and commenting features, built with MERN stack.",
    image: "/projects/project3.png",
    tags: ["Express", "React", "Node.js"],
    demoUrl: "#",
    githubUrl: "#",
  },
  {
    id: 4,
    title: "Hotel Booking Website",
    description:
      "A hotel booking website that allows users to search for and book hotel rooms, with features like user authentication and payment integration.",
    image: "/projects/project4.png",
    tags: ["Vue.js", "Firebase", "Vuetify"],
    demoUrl: "#",
    githubUrl: "#",
  },
  {
    id: 5,
    title: "Auto Car Dealer Website",
    description:
      "A platform for buying and selling cars online, featuring advanced search filters and user authentication.",
    image: "/projects/project5.png",
    tags: ["React", "REST API", "CSS"],
    demoUrl: "#",
    githubUrl: "#",
  },
  {
    id: 6,
    title: "Coffee Shop App",
    description:
      "A coffee shop application that allows users to browse menu items, place orders, and make payments online.",
    image: "/projects/project6.png",
    tags: ["Node.js", "Socket.io", "HTML/CSS"],
    demoUrl: "#",
    githubUrl: "#",
  },
]

export const ProjectsSection = () => {
  return (
    <section id="projects" className="py-24 px-4 relative">
      <div className="container max-w-5xl mx-auto">
        <h2 className="text-3xl md:text-4xl font-bold mb-4 text-center">
          Featured <span className="text-primary">Projects</span>
        </h2>
        <p className="text-center text-muted-foreground mb-12 max-w-2xl mx-auto">Here are some of my notable projects that showcase my skills and expertise.</p>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, key) => (
            <div key={key} className="group bg-card rounded-lg overflow-hidden shadow-xs card-hover">
              <div className="h-48 overflow-hidden">
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                />
              </div>
              <div className="p-5">
                <div className="flex flex-wrap gap-2 mb-4">
                  {project.tags.map((tag, key) => (
                    <span key={key} className="px-2 py-1 text-xs font-medium border rounded-full bg-secondary text-secondary-foreground">{tag}</span>
                  ))}
                </div>
                <h3 className="text-xl font-semibold mb-1">{project.title}</h3>
                <p className="text-sm text-muted-foreground mb-4">{project.description}</p>
                <div className="flex justify-between items-center">
                  <div className="flex space-x-3">
                    <a href={project.demoUrl} target="_blank" rel="noopener noreferrer" 
                    className="text-foreground/80 hover:text-primary transition-colors duration-300"><ExternalLink size={20}/></a>
                    <a href={project.githubUrl} target="_blank" rel="noopener noreferrer" 
                    className="text-foreground/80 hover:text-primary transition-colors duration-300"><Github size={20}/></a>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
        <div className="text-center mt-12">
          <a className="cosmic-button flex w-fit items-center mx-auto gap-2" href="https://github.com/bogosavljev" target="_blank" rel="noopener noreferrer">
            Check My Github <ArrowRight size={16} />
          </a>
        </div>
      </div>
    </section>
  );
}