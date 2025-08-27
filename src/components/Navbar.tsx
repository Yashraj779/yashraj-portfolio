import { Button } from "./ui/button";

export default function Navbar() {
  return (
    <nav className="flex items-center justify-between p-4 px-8 border-b">
      <div className="text-xl font-bold">
        <a href="/">Yashraj Jangir S.</a>
      </div>
      <div className="flex items-center gap-6 text-lg">
        <a href="#about" className="hover:text-gray-400 transition-colors">
          About
        </a>
        <a href="#projects" className="hover:text-gray-400 transition-colors">
          Projects
        </a>
        <Button asChild>
          <a href="#contact">Contact Me</a>
        </Button>
      </div>
    </nav>
  );
}