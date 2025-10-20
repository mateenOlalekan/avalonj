import { FiHome,     FiBox,     FiShoppingCart,     FiUser,     FiTrendingUp,     FiDollarSign,FiBell,FiMessageSquare,FiSettings,FiHelpCircle  } from "react-icons/fi";
import {Store} from "lucide-react"

  import {JSX} from "react";
  
  interface NavItem {
    name: string;
    icon: JSX.Element;
    active: boolean;
    href:string;
    count?: number; // made optional
  }

  interface NavAccountItem {
    name: string;
    icon: JSX.Element;
    href:string;
    count?: number; // made optional
  }
  
  export const navigationItems: NavItem[] = [
    { name: "Dashboard",href: "/admin", icon: <FiHome className="text-xl" />, active: true },
    { name: "Products",href: "/admin/products", icon: <FiBox className="text-xl" />, active: false },
    { name: "Orders",href: "/admin/orders", icon: <FiShoppingCart className="text-xl" />, active: false, count: 5 },
    { name: "Customers",href: "/admin/customer", icon: <FiUser className="text-xl" />, active: false },
    { name: "Retailers",href: "/admin/retailer", icon: <Store className="text-xl" />, active: false },
    { name: "Analytics",href: "/admin/analytics", icon: <FiTrendingUp className="text-xl" />, active: false },
    { name: "Revenue",href: "/admin/revenue", icon: <FiDollarSign className="text-xl" />, active: false },
  ];
  
   export const accountItems : NavAccountItem[] = [
     { name: 'Notifications',href: "/admin/notifications", icon: <FiBell className="text-xl" />, count: 3 },
     { name: 'Messages',href: "/admin/message", icon: <FiMessageSquare className="text-xl" />, count: 7 },
     { name: 'Settings',href: "/admin/settings", icon: <FiSettings className="text-xl" /> },
     { name: 'Help & Support',href: "/admin/help", icon: <FiHelpCircle className="text-xl" /> },
   ];