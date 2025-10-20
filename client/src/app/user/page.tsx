'use client';

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useRouter, usePathname } from 'next/navigation';
import {  FiHome, FiShoppingCart, FiUser, FiSettings, FiBell, FiHeart,  FiBox, FiDollarSign, FiTrendingUp, FiMenu, FiX,  FiLogOut, FiHelpCircle, FiMessageSquare, FiSearch, } from 'react-icons/fi';
import {  LuDollarSign, LuShoppingCart, LuUser} from 'react-icons/lu';
import { FcPieChart } from 'react-icons/fc';

export default function EcommerceDashboard({ children }: { children: React.ReactNode }) {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [isMobile, setIsMobile] = useState(false);
  const router = useRouter();
  const pathname = usePathname();

  useEffect(() => {
    const checkIsMobile = () => {
      setIsMobile(window.innerWidth < 1024);
      if (window.innerWidth >= 1024) {
        setIsSidebarOpen(true);
      } else {
        setIsSidebarOpen(false);
      }
    };

    checkIsMobile();
    window.addEventListener('resize', checkIsMobile);
    return () => window.removeEventListener('resize', checkIsMobile);
  }, []);

  const toggleSidebar = () => {
    setIsSidebarOpen(!isSidebarOpen);
  };

  const navigationItems = [
    { name: 'Dashboard', icon: <FiHome className="text-xl" />, path: '/dashboard' },
    { name: 'Products', icon: <FiBox className="text-xl" />, path: '/dashboard/products' },
    { name: 'Orders', icon: <FiShoppingCart className="text-xl" />, path: '/dashboard/orders', count: 5 },
    { name: 'Wishlist', icon: <FiHeart className="text-xl" />, path: '/dashboard/wishlist', count: 12 },
    { name: 'Customers', icon: <FiUser className="text-xl" />, path: '/dashboard/customers' },
    { name: 'Analytics', icon: <FiTrendingUp className="text-xl" />, path: '/dashboard/analytics' },
    { name: 'Revenue', icon: <FiDollarSign className="text-xl" />, path: '/dashboard/revenue' },
  ];

  const accountItems = [
    { name: 'Notifications', icon: <FiBell className="text-xl" />, path: '/dashboard/notifications', count: 3 },
    { name: 'Messages', icon: <FiMessageSquare className="text-xl" />, path: '/dashboard/messages', count: 7 },
    { name: 'Settings', icon: <FiSettings className="text-xl" />, path: '/dashboard/settings' },
    { name: 'Help & Support', icon: <FiHelpCircle className="text-xl" />, path: '/dashboard/support' },
  ];

  const statsData = [
    { 
      title: 'Total Revenue', 
      value: '$24,563.00', 
      change: '+12.5%', 
      icon: <LuDollarSign className="text-2xl" />,
      color: 'bg-blue-500',
      chartColor: 'bg-blue-100',
      textColor: 'text-blue-600'
    },
    { 
      title: 'Total Orders', 
      value: '1,846', 
      change: '+8.2%', 
      icon: <LuShoppingCart className="text-2xl" />,
      color: 'bg-green-500',
      chartColor: 'bg-green-100',
      textColor: 'text-green-600'
    },
    { 
      title: 'New Customers', 
      value: '342', 
      change: '+5.7%', 
      icon: <LuUser className="text-2xl" />,
      color: 'bg-purple-500',
      chartColor: 'bg-purple-100',
      textColor: 'text-purple-600'
    },
    { 
      title: 'Conversion Rate', 
      value: '24.8%', 
      change: '-1.5%', 
      icon: <FcPieChart className="text-2xl" />,
      color: 'bg-red-500',
      chartColor: 'bg-red-100',
      textColor: 'text-red-600'
    },
  ];

  const navigateTo = (path: string) => {
    router.push(path);
    if (isMobile) {
      setIsSidebarOpen(false);
    }
  };

  return (
    <div className="flex h-screen bg-gray-50">





      {/* Bottom Navigation for Mobile */}
      {isMobile && (
        <motion.nav 
          initial={{ y: 100 }}
          animate={{ y: 0 }}
          className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 z-20 lg:hidden"
        >
          <div className="flex justify-around p-2">
            {navigationItems.slice(0, 4).map((item, index) => (
              <button
                key={index}
                onClick={() => navigateTo(item.path)}
                className={`flex flex-col items-center p-2 rounded-lg ${pathname === item.path ? 'text-blue-600 bg-blue-50' : 'text-gray-600'}`}
              >
                {item.icon}
                <span className="text-xs mt-1">{item.name}</span>
              </button>
            ))}
            <button
              onClick={toggleSidebar}
              className="flex flex-col items-center p-2 rounded-lg text-gray-600"
            >
              <FiMenu className="text-xl" />
              <span className="text-xs mt-1">More</span>
            </button>
          </div>
        </motion.nav>
      )}
    </div>
  );
}