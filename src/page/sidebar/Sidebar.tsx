import { 
  FiHome, 
  FiBarChart2, 
  FiFileText, 
  FiShoppingCart, 
  FiDollarSign, 
  FiUsers, 
  FiPlus, 
  FiEdit2, 
  FiArchive, 
  FiChevronLeft, 
  FiChevronRight 
} from 'react-icons/fi';
import { motion, AnimatePresence } from 'framer-motion';
import { useNavigate, useLocation } from 'react-router-dom';
import { useEffect, useState } from 'react';

const Sidebar = () => {
  const [isCollapsed, setIsCollapsed] = useState(false);
  const [activeItem, setActiveItem] = useState('dashboard');
  const [isMobile, setIsMobile] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();

  useEffect(() => {
    const handleResize = () => {
      setIsMobile(window.innerWidth < 768);
      if (window.innerWidth >= 768) {
        setIsCollapsed(false);
      }
    };

    window.addEventListener('resize', handleResize);
    handleResize();

    return () => window.removeEventListener('resize', handleResize);
  }, []);

  // Update active item based on current route
  useEffect(() => {
    const currentPath = location.pathname;
    const currentItem = menuItems.find(item => item.path === currentPath);
    if (currentItem) {
      setActiveItem(currentItem.id);
    }
  }, [location.pathname]);

  const menuItems = [
    { 
      id: 'dashboard', 
      icon: FiHome, 
      label: 'Dashboard', 
      path: '/dashboard',
      color: 'from-blue-500 to-cyan-500' 
    },
    { 
      id: 'analytics', 
      icon: FiBarChart2, 
      label: 'Analytics', 
      path: '/dashboard/analytics',
      color: 'from-purple-500 to-pink-500' 
    },
    { 
      id: 'sales-report', 
      icon: FiFileText, 
      label: 'Sales Report', 
      path: '/dashboard/reports/sales',
      color: 'from-green-500 to-emerald-500' 
    },
    { 
      id: 'purchase-report', 
      icon: FiShoppingCart, 
      label: 'Purchase Report', 
      path: '/dashboard/reports/purchase',
      color: 'from-yellow-500 to-amber-500' 
    },
    { 
      id: 'due-report', 
      icon: FiDollarSign, 
      label: 'Due Report', 
      path: '/dashboard/reports/due',
      color: 'from-red-500 to-orange-500' 
    },
    { 
      id: 'customer-analysis', 
      icon: FiUsers, 
      label: 'Customer Analysis', 
      path: '/analytics/customers',
      color: 'from-indigo-500 to-violet-500' 
    },
    { 
      id: 'create-product', 
      icon: FiPlus, 
      label: 'Create Product', 
      path: '/products/create',
      color: 'from-teal-500 to-cyan-400' 
    },
    { 
      id: 'manage-sales', 
      icon: FiEdit2, 
      label: 'Manage Sales', 
      path: '/sales',
      color: 'from-lime-500 to-green-400' 
    },
    { 
      id: 'manage-purchase', 
      icon: FiArchive, 
      label: 'Manage Purchase', 
      path: '/purchases',
      color: 'from-fuchsia-500 to-pink-400' 
    },
  ];

  const toggleSidebar = () => {
    if (!isMobile) {
      setIsCollapsed(!isCollapsed);
    }
  };

  const handleItemClick = (id: string, path: string) => {
    setActiveItem(id);
    navigate(path);
    if (isMobile) {
      setIsCollapsed(true);
    }
  };

  return (
    <motion.div 
      initial={{ x: -300 }}
      animate={{ x: isCollapsed ? -60 : 0 }}
      transition={{ duration: 0.3, ease: 'easeInOut' }}
      className={`fixed md:relative h-screen bg-indigo-950 text-white shadow-2xl z-50 ${
        isCollapsed ? 'w-16' : 'w-64'
      }`}
    >
      {/* Logo/Header Section */}
      <div className="p-4 flex items-center justify-between border-b border-blue-800">
        <AnimatePresence mode="wait">
          {!isCollapsed && (
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 20 }}
              className="flex items-center space-x-2 cursor-pointer"
              onClick={() => navigate('/dashboard')}
            >
              <div className="bg-gradient-to-r from-blue-400 to-cyan-300 p-2 rounded-lg">
                <FiBarChart2 className="w-6 h-6 text-white" />
              </div>
              <div>
                <h1 className="text-xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-blue-300 to-cyan-200">
                  Admin Panel
                </h1>
                <p className="text-xs text-blue-300">v2.0</p>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
        
        <button
          onClick={toggleSidebar}
          className="p-2 rounded-lg bg-blue-800 hover:bg-blue-700 transition-colors duration-300"
        >
          {isCollapsed ? (
            <FiChevronRight className="w-5 h-5" />
          ) : (
            <FiChevronLeft className="w-5 h-5" />
          )}
        </button>
      </div>

      {/* Menu Items */}
      <nav className="mt-4 px-2 space-y-1 overflow-y-auto h-[calc(100vh-100px)]">
        {menuItems.map((item) => (
          <motion.button
            key={item.id}
            onClick={() => handleItemClick(item.id, item.path)}
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            className={`w-full flex items-center px-3 py-3 rounded-lg transition-all duration-300 ${
              activeItem === item.id
                ? `bg-gradient-to-r ${item.color} shadow-lg shadow-${item.color.split(' ')[0]}-500/50`
                : 'bg-blue-800/50 hover:bg-blue-800'
            }`}
          >
            <item.icon 
              className={`w-6 h-6 ${activeItem === item.id ? 'text-white' : 'text-blue-200'}`} 
            />
            
            <AnimatePresence mode="wait">
              {!isCollapsed && (
                <motion.span
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: 10 }}
                  transition={{ duration: 0.2 }}
                  className={`ml-3 font-medium ${
                    activeItem === item.id ? 'text-white' : 'text-blue-200'
                  }`}
                >
                  {item.label}
                </motion.span>
              )}
            </AnimatePresence>
          </motion.button>
        ))}
      </nav>

      {/* Footer/Copyright */}
      <AnimatePresence mode="wait">
        {!isCollapsed && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="absolute bottom-0 w-full p-4 border-t border-blue-800"
          >
            <div className="text-center text-xs text-blue-300">
              <p>© 2026 Admin Panel</p>
              <p className="text-blue-400 font-semibold">Tech Solutions Ltd.</p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
};

export default Sidebar;