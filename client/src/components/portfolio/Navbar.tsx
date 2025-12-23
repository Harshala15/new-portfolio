import { motion } from "framer-motion";
import { Link } from "wouter";
import { Menu, X, Github, Linkedin, Mail } from "lucide-react";
import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";

const navItems = [
  { name: "About", href: "#about", testId: "nav-link-about" },
  { name: "Experience", href: "#experience", testId: "nav-link-experience" },
  { name: "Projects", href: "#projects", testId: "nav-link-projects" },
  { name: "Skills", href: "#skills", testId: "nav-link-skills" },
  { name: "Contact", href: "#contact", testId: "nav-link-contact" },
];

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToSection = (href: string) => {
    setIsOpen(false);
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <motion.nav
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.5 }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled ? "py-4 glass shadow-lg" : "py-6 bg-transparent"
      }`}
    >
      <div className="container mx-auto px-4 flex items-center justify-between">
        <Link href="/">
          <span className="text-2xl font-bold font-heading tracking-tight text-gradient cursor-pointer" data-testid="nav-logo">
            Harshala
          </span>
        </Link>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center gap-8">
          {navItems.map((item) => (
            <button
              key={item.name}
              onClick={() => scrollToSection(item.href)}
              className="text-sm font-medium hover:text-primary transition-colors"
              data-testid={item.testId}
            >
              {item.name}
            </button>
          ))}
          <div className="flex items-center gap-4 ml-4">
            <a href="https://github.com/Harshala15" target="_blank" rel="noopener noreferrer" className="hover:text-primary transition-colors" data-testid="social-github" title="GitHub Profile">
              <Github className="w-5 h-5" />
            </a>
            <a href="https://www.linkedin.com/in/harshala-k-patil-24b89b282" target="_blank" rel="noopener noreferrer" className="hover:text-primary transition-colors" data-testid="social-linkedin" title="LinkedIn Profile">
              <Linkedin className="w-5 h-5" />
            </a>
          </div>
        </div>

        {/* Mobile Nav */}
        <div className="md:hidden">
          <Sheet open={isOpen} onOpenChange={setIsOpen}>
            <SheetTrigger asChild>
              <Button variant="ghost" size="icon">
                <Menu className="w-6 h-6" />
              </Button>
            </SheetTrigger>
            <SheetContent>
              <div className="flex flex-col gap-6 mt-10">
                {navItems.map((item) => (
                  <button
                    key={item.name}
                    onClick={() => scrollToSection(item.href)}
                    className="text-lg font-medium text-left hover:text-primary transition-colors"
                    data-testid={`${item.testId}-mobile`}
                  >
                    {item.name}
                  </button>
                ))}
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </motion.nav>
  );
}
