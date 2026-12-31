// src/components/Footer.jsx
import React from 'react';
import { FaGithub, FaLinkedin, FaTwitter, FaEnvelope, FaArrowUp } from 'react-icons/fa';

const quickLinks = [
  { name: 'Home', href: '#home' },
  { name: 'About', href: '#about' },
  { name: 'Skills', href: '#skills' },
  { name: 'Projects', href: '#projects' },
  { name: 'Contact', href: '#contact' },
];

const socialLinks = [
  { name: 'GitHub', url: 'https://github.com/Habib-de', Icon: FaGithub },
  { name: 'LinkedIn', url: 'https://www.linkedin.com/in/ahmed-muhamed-5b37a5184', Icon: FaLinkedin },
  { name: 'Twitter/X', url: 'https://x.com/xabiiib0790', Icon: FaTwitter },
  { name: 'Email', url: 'mailto:xabiiib0790@gmail.com', Icon: FaEnvelope },
];

const focusRing =
  'focus:outline-none focus-visible:ring-2 focus-visible:ring-primary rounded';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-gray-900 border-t border-gray-800">
      <div className="container mx-auto px-6">
        {/* Main section: centred on phones, three columns from md up */}
        <div className="grid gap-8 py-10 text-center md:grid-cols-3 md:gap-12 md:py-12 md:text-left">
          {/* Brand */}
          <div>
            <h3 className="text-xl font-bold text-white">Abib Ahmed</h3>
            <p className="mt-2 text-sm text-gray-400">
              Software Engineer, Full-Stack &amp; Backend Systems
            </p>
          </div>

          {/* Links */}
          <nav aria-label="Footer">
            <h4 className="hidden md:block mb-3 font-semibold text-white">Quick links</h4>
            <ul className="flex flex-wrap justify-center gap-x-5 gap-y-1 md:flex-col md:items-start">
              {quickLinks.map((link) => (
                <li key={link.name}>
                  <a
                    href={link.href}
                    className={`inline-block py-1 text-sm text-gray-400 hover:text-white transition-colors ${focusRing}`}
                  >
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          {/* Contact: desktop only, phones use the icons below */}
          <address className="hidden md:block not-italic text-sm text-gray-400">
            <h4 className="mb-3 text-base font-semibold text-white">Contact</h4>
            <p className="py-1">Nairobi, Kenya</p>
            <p className="py-1">
              <a href="tel:+254741848348" className={`hover:text-white ${focusRing}`}>
                +254 741 848 348
              </a>
            </p>
            <p className="py-1">
              <a href="mailto:xabiiib0790@gmail.com" className={`hover:text-white break-all ${focusRing}`}>
                xabiiib0790@gmail.com
              </a>
            </p>
          </address>
        </div>

        {/* Bottom bar */}
        <div className="flex flex-col-reverse items-center gap-4 border-t border-gray-800 py-6 md:flex-row md:justify-between">
          <p className="text-sm text-gray-400">
            &copy; {currentYear} Abib Ahmed. All rights reserved.
          </p>

          <div className="flex items-center gap-2">
            {socialLinks.map(({ name, url, Icon }) => (
              <a
                key={name}
                href={url}
                aria-label={name}
                title={name}
                {...(url.startsWith('http') && { target: '_blank', rel: 'noopener noreferrer' })}
                className={`p-3 text-lg text-gray-400 hover:text-white transition-colors ${focusRing}`}
              >
                <Icon />
              </a>
            ))}
            <button
              type="button"
              onClick={scrollToTop}
              aria-label="Scroll to top"
              className={`ml-2 p-3 bg-gray-800 text-gray-400 hover:text-white transition-colors ${focusRing}`}
            >
              <FaArrowUp />
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
