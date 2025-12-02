'use client';

import { Button } from '@/components/ui/button';
import { Separator } from '@/components/ui/separator';
import { Github, Twitter, Linkedin, Mail, MapPin, Phone } from 'lucide-react';
import { useSmartNavigation } from '@/hooks/useSmartNavigation';

const DEFAULT_FOOTER = {
  companyName: 'TechFlow',
  tagline:
    'Revolutionizing business operations with intelligent automation and seamless integration',
  description:
    'Empowering startups and enterprises with cutting-edge technology solutions that drive growth and innovation.',

  // Company Links
  companyLinks: [
    { label: 'About Us', href: '/about' },
    { label: 'Careers', href: '/careers' },
  ],

  // Legal Links
  legalLinks: [
    { label: 'Privacy Policy', href: '/privacy' },
    { label: 'Terms of Service', href: '/terms' },
  ],

  // Social Links
  socialLinks: [
    { platform: 'GitHub', href: 'https://github.com/techflow', icon: 'github' },
    { platform: 'Twitter', href: 'https://twitter.com/techflow', icon: 'twitter' },
  ],

  // Contact Info
  contactEmail: 'hello@techflow.com',
  contactPhone: '+1 (555) 123-4567',
  address: 'San Francisco, CA',

  // Newsletter
  newsletterTitle: 'Stay Updated',
  newsletterDescription: 'Get the latest updates on our products and features.',
  newsletterPlaceholder: 'Enter your email',
  newsletterButtonText: 'Subscribe',

  // Copyright
  copyrightText: '© 2024 TechFlow. All rights reserved.',

  // CTA
  ctaTitle: 'Ready to Transform Your Business?',
  ctaDescription: 'Join thousands of companies already using our platform.',
  ctaButtonText: 'Get Started Free',
  ctaButtonHref: '/signup',
} as const;

type FooterProps = Partial<typeof DEFAULT_FOOTER>;

export default function Footer(props: FooterProps) {
  const config = { ...DEFAULT_FOOTER, ...props };
  const navigate = useSmartNavigation();

  const handleNavigation = (href: string) => {
    if (href.startsWith('http')) {
      window.open(href, '_blank', 'noopener,noreferrer');
    } else {
      navigate(href);
    }
  };

  const renderSocialIcon = (iconName: string) => {
    switch (iconName) {
      case 'github':
        return <Github className="h-5 w-5" />;
      case 'twitter':
        return <Twitter className="h-5 w-5" />;
      case 'linkedin':
        return <Linkedin className="h-5 w-5" />;
      default:
        return <Mail className="h-5 w-5" />;
    }
  };

  return (
    <section id="footer" className="bg-background text-foreground border-t border-border">
      {/* CTA Section */}
      <div className="bg-primary text-primary-foreground py-16">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto">
            <h2 className="text-3xl sm:text-4xl font-bold mb-4">
              <span data-editable="ctaTitle">{config.ctaTitle}</span>
            </h2>
            <p className="text-lg mb-8 text-primary-foreground/90">
              <span data-editable="ctaDescription">{config.ctaDescription}</span>
            </p>
            <Button
              size="lg"
              variant="secondary"
              onClick={() => handleNavigation(config.ctaButtonHref)}
              data-editable-href="ctaButtonHref"
              data-href={config.ctaButtonHref}
              className="bg-background text-foreground hover:bg-background/90"
            >
              <span data-editable="ctaButtonText">{config.ctaButtonText}</span>
            </Button>
          </div>
        </div>
      </div>

      {/* Main Footer Content */}
      <div className="py-16">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid gap-12 lg:grid-cols-4 md:grid-cols-2">
            {/* Company Info */}
            <div className="lg:col-span-2">
              <h3 className="text-2xl font-bold mb-4">
                <span data-editable="companyName">{config.companyName}</span>
              </h3>
              <p className="text-muted-foreground mb-4 text-sm">
                <span data-editable="tagline">{config.tagline}</span>
              </p>
              <p className="text-muted-foreground mb-6 max-w-md">
                <span data-editable="description">{config.description}</span>
              </p>

              {/* Contact Info */}
              <div className="space-y-3">
                <div className="flex items-center gap-3 text-sm text-muted-foreground">
                  <Mail className="h-4 w-4" />
                  <span data-editable="contactEmail">{config.contactEmail}</span>
                </div>
                <div className="flex items-center gap-3 text-sm text-muted-foreground">
                  <Phone className="h-4 w-4" />
                  <span data-editable="contactPhone">{config.contactPhone}</span>
                </div>
                <div className="flex items-center gap-3 text-sm text-muted-foreground">
                  <MapPin className="h-4 w-4" />
                  <span data-editable="address">{config.address}</span>
                </div>
              </div>
            </div>

            {/* Company Links */}
            <div>
              <h4 className="font-semibold mb-4">Company</h4>
              <ul className="space-y-3">
                {config.companyLinks.map((link, idx) => (
                  <li key={idx}>
                    <button
                      onClick={() => handleNavigation(link.href)}
                      className="text-muted-foreground hover:text-foreground transition-colors text-sm"
                      data-editable-href={`companyLinks[${idx}].href`}
                      data-href={link.href}
                    >
                      <span data-editable={`companyLinks[${idx}].label`}>{link.label}</span>
                    </button>
                  </li>
                ))}
              </ul>
            </div>

            {/* Legal Links */}
            <div>
              <h4 className="font-semibold mb-4">Legal</h4>
              <ul className="space-y-3">
                {config.legalLinks.map((link, idx) => (
                  <li key={idx}>
                    <button
                      onClick={() => handleNavigation(link.href)}
                      className="text-muted-foreground hover:text-foreground transition-colors text-sm"
                      data-editable-href={`legalLinks[${idx}].href`}
                      data-href={link.href}
                    >
                      <span data-editable={`legalLinks[${idx}].label`}>{link.label}</span>
                    </button>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <Separator className="my-12" />

          {/* Bottom Section */}
          <div className="flex flex-col sm:flex-row justify-between items-center gap-6">
            <p className="text-sm text-muted-foreground">
              <span data-editable="copyrightText">{config.copyrightText}</span>
            </p>

            {/* Social Links */}
            <div className="flex items-center gap-4">
              {config.socialLinks.map((social, idx) => (
                <button
                  key={idx}
                  onClick={() => handleNavigation(social.href)}
                  className="text-muted-foreground hover:text-foreground transition-colors p-2 hover:bg-accent rounded-md"
                  aria-label={social.platform}
                  data-editable-href={`socialLinks[${idx}].href`}
                  data-href={social.href}
                >
                  {renderSocialIcon(social.icon)}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
