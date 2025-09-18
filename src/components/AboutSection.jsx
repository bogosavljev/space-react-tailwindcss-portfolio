import { Briefcase, Code, User } from "lucide-react";

export const AboutSection = () => {
  return (
    <section id="about" className="relative py-24 px-4">
        <div className="container max-w-5xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold mb-12 text-center">
            About <span className="text-primary"> Me</span>
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
            <div className="space-y-6">
              <h3 className="text-2xl font-semibold">
                Passionate UI Developer and Movie Enthusiast
              </h3>
              <p className="text-muted-foreground">
                I'm a dedicated UI developer with a passion for crafting engaging and intuitive user interfaces.
                With a strong foundation in front-end technologies and a keen eye for design, I strive to create seamless digital experiences that captivate users.
              </p>
              <p className="text-muted-foreground">
                When I'm not coding, you can find me immersed in the world of movies, drawing inspiration from storytelling and visual artistry to enhance my design approach.
                I believe that great design is not just about aesthetics but also about functionality and user satisfaction.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 pt-4 justify-center">
                <a href="#projects" className="cosmic-button">Get In Touch</a>
                <a href="#" className="px-6 py-2 border border-primary text-primary rounded-full hover:bg-primary/10 transition-colors duration-300 text-center">Download CV</a>
              </div>
            </div>
            <div className="grid grid-col-1 gap-6">
              <div className="gradient-border p-6 card-hover">
                <div className="flex items-start gap-4">
                  <div className="p-3 rounded-full bg-primary/10">
                    <Code className="h-6 w-6 text-primary" />
                  </div>
                  <div className="text-left">
                    <h4 className="font-semibold text-lg"> Web Development</h4>
                    <p className="text-muted-foreground">
                      Skilled in HTML, CSS, JavaScript, and modern frameworks like React to build responsive and dynamic web applications.
                    </p>
                  </div>
                </div>
              </div>
              <div className="gradient-border p-6 card-hover">
                <div className="flex items-start gap-4">
                  <div className="p-3 rounded-full bg-primary/10">
                    <User className="h-6 w-6 text-primary" />
                  </div>
                  <div className="text-left">
                    <h4 className="font-semibold text-lg"> UX/UI Design</h4>
                    <p className="text-muted-foreground">
                      Passionate about creating user-centric designs that enhance usability and provide delightful experiences.
                    </p>
                  </div>
                </div>
              </div>
              <div className="gradient-border p-6 card-hover">
                <div className="flex items-start gap-4">
                  <div className="p-3 rounded-full bg-primary/10">
                    <Briefcase className="h-6 w-6 text-primary" />
                  </div>
                  <div className="text-left">
                    <h4 className="font-semibold text-lg"> Project Management</h4>
                    <p className="text-muted-foreground">
                      Experienced in leading projects from concept to completion, ensuring timely delivery and adherence to client requirements.
                    </p>
                  </div>
                </div>    
              </div>
            </div>
          </div>
        </div>
    </section>
  )
}