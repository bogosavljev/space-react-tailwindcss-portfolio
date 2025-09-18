import { ArrowUp } from "lucide-react"

export const Footer = () => {
  return (
    <footer className="py-12 px-8 bg-card relative border-t border-border mt-12 pt-8 flex flex-wrap justify-between items-center">
      <p className="text-sm text-muted-foreground">&copy; {new Date().getFullYear()} Djuka UI Developer. All rights reserved.</p>
      <a href="#hero" className="p-3 bg-primary/10 rounded-full hover:bg-primary/20 text-primary transition-colors duration-300">
        <ArrowUp size={20} />
      </a>
    </footer>
  );
}