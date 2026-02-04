import React from "react";
import { useNavigate, useLocation } from "react-router-dom";
import styles from "./Bottombar.module.css";
import { FiHome, FiUser } from "react-icons/fi";
import { FaShoppingCart, FaBoxOpen, FaInfoCircle } from "react-icons/fa";

const Bottombar = () => {
  const navigate = useNavigate();
  const location = useLocation();

  const navItems = [
    { id: "home", label: "Home", icon: <FiHome />, path: "/" },
    { id: "about", label: "About", icon: <FaInfoCircle />, path: "/about" },
    { id: "orders", label: "Orders", icon: <FaBoxOpen />, path: "/orders" },
    { id: "cart", label: "Cart", icon: <FaShoppingCart />, path: "/cart" },
    { id: "account", label: "Account", icon: <FiUser />, path: "/account" },
  ];

  return (
    <nav className={styles.bottomBar}>
      {navItems.map((item) => {
        const isActive = location.pathname === item.path;

        return (
          <div
            key={item.id}
            className={`${styles.navItem} ${isActive ? styles.active : ""}`}
            onClick={() => navigate(item.path)}
            role="button"
            aria-current={isActive ? "page" : undefined}
            tabIndex={0}
            onKeyDown={(e) => { if (e.key === 'Enter') navigate(item.path); }}
          >
            <div className={styles.icon}>{item.icon}</div>
            <span className={styles.label}>{item.label}</span>
          </div>
        );
      })}
    </nav>
  );
};

export default Bottombar;







// import React from "react";
// import { useNavigate, useLocation } from "react-router-dom";
// import styles from "./Bottombar.module.css";
// import { FiHome, FiUser } from "react-icons/fi";
// import { FaShoppingCart, FaBoxOpen, FaInfoCircle } from "react-icons/fa";

// const Bottombar = () => {
//   const navigate = useNavigate();
//   const location = useLocation();

//   const navItems = [
//     { id: "home", label: "Home", icon: <FiHome />, path: "/" },
//     { id: "about", label: "About", icon: <FaInfoCircle />, path: "/about" },
//     { id: "orders", label: "Orders", icon: <FaBoxOpen />, path: "/orders" },
//     { id: "cart", label: "Cart", icon: <FaShoppingCart />, path: "/cart" },
//     { id: "account", label: "Account", icon: <FiUser />, path: "/account" },
//   ];

//   return (
//     <nav className={styles.bottomBar}>
//       {navItems.map((item) => {
//         const isActive = location.pathname === item.path;

//         return (
//           <div
//             key={item.id}
//             className={`${styles.navItem} ${isActive ? styles.active : ""}`}
//             onClick={() => navigate(item.path)}
//           >
//             <div className={styles.icon}>{item.icon}</div>
//             <span className={styles.label}>{item.label}</span>
//           </div>
//         );
//       })}
//     </nav>
//   );
// };

// export default Bottombar;
