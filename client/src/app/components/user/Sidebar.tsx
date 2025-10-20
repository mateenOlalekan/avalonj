'use client';

import { useState, useEffect } from "react";
import { FiLogOut, FiUser, FiHeart, FiSettings, FiHelpCircle, FiCreditCard, FiMapPin, FiShield } from "react-icons/fi";
import { TbShoppingCartDiscount } from "react-icons/tb";
import { motion } from "framer-motion";
import AOS from "aos";
import "aos/dist/aos.css";
import { Tooltip } from "react-tooltip";
import "react-tooltip/dist/react-tooltip.css";
import Link from "next/link";
import { PanelRightClose, PanelRightOpen } from "lucide-react";

// User-specific navigation items
const userNavigationItems = [
  {
    name: "Dashboard",
    href: "/user/dashboard",
    icon: <FiUser className="text-lg" />,
    active: true
  },
  {
    name: "Orders",
    href: "/user/orders",
    icon: <TbShoppingCartDiscount className="text-lg" />,
    count: 3
  },
  {
    name: "Wishlist",
    href: "/user/wishlist",
    icon: <FiHeart className="text-lg" />,
    count: 7
  },
  {
    name: "Addresses",
    href: "/user/addresses",
    icon: <FiMapPin className="text-lg" />
  },
  {
    name: "Payment Methods",
    href: "/user/payments",
    icon: <FiCreditCard className="text-lg" />
  }
];

// User account items
const userAccountItems = [
  {
    name: "Account Settings",
    href: "/user/settings",
    icon: <FiSettings className="text-lg" />
  },
  {
    name: "Privacy & Security",
    href: "/user/security",
    icon: <FiShield className="text-lg" />
  },
  {
    name: "Help Center",
    href: "/user/help",
    icon: <FiHelpCircle className="text-lg" />
  }
];

export default function UserSidebar() {
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);
  const [activeItem, setActiveItem] = useState("Dashboard");

  // Initialize AOS
  useEffect(() => {
    AOS.init({ duration: 800, once: true });
  }, []);

  const toggleSidebar = () => setIsSidebarOpen((prev) => !prev);

  const handleItemClick = (itemName) => {
    setActiveItem(itemName);
  };

  return (
    <motion.aside
      initial={{ x: -300 }}
      animate={{ x: 0 }}
      transition={{ type: "spring", damping: 30, stiffness: 300 }}
      className={`fixed lg:relative inset-y-0 left-0 z-30
                 bg-gradient-to-b from-blue-900 to-blue-800 
                 shadow-xl flex flex-col text-white 
                 transition-all duration-300 
                 ${isSidebarOpen ? "w-60" : "w-16"}`}
    >
      {/* Header / Logo */}
      <div className="flex items-center justify-between px-4 py-4 border-b border-blue-700 relative">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-white rounded-lg flex items-center justify-center shadow">
            <TbShoppingCartDiscount className="text-2xl text-blue-700" />
          </div>
          {isSidebarOpen && (
            <h1 className="text-lg font-bold tracking-wide">My Account</h1>
          )}
        </div>

        {/* Toggle Button */}
        <button
          onClick={toggleSidebar}
          className="absolute -right-4 p-2 rounded-lg bg-white shadow-2xl transition hover:bg-gray-100"
        >
          {isSidebarOpen ? (
            <PanelRightClose className="text-blue-700 w-5 h-5" />
          ) : (
            <PanelRightOpen className="text-blue-700 w-5 h-5" />
          )}
        </button>
      </div>

      {/* User Profile Summary */}
      {isSidebarOpen && (
        <div className="px-4 py-4 border-b border-blue-700">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 bg-blue-600 rounded-full flex items-center justify-center">
              <span className="text-white font-semibold">JS</span>
            </div>
            <div>
              <h3 className="font-medium">John Smith</h3>
              <p className="text-xs text-blue-200">Premium Member</p>
            </div>
          </div>
        </div>
      )}

      {/* Navigation */}
      <nav className="flex-1 overflow-y-auto py-6 space-y-6">
        {/* Main Navigation */}
        <div className="space-y-2 px-2">
          {isSidebarOpen && (
            <p className="px-2 text-xs font-semibold uppercase tracking-wide text-blue-300">
              Navigation
            </p>
          )}
          {userNavigationItems.map((item, index) => (
            <Link key={index} href={item.href}>
              <motion.div
                data-tooltip-id={`tooltip-${index}`}
                data-tooltip-content={item.name}
                whileHover={{ x: isSidebarOpen ? 5 : 0 }}
                onClick={() => handleItemClick(item.name)}
                className={`flex items-center gap-2 px-3 py-2 text-sm rounded-lg transition-colors ${
                  activeItem === item.name
                    ? "bg-blue-700 shadow-md"
                    : "hover:bg-blue-700"
                }`}
              >
                <span className="text-lg">{item.icon}</span>
                {isSidebarOpen && <span className="flex-1">{item.name}</span>}
                {item.count && isSidebarOpen && (
                  <span className="px-2 py-0.5 text-xs font-medium bg-blue-500 rounded-full">
                    {item.count}
                  </span>
                )}
                {!isSidebarOpen && (
                  <Tooltip id={`tooltip-${index}`} place="right" />
                )}
              </motion.div>
            </Link>
          ))}
        </div>

        {/* Account Settings */}
        <div className="space-y-1.5 px-2">
          {isSidebarOpen && (
            <p className="px-2 text-xs font-semibold uppercase tracking-wide text-blue-300">
              Account
            </p>
          )}
          {userAccountItems.map((item, index) => (
            <Link key={index} href={item.href}>
              <motion.div
                data-tooltip-id={`acct-tooltip-${index}`}
                data-tooltip-content={item.name}
                whileHover={{ x: isSidebarOpen ? 5 : 0 }}
                onClick={() => handleItemClick(item.name)}
                className={`flex items-center gap-2 px-3 py-2 text-sm rounded-lg transition-colors ${
                  activeItem === item.name
                    ? "bg-blue-700 shadow-md"
                    : "hover:bg-blue-700"
                }`}
              >
                <span className="text-lg">{item.icon}</span>
                {isSidebarOpen && <span className="flex-1">{item.name}</span>}
                {!isSidebarOpen && (
                  <Tooltip id={`acct-tooltip-${index}`} place="right" />
                )}
              </motion.div>
            </Link>
          ))}
        </div>
      </nav>

      {/* Quick Stats (only visible when sidebar is open) */}
      {isSidebarOpen && (
        <div className="px-4 py-3 border-t border-blue-700 bg-blue-800">
          <div className="grid grid-cols-2 gap-2 text-xs">
            <div className="text-center p-2 bg-blue-700 rounded">
              <p className="font-semibold">3</p>
              <p className="text-blue-200">Orders</p>
            </div>
            <div className="text-center p-2 bg-blue-700 rounded">
              <p className="font-semibold">7</p>
              <p className="text-blue-200">Wishlist</p>
            </div>
          </div>
        </div>
      )}

      {/* Logout */}
      <div className="px-4 py-4 border-t border-blue-700">
        <Link href="/logout">
          <motion.div
            data-tooltip-id="logout-tooltip"
            data-tooltip-content="Logout"
            whileHover={{ x: isSidebarOpen ? 5 : 0 }}
            className="flex items-center gap-2 px-3 py-2 text-sm rounded-lg transition-colors hover:bg-blue-700"
          >
            <FiLogOut className="text-lg" />
            {isSidebarOpen && <span>Logout</span>}
            {!isSidebarOpen && <Tooltip id="logout-tooltip" place="right" />}
          </motion.div>
        </Link>
      </div>
    </motion.aside>
  );
}