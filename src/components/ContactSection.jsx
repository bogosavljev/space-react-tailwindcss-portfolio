import { Mail, Phone, MapPin, Linkedin, Twitter, Github, Instagram, Send } from "lucide-react"
import { cn } from "@/lib/utils"
import { useToast } from "@/hooks/use-toast"
import { useState } from "react"

export const ContactSection = () => {
    const {toast} = useToast();
    const [isSubmitting, setIsSubmitting] = useState(false);

    const handleSubmit = (e) => {
        e.preventDefault();

        // Simulate form submission
        setIsSubmitting(true);

        setTimeout(() => {
            toast({
                title: "Message Sent",
                description: "Thank you for reaching out! I'll get back to you soon.",
                duration: 5000,
            });
            setIsSubmitting(false);
        }, 1500);
    };

  return (
    <section id="contact" className="py-24 px-4 relative bg-secondary/30">
      <div className="container max-w-5xl mx-auto">
        <h2 className="text-3xl md:text-4xl font-bold text-center mb-4">Get In <span className="text-primary">Touch</span></h2>
        <p className="text-center text-muted-foreground max-w-2xl mx-auto mb-12">
            I'm always open to discussing new projects, creative ideas, or opportunities to be part of your visions. Let's create something amazing together!
        </p>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            <div className="space-y-8">
                <h3 className="text-2xl font-semibold mb-6">Contact Information</h3>
                <div className="space-y-6 justify-center">
                    <div className="flex items-start space-x-4">
                        <div className="p-3 bg-primary/10 rounded-full">
                            <Mail className="h-6 w-6 text-primary" />
                        </div>
                        <div>
                            <h4 className="font-medium">Email</h4>
                            <a href="mailto:djurica.bogosavljev@gmail.com" className="text-muted-foreground hover:text-primary transition-colors duration-300">djurica.bogosavljev@gmail.com</a>
                        </div>
                    </div>
                </div>
                <div className="space-y-6 justify-center">
                    <div className="flex items-start space-x-4">
                        <div className="p-3 bg-primary/10 rounded-full">
                            <Phone className="h-6 w-6 text-primary" />
                        </div>
                        <div>
                            <h4 className="font-medium">Phone</h4>
                            <a href="tel:+1234567890" className="text-muted-foreground hover:text-primary transition-colors duration-300">+1 (234) 567-890</a>
                        </div>
                    </div>
                </div>
                <div className="space-y-6 justify-center">
                    <div className="flex items-start space-x-4">
                        <div className="p-3 bg-primary/10 rounded-full">
                            <MapPin className="h-6 w-6 text-primary" />
                        </div>
                        <div>
                            <h4 className="font-medium">Location</h4>
                            <p className="text-muted-foreground">New York, NY, USA</p>
                        </div>
                    </div>
                </div>
                <div className="pt-8">
                    <h4 className="font-medium mb-4"> Connect With Me</h4>
                    <div className="flex space-x-4 justify-center">
                        <a href="https://linkedin.com/in/bogosavljev" target="_blank" rel="noopener noreferrer" className="text-muted-foreground hover:text-primary transition-colors duration-300"><Linkedin /></a>
                        <a href="https://instagram.com/bogosavljev" target="_blank" rel="noopener noreferrer" className="text-muted-foreground hover:text-primary transition-colors duration-300"><Instagram /></a>
                        <a href="https://github.com/bogosavljev" target="_blank" rel="noopener noreferrer" className="text-muted-foreground hover:text-primary transition-colors duration-300"><Github /></a>
                        <a href="https://twitter.com/bogosavljev" target="_blank" rel="noopener noreferrer" className="text-muted-foreground hover:text-primary transition-colors duration-300"><Twitter /></a>
                    </div>
                </div>
            </div>
            <div className="bg-card p-8 rounded-lg shadow-xs" onSubmit={handleSubmit}>
                <h3 className="text-2xl font-semibold mb-6">Send Me a Message</h3>
                <form className="space-y-6">
                    <div>
                        <label htmlFor="name" className="block text-sm font-medium mb-2">Your Name</label>
                        <input type="text" id="name" required className="w-full px-4 py-3 border border-input rounded-md bg-background focus:outline-hidden focus:ring-2 focus:ring-primary" placeholder="John Doe..." />
                    </div>
                    <div>
                        <label htmlFor="email" className="block text-sm font-medium mb-2">Your Email</label>
                        <input type="email" id="email" required className="w-full px-4 py-3 border border-input rounded-md bg-background focus:outline-hidden focus:ring-2 focus:ring-primary" placeholder="john.doe@gmail.com" />
                    </div>
                    <div>
                        <label htmlFor="message" className="block text-sm font-medium mb-2">Your Message</label>
                        <textarea id="message" required className="w-full px-4 py-3 border border-input rounded-md bg-background focus:outline-hidden focus:ring-2 focus:ring-primary resize-none" placeholder="Type your message here..." />
                    </div>
                    <button 
                    type="submit"
                    disabled={isSubmitting} 
                    className={cn("cosmic-button w-full flex items-center justify-center gap-2")}>{isSubmitting ? "Sending..." : "Send Message"} <Send size={16} /></button>
                </form>
            </div>
        </div>
      </div>
    </section>
  )
}