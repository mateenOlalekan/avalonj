'use client';

import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import AOS from 'aos';
import 'aos/dist/aos.css';
import {  FiChevronDown, FiFilter} from 'react-icons/fi';
import {  LuDollarSign, LuShoppingCart, LuUser} from 'react-icons/lu';
import { FcPieChart } from "react-icons/fc";
import {   TbChartArcs} from 'react-icons/tb';
import { BsBagCheck, BsStarHalf, BsBoxSeam} from 'react-icons/bs';
import Header from "@/app/components/admin/Header";

export default function EcommerceDashboard() {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [isMobile, setIsMobile] = useState(false);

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
    AOS.init({ duration: 800, easing: 'ease-in-out', once: true });
    window.addEventListener('resize', checkIsMobile);
    return () => window.removeEventListener('resize', checkIsMobile);
  }, []);




  const statsData = [
    { 
      title: 'Total Revenue', 
      value: '$24,563.00', 
      change: '+12.5%', 
      icon: <LuDollarSign className="text-2xl" />,
      color: 'bg-green-500',
      chartColor: 'bg-green-100',
      textColor: 'text-green-600'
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
      color: 'bg-green-500',
      chartColor: 'bg-green-100',
      textColor: 'text-green-600'
    },
    { 
      title: 'Conversion Rate', 
      value: '24.8%', 
      change: '-1.5%', 
      icon: <FcPieChart className="text-2xl" />,
      color: 'bg-green-500',
      chartColor: 'bg-green-100',
      textColor: 'text-green-600'
    },
  ];

  const recentOrders = [
    { id: '#1001', customer: 'Sarah Johnson', date: '2 hours ago', amount: '$145.75', status: 'Completed' },
    { id: '#1002', customer: 'Michael Brown', date: '4 hours ago', amount: '$230.50', status: 'Processing' },
    { id: '#1003', customer: 'Emily Wilson', date: '6 hours ago', amount: '$99.99', status: 'Completed' },
    { id: '#1004', customer: 'John Davis', date: '1 day ago', amount: '$455.25', status: 'Shipped' },
  ];

  const topProducts = [
    { name: 'Wireless Headphones', price: 159.99, sold: 245, stock: 32, rating: 4.8 },
    { name: 'Smart Watch Series 5', price: 249.99, sold: 189, stock: 15, rating: 4.6 },
    { name: 'greentooth Speaker', price: 79.99, sold: 167, stock: 41, rating: 4.5 },
    { name: 'Phone Charging Dock', price: 39.99, sold: 142, stock: 56, rating: 4.3 },
    { name: 'Fitness Tracker', price: 89.99, sold: 135, stock: 12, rating: 4.7 },
  ];

  return (
    <div className="flex min-h-screen bg-gray-50">
      {/* Main Content */}
      <div className="flex-1 flex flex-col overflow-hidden">
        {/* Header */}
        <Header/>

        {/* Dashboard Content */}
        <main className="flex-1 overflow-y-auto p-4 md:p-6">
          {/* Stats Overview */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5 mb-8" data-aos="fade-up">
            {statsData.map((stat, index) => (
              <motion.div 
                key={index}
                whileHover={{ y: -5 }}
                className="bg-white p-5 rounded-2xl shadow-sm border border-gray-100 relative overflow-hidden"
              >
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-gray-500">{stat.title}</p>
                    <h3 className="text-xl font-semibold text-gray-800 mt-1">{stat.value}</h3>
                    <span className={`text-xs font-medium ${stat.change.includes('+') ? 'text-green-600' : 'text-green-600'} bg-green-50 px-2 py-1 rounded-full mt-2 inline-block`}>
                      {stat.change}
                    </span>
                  </div>
                  <div className={`p-3 ${stat.color} rounded-xl text-white`}>
                    {stat.icon}
                  </div>
                </div>
                <div className={`h-1 ${stat.chartColor} rounded-full mt-4`}></div>
              </motion.div>
            ))}
          </div>

          {/* Charts and Recent Activity */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
            <motion.div 
              className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100"
              data-aos="fade-right"
            >
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-lg font-semibold text-gray-800">Revenue Overview</h2>
                <button className="text-sm text-green-600 hover:text-green-800 font-medium flex items-center">
                  View Report <FiChevronDown className="ml-1" />
                </button>
              </div>
              <div className="h-72 bg-gradient-to-br from-green-50 to-indigo-50 rounded-2xl flex items-center justify-center">
                <div className="text-center">
                  <TbChartArcs className="text-4xl text-green-400 mx-auto mb-3" />
                  <p className="text-gray-500 font-medium">Revenue chart visualization</p>
                  <p className="text-sm text-gray-400 mt-1">$24,563.00 total revenue</p>
                </div>
              </div>
            </motion.div>

            <motion.div 
              className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100"
              data-aos="fade-left"
            >
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-lg font-semibold text-gray-800">Recent Orders</h2>
                <button className="text-sm text-green-600 hover:text-green-800 font-medium">View All</button>
              </div>
              <div className="space-y-4">
                {recentOrders.map((order, index) => (
                  <motion.div 
                    key={index}
                    whileHover={{ y: -2 }}
                    className="flex items-center justify-between p-4 bg-gray-50 hover:bg-green-50 rounded-xl transition-colors"
                  >
                    <div className="flex items-center">
                      <div className="w-12 h-12 bg-green-100 rounded-xl flex items-center justify-center">
                        <BsBagCheck className="text-green-600" />
                      </div>
                      <div className="ml-4">
                        <p className="text-sm font-medium text-gray-800">{order.id}</p>
                        <p className="text-xs text-gray-500">{order.customer}</p>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="text-sm font-medium text-gray-800">{order.amount}</p>
                      <p className="text-xs text-gray-500">{order.date}</p>
                    </div>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          </div>

          {/* Top Products */}
          <motion.div 
            className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100"
            data-aos="fade-up"
          >
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-lg font-semibold text-gray-800">Top Selling Products</h2>
              <button className="text-sm text-green-600 hover:text-green-800 font-medium flex items-center">
                <FiFilter className="mr-1" /> Filter
              </button>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="text-left text-sm text-gray-500 border-b">
                    <th className="pb-4 font-medium">Product</th>
                    <th className="pb-4 font-medium">Price</th>
                    <th className="pb-4 font-medium">Sold</th>
                    <th className="pb-4 font-medium">Stock</th>
                    <th className="pb-4 font-medium">Rating</th>
                    <th className="pb-4 font-medium">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {topProducts.map((product, index) => (
                    <motion.tr 
                      key={index}
                      whileHover={{ backgroundColor: "#f8fafc" }}
                      className="border-b hover:bg-gray-50"
                    >
                      <td className="py-4">
                        <div className="flex items-center">
                          <div className="w-12 h-12 bg-gray-100 rounded-xl flex items-center justify-center">
                            <BsBoxSeam className="text-gray-600" />
                          </div>
                          <div className="ml-3">
                            <p className="text-sm font-medium text-gray-800">{product.name}</p>
                          </div>
                        </div>
                      </td>
                      <td className="py-4 text-sm font-medium text-gray-800">${product.price.toFixed(2)}</td>
                      <td className="py-4 text-sm text-gray-800">{product.sold}</td>
                      <td className="py-4">
                        <span className={`text-xs font-medium px-2.5 py-1.5 rounded-full ${product.stock > 20 ? 'bg-green-100 text-green-800' : 'bg-green-100 text-green-800'}`}>
                          {product.stock} left
                        </span>
                      </td>
                      <td className="py-4">
                        <div className="flex items-center">
                          <BsStarHalf className="text-yellow-400 mr-1" />
                          <span className="text-sm font-medium text-gray-800">{product.rating}</span>
                        </div>
                      </td>
                      <td className="py-4">
                        <button className="text-sm text-green-600 hover:text-green-800 font-medium">View</button>
                      </td>
                    </motion.tr>
                  ))}
                </tbody>
              </table>
            </div>
          </motion.div>
        </main>
      </div>
    </div>
  );
}