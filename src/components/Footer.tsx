import React from 'react';
import Link from 'next/link';
import { Facebook, Instagram } from 'lucide-react'; 

export default function Footer() {
  return (
    <footer className="bg-[#7A4E7A] text-white py-10 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-8">
        {/* Company Info */}
        <div className="col-span-1">
          <h3 className="text-xl font-bold text-gold mb-4">Crafted Whispers</h3>
          <p className="text-sm text-gray-300">
            Handcrafted wedding essentials, pearl & crystal collections, and bespoke bouquets. Made with love in Pakistan.
          </p>
          <div className="flex space-x-4 mt-4">
            {/* Updated Social Media Icons with Lucide-React */}
            <a 
              href="https://www.facebook.com/your-page-url" 
              target="_blank" 
              rel="noopener noreferrer" 
              className="text-gray-300 hover:text-gold transition-colors"
              aria-label="Follow us on Facebook"
            >
              <Facebook className="h-6 w-6" />
            </a>
            <a 
              href="https://www.instagram.com/your-profile-url" 
              target="_blank" 
              rel="noopener noreferrer" 
              className="text-gray-300 hover:text-gold transition-colors"
              aria-label="Follow us on Instagram"
            >
              <Instagram className="h-6 w-6" />
            </a>
          </div>
        </div>

        {/* Quick Links */}
        <div className="col-span-1">
          <h3 className="text-xl font-bold text-gold mb-4">Quick Links</h3>
          <ul className="space-y-2">
            <li><Link href="/shop" className="text-gray-300 hover:text-gold transition-colors">Shop All</Link></li>
            <li><Link href="/custom-orders" className="text-gray-300 hover:text-gold transition-colors">Custom Orders</Link></li>
            <li><Link href="/our-story" className="text-gray-300 hover:text-gold transition-colors">Our Story</Link></li>
            <li><Link href="/faq" className="text-gray-300 hover:text-gold transition-colors">FAQ</Link></li>
            <li><Link href="/contact" className="text-gray-300 hover:text-gold transition-colors">Contact Us</Link></li>
          </ul>
        </div>

        {/* Categories */}
        <div className="col-span-1">
          <h3 className="text-xl font-bold text-gold mb-4">Categories</h3>
          <ul className="space-y-2">
            <li><Link href="/shop?category=wedding-essentials" className="text-gray-300 hover:text-gold transition-colors">Wedding Essentials</Link></li>
            <li><Link href="/shop?category=pearl-collection" className="text-gray-300 hover:text-gold transition-colors">Pearl Collection</Link></li>
            <li><Link href="/shop?category=crystal-collection" className="text-gray-300 hover:text-gold transition-colors">Crystal Collection</Link></li>
            <li><Link href="/shop?category=bouquet-collection" className="text-gray-300 hover:text-gold transition-colors">Bouquet Collection</Link></li>
          </ul>
        </div>

        {/* Contact Info */}
        <div className="col-span-1">
          <h3 className="text-xl font-bold text-gold mb-4">Get in Touch</h3>
          <p className="text-sm text-gray-300">
            Email: craftedwhispers34@gmail.com<br />
            Phone: +92 3180305269<br />
            Address: Karachi, Pakistan
          </p>
          <p className="text-sm text-gray-300 mt-4">
            &copy; {new Date().getFullYear()} Crafted Whispers. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}