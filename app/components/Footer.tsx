import type {FooterQuery, HeaderQuery} from 'storefrontapi.generated';

interface FooterProps {
  footer: Promise<FooterQuery | null>;
  header: HeaderQuery;
  publicStoreDomain: string;
}

import {Mail, Phone, MapPin} from 'lucide-react';

export function Footer({footer, header, publicStoreDomain}: FooterProps) {
  return (
    <footer className="bg-black text-white">
        <div className='container m-auto'>
            <div className="max-w-7xl mx-auto px-6 py-12 grid grid-cols-2 md:grid-cols-4 gap-8">
                {/* Column 1: Shop Links - পরে বসাবো */}
                
                <div>
                    <h3 className="text-sm uppercase tracking-wide font-semibold mb-4">Shop</h3>
                    <nav className="flex flex-col gap-2">
                        <a href="/collections/all" className="text-sm !text-gray-300 hover:text-white transition-colors">
                        All Products
                        </a>
                        <a href="/collections/new-arrivals" className="text-sm !text-gray-300 hover:text-white transition-colors">
                        New Arrivals
                        </a>
                        <a href="/collections/best-sellers" className="text-sm !text-gray-300 hover:text-white transition-colors">
                        Best Sellers
                        </a>
                    </nav>
                </div>
                

                {/* Column 2: Company - পরে বসাবো */}
                <div>
                    <h3 className="text-sm uppercase tracking-wide font-semibold mb-4">Company</h3>
                    <nav className="flex flex-col gap-2">
                        <a href="/pages/about" className="text-sm !text-gray-300 hover:text-white transition-colors">
                        About Us
                        </a>
                        <a href="/pages/contact" className="text-sm !text-gray-300 hover:text-white transition-colors">
                        Contact
                        </a>
                        <a href="/policies/privacy-policy" className="text-sm !text-gray-300 hover:text-white transition-colors">
                        Privacy Policy
                        </a>
                        <a href="/policies/refund-policy" className="text-sm !text-gray-300 hover:text-white transition-colors">
                        Refund Policy
                        </a>
                    </nav>
                    </div>

                {/* Column 3: Contact - পরে বসাবো */}
                <div>
                    <h3 className="text-sm uppercase tracking-wide font-semibold mb-4">Contact</h3>
                    <div className="flex flex-col gap-3 text-sm text-gray-300">
                        <a href="mailto:support@fashionstore.com" className="flex !text-gray-300  items-center gap-2 hover:text-white transition-colors">
                        <Mail size={16} strokeWidth={1.5} />
                        qualixe.info@gmail.com
                        </a>
                        <a href="tel:+8801318442266" className="flex !text-gray-300 items-center gap-2 hover:text-white transition-colors">
                        <Phone size={16} strokeWidth={1.5} />
                        +880 1318442266
                        </a>
                        <div className="flex items-center gap-2">
                        <MapPin size={16} strokeWidth={1.5} />
                        Mirpur, Dhaka, Bangladesh
                        </div>
                    </div>
                    </div>

                {/* Column 4: Social - পরে বসাবো */}
                <div>
                    <h3 className="text-sm uppercase tracking-wide font-semibold mb-4">Follow Us</h3>
                    <div className="flex gap-4">
                        <a href="https://facebook.com" target="_blank" rel="noopener noreferrer" aria-label="Facebook" className="!text-white hover:text-gray-300 transition-colors">
                        <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                            <path d="M22 12c0-5.52-4.48-10-10-10S2 6.48 2 12c0 4.84 3.44 8.87 8 9.8V15h-2.4v-3H10V9.5C10 7.29 11.79 5.5 14 5.5h2.5v3H14c-.55 0-1 .45-1 1V12h3.5l-.5 3h-3v6.95c5.05-.5 9-4.76 9-9.95z"/>
                        </svg>
                        </a>
                        <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" aria-label="Instagram" className="!text-white hover:text-gray-300 transition-colors">
                        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                            <rect x="2" y="2" width="20" height="20" rx="5" ry="5"/>
                            <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/>
                            <line x1="17.5" y1="6.5" x2="17.51" y2="6.5"/>
                        </svg>
                        </a>
                        <a href="https://twitter.com" target="_blank" rel="noopener noreferrer" aria-label="X (Twitter)" className="!text-white hover:text-gray-300 transition-colors">
                        <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                            <path d="M13.6 10.6L20.1 3h-1.6l-5.6 6.6L8.4 3H3l6.8 9.9L3 21h1.6l5.9-7 4.8 7H21l-7.4-10.4zm-2.1 2.4l-.7-1L5.4 4.2h2.4l4.4 6.3.7 1 5.8 8.3h-2.4l-4.7-6.7z"/>
                        </svg>
                        </a>
                    </div>
                </div>
            </div>

            {/* Bottom bar: Copyright - পরে বসাবো */}
            <div className="border-t border-gray-800 px-6 py-4">
                <p className="text-center text-xs text-gray-400">
                    © {new Date().getFullYear()} {header.shop.name}. All rights reserved.
                </p>
                </div>
        </div>
      
    </footer>
  );
}