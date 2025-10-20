'use client';
import { Truck, Shield, Headphones, Gift } from 'lucide-react';
import {
  FaFacebook, FaTwitter, FaInstagram, FaLinkedin,
  FaApple, FaGooglePlay,
  FaCcVisa, FaCcMastercard, FaCcPaypal, FaCcAmex
} from "react-icons/fa";

export const benefits = [
  {
    icon: Truck,
    title: 'Free Shipping',
    description: 'On orders over $99 worldwide',
  },
  {
    icon: Shield,
    title: 'Secure Payment',
    description: 'SSL encrypted & protected',
  },
  {
    icon: Headphones,
    title: '24/7 Support',
    description: 'Expert customer service',
  },
  {
    icon: Gift,
    title: 'Easy Returns',
    description: '30-day hassle-free returns',
  },
];

export const quickLinks = {
  'Shop': [
    'All Products',
    'New Arrivals',
    'Best Sellers',
    'Sale Items',
    'Categories',
    'Brands',
  ],
  'Customer Service': [
    'Contact Us',
    'FAQ',
    'Shipping Info',
    'Returns & Exchanges',
    'Size Guide',
    'Track Your Order',
  ],
  'My Account': [
    'Sign In',
    'Create Account',
    'Order History',
    'Wishlist',
    'Account Settings',
    'Addresses',
  ],
  'Company': [
    'About Us',
    'Careers',
    'Press',
    'Investor Relations',
    'Sustainability',
    'Store Locations',
  ],
};

export const socialLinks = [
  { Icon: FaFacebook, label: 'Facebook', url: '#' },
  { Icon: FaTwitter, label: 'Twitter', url: '#' },
  { Icon: FaInstagram, label: 'Instagram', url: '#' },
  { Icon: FaLinkedin, label: 'LinkedIn', url: '#' },
];

export const paymentMethods = [
  { Icon: FaCcVisa, label: 'Visa' },
  { Icon: FaCcMastercard, label: 'Mastercard' },
  { Icon: FaCcPaypal, label: 'PayPal' },
  { Icon: FaCcAmex, label: 'American Express' },
];

export const legalLinks = [
  'Privacy Policy',
  'Terms of Service',
  'Cookie Policy',
  'Accessibility',
];
