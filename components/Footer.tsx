import { FaGithub, FaLinkedin, FaTwitter } from 'react-icons/fa';

export default function Footer() {
  return (
    <footer className="glass-card mt-20">
      <div className="max-w-7xl mx-auto px-6 py-8 text-center">
        <p className="text-white/90">© 2025 Devlink. All rights reserved.</p>
        <div className="flex justify-center gap-6 mt-4">
          <a href="#" className="text-white/80 hover:text-white transition-all text-xl hover:scale-110">
            <FaGithub />
          </a>
          <a href="#" className="text-white/80 hover:text-white transition-all text-xl hover:scale-110">
            <FaLinkedin />
          </a>
          <a href="#" className="text-white/80 hover:text-white transition-all text-xl hover:scale-110">
            <FaTwitter />
          </a>
        </div>
      </div>
    </footer>
  );
}
