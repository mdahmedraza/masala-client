import React, { useState, useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Link, useNavigate } from "react-router-dom";

import { getUserData, logout } from "../redux/authSlice";
import styles from "./AccountPage.module.css";
import Topbar from "../components/Topbar";
import {
  FaQuestionCircle,
  FaWallet,
  FaUniversity,
  FaGavel,
  FaSignOutAlt,
  FaUserTie,
  FaTrash,
  FaBoxOpen,
  FaMapMarkerAlt,
  FaShoppingCart,
  FaHeart,
} from "react-icons/fa";

const AccountPage = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  // ======= REDUX STATES =======
  const { isLoggedIn, role, data: userData, token } = useSelector(
    (state) => state.auth || {}
  );

  const categories = useSelector(
    (state) => state?.category?.categories || []
  );

  // ======= FETCH DATA ON LOAD =======
  useEffect(() => {
    if (isLoggedIn && token) {
      dispatch(getUserData());
    }
  }, [isLoggedIn, token, dispatch]);

  // ======= LOGOUT HANDLER =======
  const handleLogout = async () => {
    try {
      await dispatch(logout());
      localStorage.removeItem("token");
      navigate("/login");
    } catch (err) {
      console.error("Logout failed:", err);
      alert("Something went wrong while logging out!");
    }
  };

  const menuItems = [
    // {
    //   id: "orders",
    //   icon: FaBoxOpen,
    //   label: "My Orders",
    //   path: "/account/orders",
    // },
    // {
    //   id: "wishlist",
    //   icon: FaHeart,
    //   label: "Wishlist",
    //   path: "/account/wishlist",
    // },
    // {
    //   id: "address",
    //   icon: FaMapMarkerAlt,
    //   label: "Addresses",
    //   path: "/account/address",
    // },
    // {
    //   id: "profile",
    //   icon: FaUserTie,
    //   label: "Profile",
    //   path: "/account/profile",
    // },
    {
      id: "wallet",
      icon: FaWallet,
      label: "Wallet",
      path: "/account/wallet",
    },
  ];

  return (
    <div className={styles.container}>
      {/* Header */}
      <Topbar title="Account" />

      {/* User Info */}
      <div className={styles.userInfo}>
        <div className={styles.userAvatar}>
          <span>{userData?.name?.charAt(0)?.toUpperCase() || "U"}</span>
        </div>
        <div>
          <h3 className={styles.userName}>
            Hello, {isLoggedIn ? userData?.name : "User"}
          </h3>
          <p className={styles.userPhone}>
            {isLoggedIn ? userData?.phone || "No phone" : ""}
          </p>
          {role === "admin" && (
            <span className={styles.adminBadge}>Admin</span>
          )}
        </div>
      </div>

      {/* Menu Options */}
      <div className={styles.menu}>
        {menuItems.map((item) => {
          const Icon = item.icon;
          return (
            <Link
              key={item.id}
              to={item.path}
              className={`${styles.menuItem} ${styles[item.id]}`}
            >
              <Icon className={styles.icon} />
              <span>{item.label}</span>
              <div className={styles.arrow} />
            </Link>
          );
        })}

        {/* Logout */}
        <div className={`${styles.menuItem} ${styles.logout}`} onClick={handleLogout}>
          <FaSignOutAlt className={styles.icon} />
          <span>Logout</span>
        </div>
      </div>
    </div>
  );
};

export default AccountPage;









// import React, { useState, useEffect } from "react";
// import { useDispatch, useSelector } from "react-redux";
// import { Link, useNavigate } from "react-router-dom";

// import { getUserData, logout } from "../redux/authSlice";
// import styles from "./AccountPage.module.css";
// import Topbar from "../components/Topbar";
// import {
//   FaQuestionCircle,
//   FaWallet,
//   FaUniversity,
//   FaGavel,
//   FaSignOutAlt,
//   FaUserTie,
//   FaTrash,
// } from "react-icons/fa";


// const AccountPage = () => {
//   const dispatch = useDispatch();
//   const navigate = useNavigate();

//   // ======= REDUX STATES =======
//   const { isLoggedIn, role, data: userData, token } = useSelector(
//     (state) => state.auth || {}
//   );

//   const categories = useSelector(
//     (state) => state?.category?.categories || []
//   );

//   // ======= FETCH DATA ON LOAD =======
//   useEffect(() => {
//     // Safety condition – fetch only if logged in AND token exists
//     if (isLoggedIn && token) {
//       dispatch(getUserData());
//     }

//   }, [isLoggedIn, token, dispatch]);

//   // ======= LOGOUT HANDLER =======
//   const handleLogout = async () => {
//     try {
//       await dispatch(logout()); // redux removes token + resets auth

//       // Double safety: remove token manually as well
//       localStorage.removeItem("token");

//       navigate("/login");
//     } catch (err) {
//       console.error("Logout failed:", err);
//       alert("Something went wrong while logging out!");
//     }
//   };
//   return (
//     <div className={styles.container}>

//       {/* Header */}
//       <Topbar title="Account" />

//       {/* User Info */}
//       <div className={styles.userInfo}>
//         <img
//           src="https://cdn-icons-png.flaticon.com/512/709/709579.png"
//           alt="user"
//           className={styles.userImage}
//         />
//         <div>
//           <h3>Hello, {isLoggedIn ? userData?.name : "User"}</h3>
//           <p>{isLoggedIn ? userData?.phone : ""}</p>
//         </div>
//       </div>

//       {/* Menu Options */}
//       <div className={styles.menu}>

//         <div className={`${styles.menuItem} ${styles.logout}`} onClick={handleLogout}>
//           <FaSignOutAlt className={styles.icon} />
//           <span>Logout</span>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default AccountPage;
