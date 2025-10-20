'use client';

import { useState,useEffect, useCallback } from 'react';
import BenefitCard from "./Footer/BenefitCard";
import SocialIcon from "./Footer/SocialIcon";
import QuickLinkSection from './Footer/QuickLinkSection';
import {benefits,quickLinks,socialLinks,paymentMethods,legalLinks} from "./Footer/Data";
import {ShoppingBag,ArrowUp,Star,Phone,Mail,Clock,Send} from "lucide-react"




const throttle = (func: Function, limit: number) => {
    let inThrottle: boolean;
    return function(this: any, ...args: any[]) {
        if (!inThrottle) {
            func.apply(this, args);
            inThrottle = true;
            setTimeout(() => inThrottle = false, limit);
        }
    }
};

export default function FooterMain() {
    const [email, setEmail] = useState<string>('');
    const [showScrollTop, setShowScrollTop] = useState<boolean>(false);
    const [isSubmitting, setIsSubmitting] = useState<boolean>(false);

    // Optimized scroll handler with throttling
    const handleScroll = useCallback(
        throttle(() => {
            setShowScrollTop(window.scrollY > 400);
        }, 100),
        []
    );

    useEffect(() => {
        window.addEventListener('scroll', handleScroll, { passive: true });
        return () => window.removeEventListener('scroll', handleScroll);
    }, [handleScroll]);

    const handleSubmit = useCallback(async (e: React.FormEvent) => {
        e.preventDefault();
        if (!email.trim()) return;
        
        setIsSubmitting(true);
        // Simulate API call
        await new Promise(resolve => setTimeout(resolve, 800));
        console.log('Email submitted:', email);
        setEmail('');
        setIsSubmitting(false);
    }, [email]);

    const scrollToTop = useCallback(() => {
        window.scrollTo({ top: 0, behavior: 'smooth' });
    }, []);
    
    return(
    <>
        <footer className="bg-white border-t border-gray-200">
      {/* Benefits Bar */}
      <div className="bg-gradient-to-r from-slate-100 via-slate-50 to-slate-100 border-b border-slate-200">
        <div className="max-w-screen-2xl flex justify-center items-center px-4 sm:px-6 lg:px-8 py-8">
          <div className="grid  md:grid-cols-4 lg:grid-cols-4 gap-6 sm:grid-cols-2">
            {benefits.map((benefit, index) => (
              <BenefitCard
                key={index}
                icon={benefit.icon}
                title={benefit.title}
                description={benefit.description}
              />
            ))}
          </div>
        </div>
      </div>
      {/* Main Footer Content */}
      <div className="bg-white">
        <div className="max-w-screen-2xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
          <div className="grid grid-cols-1 lg:grid-cols-6 md:grid-cols-3 gap-6">
            
            {/* Company Info & Newsletter */}
            <div className="lg:col-span-2 space-y-8">
              {/* Brand */}
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 bg-gradient-to-br from-green-600 to-green-600 rounded-xl flex items-center justify-center shadow-lg">
                  <ShoppingBag className="text-white" size={28} />
                </div>
                <div>
                  <h3 className="font-bold text-3xl bg-gradient-to-r from-slate-800 to-slate-600 bg-clip-text text-transparent">
                    LuxeMart
                  </h3>
                  <div className="flex items-center gap-1 mt-1">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} size={12} className="text-yellow-400 fill-current" />
                    ))}
                    <span className="text-xs text-slate-500 ml-1">4.9/5</span>
                  </div>
                </div>
              </div>
              
              {/* Description */}
              <p className="text-slate-600 text-sm leading-relaxed max-w-sm">
                Your premier destination for luxury shopping with over 1M+ satisfied customers. 
                Quality products, competitive prices, and world-class service since 2020.
              </p>

              {/* Contact Info */}
              <div className="space-y-3">
                <div className="flex items-center gap-3 text-sm text-slate-600 hover:text-green-600 transition-colors duration-200 cursor-pointer">
                  <div className="w-8 h-8 bg-green-50 rounded-lg flex items-center justify-center">
                    <Phone size={16} className="text-green-600" />
                  </div>
                  <span className="font-medium">1-800-LUXEMART</span>
                </div>
                <div className="flex items-center gap-3 text-sm text-slate-600 hover:text-green-600 transition-colors duration-200 cursor-pointer">
                  <div className="w-8 h-8 bg-green-50 rounded-lg flex items-center justify-center">
                    <Mail size={16} className="text-green-600" />
                  </div>
                  <span className="font-medium">support@luxemart.com</span>
                </div>
                <div className="flex items-center gap-3 text-sm text-slate-600">
                  <div className="w-8 h-8 bg-green-50 rounded-lg flex items-center justify-center">
                    <Clock size={16} className="text-green-600" />
                  </div>
                  <span className="font-medium">Mon-Sun: 8AM-10PM EST</span>
                </div>
              </div>


            </div>

            {/* Quick Links Sections */}
            {Object.entries(quickLinks).map(([title, links]) => (
              <QuickLinkSection key={title} title={title} links={links} />
            ))}


          </div>
        </div>
      </div>

      {/* Bottom Footer */}
      <div className="bg-gradient-to-r from-slate-800 via-slate-900 to-slate-800 text-white">
        <div className="max-w-screen-2xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="flex flex-col lg:flex-row justify-between items-center gap-6">
            
            {/* Copyright */}
            <div className="text-center lg:text-left order-2 lg:order-1">
              <p className="text-slate-300 text-sm">
                © {new Date().getFullYear()} LuxeMart. All rights reserved. Made with ❤️ for our customers.
              </p>
            </div>

            {/* Legal Links */}
            <div className="flex flex-wrap justify-center gap-6 text-sm order-1 lg:order-2">
              {legalLinks.map((item, index) => (
                <a 
                  key={item} 
                  href="#" 
                  className="text-slate-300 hover:text-white transition-colors duration-200 hover:underline underline-offset-4"
                >
                  {item}
                </a>
              ))}
            </div>

            {/* Social & Payment */}
            <div className="flex items-center gap-6 order-3">
              {/* Social Links */}
              <div className="flex gap-2">
                {socialLinks.map(({ Icon, label }) => (
                  <SocialIcon key={label} Icon={Icon} label={label} />
                ))}
              </div>
              
            </div>
          </div>
        </div>
      </div>
      {/* Scroll to Top Button */}
      {showScrollTop && (
        <button 
          onClick={scrollToTop}
          className="fixed right-6 bottom-6 w-14 h-14 bg-gradient-to-br from-green-600 to-green-600 text-white rounded-full shadow-2xl hover:shadow-green-500/25 hover:scale-110 transition-all duration-300 z-50 flex items-center justify-center backdrop-blur-sm"
          aria-label="Scroll to top"
        >
          <ArrowUp size={22} />
        </button>
      )}
        </footer>
    </>
    )
}