// import React, { useState } from "react";
// import { motion } from "framer-motion";
// import {
//   FiHome,
//   FiFileText,
//   FiMessageCircle,
//   FiBarChart2,
//   FiUsers,
//   FiSettings,
//   FiChevronLeft,
//   FiChevronRight,
//   FiImage,
// } from "react-icons/fi";

// const Sidebar = () => {
//   const [isOpen, setIsOpen] = useState(true);

//   const sidebarVariants = {
//     open: { width: "220px" },
//     closed: { width: "60px" },
//   };

//   const menuItems = [
//     { name: "Overview", icon: <FiHome />, path: "#" },
//     { name: "Posts", icon: <FiFileText />, path: "#" },
//     { name: "Messages", icon: <FiMessageCircle />, path: "#" },
//     { name: "Analytics", icon: <FiBarChart2 />, path: "#" },
//     { name: "Followers", icon: <FiUsers />, path: "#" },
//     { name: "Media Library", icon: <FiImage />, path: "#" },
//     { name: "Settings", icon: <FiSettings />, path: "#" },
//   ];


//   return (
//     <motion.aside
//       animate={isOpen ? "open" : "closed"}
//       variants={sidebarVariants}
//       transition={{ duration: 0.3, type: "spring", stiffness: 100 }}
//       className="h-[calc(100vh-64px)] bg-base-200 shadow-md flex flex-col justify-between transition-all"
//     >
//       {/* Top Section */}
//       <div>
//         {/* Toggle Button */}
//         <div className="flex justify-end p-3">
//           <button
//             onClick={() => setIsOpen(!isOpen)}
//             className="btn btn-ghost btn-sm border-none cursor-pointer transition-colors duration-200 ease-linear hover:text-accent hover:bg-transparent hover:shadow-none hover:border-none"
//           >
//             {isOpen ? <FiChevronLeft size={20} /> : <FiChevronRight size={20} />}
//           </button>
//         </div>

//         {/* Menu Items */}
//         <nav className="mt-4 space-y-2">
//           {menuItems.map((item, index) => (
//             <a
//               key={index}
//               href={item.path}
//               className="flex items-center gap-3 p-3 cursor-pointer transition-colors duration-200 ease-linear hover:text-accent"
//             >
//               <span className="text-xl">{item.icon}</span>
//               {isOpen && (
//                 <motion.span
//                   initial={{ opacity: 0 }}
//                   animate={{ opacity: 1 }}
//                   transition={{ delay: 0.1 }}
//                   className="text-sm font-medium"
//                 >
//                   {item.name}
//                 </motion.span>
//               )}
//             </a>
//           ))}
//         </nav>
//       </div>

//       {/* Bottom Section */}
//       <div className="p-4 text-center text-xs opacity-60">
//         {isOpen ? "© 2025 Dashboard" : "©"}
//       </div>
//     </motion.aside>
//   );
// };

// export default Sidebar;


import React, { useState } from "react";
import { motion } from "framer-motion";
import {
  FiHome,
  FiFileText,
  FiMessageCircle,
  FiBarChart2,
  FiUsers,
  FiSettings,
  FiChevronLeft,
  FiChevronRight,
  FiImage,
} from "react-icons/fi";

const Sidebar = () => {
  const [isOpen, setIsOpen] = useState(true);

  const sidebarVariants = {
    open: { width: "220px" },
    closed: { width: "60px" },
  };

  const menuItems = [
    { name: "Overview", icon: <FiHome />, path: "#" },
    { name: "Posts", icon: <FiFileText />, path: "#" },
    { name: "Messages", icon: <FiMessageCircle />, path: "#" },
    { name: "Analytics", icon: <FiBarChart2 />, path: "#" },
    { name: "Followers", icon: <FiUsers />, path: "#" },
    { name: "Media Library", icon: <FiImage />, path: "#" },
    { name: "Settings", icon: <FiSettings />, path: "#" },
  ];

  return (
    <motion.aside
      animate={isOpen ? "open" : "closed"}
      variants={sidebarVariants}
      transition={{ duration: 0.3, type: "spring", stiffness: 100 }}
      className="bg-base-200 shadow-md flex flex-col justify-between backdrop-blur-md bg-opacity-40 transition-all"
    >
      <div>
        {/* Toggle */}
        <div className="flex justify-end p-3">
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="btn btn-ghost btn-sm border-none cursor-pointer hover:text-accent hover:bg-transparent"
          >
            {isOpen ? <FiChevronLeft size={20} /> : <FiChevronRight size={20} />}
          </button>
        </div>

        {/* Menu */}
        <nav className="mt-4 space-y-2">
          {menuItems.map((item, index) => (
            <a
              key={index}
              href={item.path}
              className="flex items-center gap-3 p-3 cursor-pointer hover:text-accent transition"
            >
              <span className="text-xl">{item.icon}</span>
              {isOpen && (
                <motion.span
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.1 }}
                  className="text-sm font-medium"
                >
                  {item.name}
                </motion.span>
              )}
            </a>
          ))}
        </nav>
      </div>

      <div className="p-4 text-center text-xs opacity-60">{isOpen ? "© 2025 Dashboard" : "©"}</div>
    </motion.aside>
  );
};

export default Sidebar;
