import { Link } from 'react-router-dom';
import { Facebook, Twitter, Instagram, Youtube } from 'lucide-react';
import siteData from '@/data/siteData.json';

const Footer = () => {
  const { footer } = siteData;

  return (
    <footer className="bg-foreground text-background pt-12 pb-6">
      <div className="container-main">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-8">
          {/* About */}
          <div>
            <Link to="/" className="inline-block mb-4">
              <span className="text-2xl font-bold">
                <span className="text-background">CASH</span>
                <span className="text-primary">KARO</span>
              </span>
            </Link>
            <p className="text-sm text-background/70 leading-relaxed">
              {footer.about}
            </p>
          </div>

          {/* Company Links */}
          <div>
            <h4 className="font-semibold mb-4">Company</h4>
            <ul className="space-y-2">
              {footer.links.company.map((link) => (
                <li key={link.href}>
                  <Link
                    to={link.href}
                    className="text-sm text-background/70 hover:text-primary transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Help Links */}
          <div>
            <h4 className="font-semibold mb-4">Help & Support</h4>
            <ul className="space-y-2">
              {footer.links.help.map((link) => (
                <li key={link.href}>
                  <Link
                    to={link.href}
                    className="text-sm text-background/70 hover:text-primary transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Categories */}
          <div>
            <h4 className="font-semibold mb-4">Popular Categories</h4>
            <ul className="space-y-2">
              {footer.links.categories.map((link) => (
                <li key={link.href}>
                  <Link
                    to={link.href}
                    className="text-sm text-background/70 hover:text-primary transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Social Links & Copyright */}
        <div className="border-t border-background/20 pt-6 flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-4">
            <a href={footer.social.facebook} target="_blank" rel="noopener noreferrer" className="hover:text-primary transition-colors">
              <Facebook className="h-5 w-5" />
            </a>
            <a href={footer.social.twitter} target="_blank" rel="noopener noreferrer" className="hover:text-primary transition-colors">
              <Twitter className="h-5 w-5" />
            </a>
            <a href={footer.social.instagram} target="_blank" rel="noopener noreferrer" className="hover:text-primary transition-colors">
              <Instagram className="h-5 w-5" />
            </a>
            <a href={footer.social.youtube} target="_blank" rel="noopener noreferrer" className="hover:text-primary transition-colors">
              <Youtube className="h-5 w-5" />
            </a>
          </div>
          <p className="text-sm text-background/60">
            © {new Date().getFullYear()} Dealsgram. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
