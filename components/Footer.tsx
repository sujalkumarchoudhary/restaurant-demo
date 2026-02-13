
import * as React from 'react';
import { useState } from 'react';

const Footer: React.FC = () => {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleNewsletterSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;
    // TODO: Connect to a real email marketing service (Mailchimp, SendGrid, etc.)
    console.log('Newsletter subscription:', email);
    setSubscribed(true);
    setEmail('');
    setTimeout(() => setSubscribed(false), 3000);
  };

  const currentYear = new Date().getFullYear();

  return (
    <footer id="contact" className="bg-white pt-24 pb-12 border-t border-neutral-soft">
      <div className="max-w-7xl mx-auto px-6 lg:px-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-16">
          <div className="space-y-8">
            <div className="flex items-center gap-3">
              <div className="size-9 bg-primary/20 flex items-center justify-center rounded-lg text-primary">
                <span className="material-symbols-outlined text-2xl">restaurant</span>
              </div>
              <h2 className="text-xl font-bold tracking-tight text-text-main">The Rose Bistro</h2>
            </div>
            <p className="text-text-muted text-base leading-relaxed font-light">
              Redefining the modern dining experience through minimalist aesthetics and organic craftsmanship. Every plate is a new discovery.
            </p>
            <div className="flex gap-4">
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Follow us on Instagram"
                className="size-11 bg-neutral-soft rounded-full flex items-center justify-center hover:bg-primary hover:text-white transition-all duration-300 transform hover:scale-110 hover:-rotate-6 hover:shadow-md active:scale-95"
              >
                <span className="material-symbols-outlined text-xl">photo_camera</span>
              </a>
              <a
                href="https://therosebistro.com"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Visit our website"
                className="size-11 bg-neutral-soft rounded-full flex items-center justify-center hover:bg-primary hover:text-white transition-all duration-300 transform hover:scale-110 hover:rotate-6 hover:shadow-md active:scale-95"
              >
                <span className="material-symbols-outlined text-xl">public</span>
              </a>
              <a
                href="mailto:hello@therosebistro.com"
                aria-label="Email us"
                className="size-11 bg-neutral-soft rounded-full flex items-center justify-center hover:bg-primary hover:text-white transition-all duration-300 transform hover:scale-110 hover:-rotate-6 hover:shadow-md active:scale-95"
              >
                <span className="material-symbols-outlined text-xl">chat_bubble</span>
              </a>
            </div>
          </div>

          <div className="space-y-8">
            <h4 className="font-black text-sm uppercase tracking-widest text-primary">Hours</h4>
            <ul className="text-base text-text-muted space-y-4">
              <li className="flex justify-between border-b border-neutral-soft pb-2 font-light">
                <span>Mon - Thu</span> <span>17:00 - 22:00</span>
              </li>
              <li className="flex justify-between border-b border-neutral-soft pb-2 font-bold text-text-main">
                <span>Fri - Sat</span> <span>17:00 - 00:00</span>
              </li>
              <li className="flex justify-between pb-2 font-light">
                <span>Sunday</span> <span>10:00 - 21:00</span>
              </li>
            </ul>
          </div>

          <div className="space-y-8">
            <h4 className="font-black text-sm uppercase tracking-widest text-primary">Location</h4>
            <div className="space-y-4">
              <p className="text-base text-text-muted leading-relaxed font-light">
                124 Culinary Heights Blvd.<br />
                Lower Manhattan, NY 10013
              </p>
              <a
                href="https://maps.google.com/?q=124+Culinary+Heights+Blvd+Lower+Manhattan+NY+10013"
                target="_blank"
                rel="noopener noreferrer"
                className="text-primary text-base font-bold flex items-center gap-2 group hover:underline underline-offset-4"
              >
                Get Directions
                <span className="material-symbols-outlined text-sm group-hover:translate-x-1 transition-transform">arrow_forward</span>
              </a>
            </div>
          </div>

          <div className="space-y-8">
            <h4 className="font-black text-sm uppercase tracking-widest text-primary">Newsletter</h4>
            <p className="text-base text-text-muted font-light">Join our list for exclusive seasonal menu previews and events.</p>
            <form onSubmit={handleNewsletterSubmit} className="flex gap-2">
              <label htmlFor="newsletter-email" className="sr-only">Email address</label>
              <input
                id="newsletter-email"
                className="flex-1 bg-neutral-soft border-none rounded-xl px-5 py-3 text-sm focus:ring-2 focus:ring-primary/30 transition-shadow"
                placeholder="Email address"
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
              <button
                type="submit"
                className="bg-primary text-white p-3 rounded-xl hover:bg-primary/90 transition-colors shadow-md active:scale-95"
                aria-label="Subscribe to newsletter"
              >
                <span className="material-symbols-outlined">{subscribed ? 'check' : 'send'}</span>
              </button>
            </form>
            {subscribed && (
              <p className="text-sm text-primary font-medium animate-fade-in">Thanks for subscribing!</p>
            )}
          </div>
        </div>

        <div className="mt-24 pt-10 border-t border-neutral-soft flex flex-col md:flex-row justify-between items-center gap-6 text-sm text-text-muted font-light">
          <p>&copy; {currentYear} The Rose Bistro. All rights reserved. Crafted with passion.</p>
          <div className="flex gap-8">
            <a href="/privacy" className="hover:text-primary transition-colors">Privacy Policy</a>
            <a href="/terms" className="hover:text-primary transition-colors">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
