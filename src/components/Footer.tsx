import { Leaf, Facebook, Twitter, Instagram, Linkedin } from 'lucide-react';
import logo from '@/assets/logo.png';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  const quickLinks = [
    { label: 'About', href: '#about' },
    { label: 'Services', href: '#services' },
    { label: 'Products', href: '#products' },
    { label: 'Workshops', href: '#workshops' },
    { label: 'Contact', href: '#contact' },
  ];

  const services = [
    { label: 'Waste Collection', href: '#services' },
    { label: 'Product Sales', href: '#products' },
    { label: 'Workshops', href: '#workshops' },
    { label: 'B2B Partnerships', href: '#contact' },
  ];

  const socials = [
    { icon: Facebook, href: '#', label: 'Facebook' },
    { icon: Twitter, href: '#', label: 'Twitter' },
    { icon: Instagram, href: '#', label: 'Instagram' },
    { icon: Linkedin, href: '#', label: 'LinkedIn' },
  ];

  const teamMembers = [
    { name: 'D. Sudheendra', id: '231U1R1031' },
    { name: 'O. Shashikumar', id: '231U1R1032' },
    { name: 'M. Vinayrao', id: '231U1R1033' },
    { name: 'G. Siddhartha', id: '231U1R1034' },
  ];

  return (
    <footer className="bg-foreground text-primary-foreground">
      {/* Main Footer */}
      <div className="container-max mx-auto px-4 md:px-8 py-16">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* Brand */}
          <div className="lg:col-span-1">
            <a href="#" className="flex items-center gap-3 mb-6">
              <div className="w-12 h-12 bg-primary-foreground rounded-xl p-1">
                <img src={logo} alt="GreenCycle" className="w-full h-full object-contain" />
              </div>
              <span className="font-display text-2xl font-bold">GreenCycle</span>
            </a>
            <p className="text-primary-foreground/70 mb-6">
              Turning waste into worth. A student-led initiative from Aurora University dedicated to sustainable waste management.
            </p>
            {/* Social Links */}
            <div className="flex gap-3">
              {socials.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  aria-label={social.label}
                  className="w-10 h-10 rounded-xl bg-primary-foreground/10 flex items-center justify-center hover:bg-primary-foreground/20 transition-colors"
                >
                  <social.icon className="w-5 h-5" />
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-display text-lg font-bold mb-6">Quick Links</h4>
            <ul className="space-y-3">
              {quickLinks.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    className="text-primary-foreground/70 hover:text-primary-foreground transition-colors"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 className="font-display text-lg font-bold mb-6">Services</h4>
            <ul className="space-y-3">
              {services.map((service) => (
                <li key={service.label}>
                  <a
                    href={service.href}
                    className="text-primary-foreground/70 hover:text-primary-foreground transition-colors"
                  >
                    {service.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Team Credits */}
          <div>
            <h4 className="font-display text-lg font-bold mb-6">Team Credits</h4>
            <p className="text-primary-foreground/70 text-sm mb-4">
              LG - 10 CSE 3A, Aurora University
            </p>
            <ul className="space-y-2">
              {teamMembers.map((member) => (
                <li key={member.id} className="text-sm">
                  <span className="text-primary-foreground">{member.name}</span>
                  <span className="text-primary-foreground/50 ml-2">({member.id})</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-primary-foreground/10">
        <div className="container-max mx-auto px-4 md:px-8 py-6">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <p className="text-primary-foreground/50 text-sm text-center md:text-left">
              © {currentYear} GreenCycle. All rights reserved. Made with <Leaf className="inline w-4 h-4 text-saffron" /> for a greener future.
            </p>
            <div className="flex gap-6 text-sm text-primary-foreground/50">
              <a href="#" className="hover:text-primary-foreground transition-colors">Privacy Policy</a>
              <a href="#" className="hover:text-primary-foreground transition-colors">Terms of Service</a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
