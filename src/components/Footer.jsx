import { Facebook, Github, Linkedin } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="footer">
      <strong>EarnPilot</strong>
      <p>Micro tasks, transparent rewards, and practical earning workflows for modern teams.</p>
      <div className="socials">
        <a href="https://github.com/" aria-label="GitHub"><Github /></a>
        <a href="https://linkedin.com/" aria-label="LinkedIn"><Linkedin /></a>
        <a href="https://facebook.com/" aria-label="Facebook"><Facebook /></a>
      </div>
    </footer>
  );
}
