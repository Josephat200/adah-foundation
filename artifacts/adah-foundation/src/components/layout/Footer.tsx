import { Link } from "wouter";
import { FaFacebook, FaTiktok } from "react-icons/fa";
import { MapPin, Mail, Phone, Clock, Heart } from "lucide-react";

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-card border-t border-border mt-auto">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-8">
          
          {/* Brand */}
          <div className="space-y-4">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-full bg-primary flex items-center justify-center text-primary-foreground">
                <Heart className="w-4 h-4" />
              </div>
              <span className="font-display font-bold text-xl text-foreground">
                The Adah Foundation
              </span>
            </div>
            <p className="text-muted-foreground text-sm leading-relaxed">
              A youth-led community based organization dedicated to preventing gender-based violence and empowering women, youth, and communities through advocacy, education, and sustainable development.
            </p>
            <div className="flex items-center space-x-4 pt-2">
              <a href="#" className="w-10 h-10 rounded-full bg-muted flex items-center justify-center text-muted-foreground hover:bg-primary hover:text-primary-foreground transition-colors" aria-label="Facebook">
                <FaFacebook className="w-5 h-5" />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-muted flex items-center justify-center text-muted-foreground hover:bg-primary hover:text-primary-foreground transition-colors" aria-label="TikTok">
                <FaTiktok className="w-5 h-5" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-display font-semibold text-foreground mb-6">Quick Links</h3>
            <ul className="space-y-3">
              <li><Link href="/" className="text-muted-foreground hover:text-primary transition-colors text-sm">Home</Link></li>
              <li><Link href="/about" className="text-muted-foreground hover:text-primary transition-colors text-sm">About Us</Link></li>
              <li><Link href="/services" className="text-muted-foreground hover:text-primary transition-colors text-sm">Our Services</Link></li>
              <li><Link href="/news" className="text-muted-foreground hover:text-primary transition-colors text-sm">News & Events</Link></li>
              <li><Link href="/donate" className="text-muted-foreground hover:text-primary transition-colors text-sm">Donate</Link></li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="font-display font-semibold text-foreground mb-6">Contact Us</h3>
            <ul className="space-y-4">
              <li className="flex items-start space-x-3 text-sm text-muted-foreground">
                <MapPin className="w-5 h-5 text-primary shrink-0" />
                <span>Kisumu, Kenya</span>
              </li>
              <li className="flex items-start space-x-3 text-sm text-muted-foreground">
                <Mail className="w-5 h-5 text-primary shrink-0" />
                <a href="mailto:adahfoundationthe@gmail.com" className="hover:text-primary transition-colors">
                  adahfoundationthe@gmail.com
                </a>
              </li>
              <li className="flex items-start space-x-3 text-sm text-muted-foreground">
                <Phone className="w-5 h-5 text-primary shrink-0" />
                <div className="flex flex-col">
                  <a href="tel:+254707893781" className="hover:text-primary transition-colors">+254 707 893 781</a>
                  <a href="tel:+254792617355" className="hover:text-primary transition-colors">+254 792 617 355</a>
                </div>
              </li>
            </ul>
          </div>

          {/* Hours */}
          <div>
            <h3 className="font-display font-semibold text-foreground mb-6">Opening Hours</h3>
            <ul className="space-y-4">
              <li className="flex items-start space-x-3 text-sm text-muted-foreground">
                <Clock className="w-5 h-5 text-primary shrink-0" />
                <div className="flex flex-col">
                  <span className="font-medium text-foreground">Mon – Fri</span>
                  <span>8:00 AM – 5:00 PM</span>
                </div>
              </li>
              <li className="flex items-start space-x-3 text-sm text-muted-foreground ml-8">
                <div className="flex flex-col">
                  <span className="font-medium text-foreground">Saturday</span>
                  <span>8:00 AM – 4:00 PM</span>
                </div>
              </li>
              <li className="flex items-start space-x-3 text-sm text-muted-foreground ml-8">
                <div className="flex flex-col">
                  <span className="font-medium text-foreground">Sunday</span>
                  <span>Closed</span>
                </div>
              </li>
            </ul>
          </div>

        </div>

        <div className="border-t border-border mt-12 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-sm text-muted-foreground">
            &copy; {currentYear} The Adah Foundation. All rights reserved.
          </p>
          <p className="text-sm text-muted-foreground font-display">
            Together For A Better Tomorrow
          </p>
        </div>
      </div>
    </footer>
  );
}
