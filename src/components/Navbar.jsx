import React, { useState, useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Link, useNavigate } from "react-router-dom";

import { getUserData, logout } from "../redux/authSlice";
import { getAllCategories } from "../redux/categorySlice";

import styles from "./Navbar.module.css";

import { FiHeart, FiShoppingCart, FiSearch } from "react-icons/fi";
import { FaUser, FaRegSun } from "react-icons/fa";

const Navbar = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  // ======= REDUX STATES =======
  const { isLoggedIn, role, data: userData, token } = useSelector(
    (state) => state.auth || {}
  );

  const categories = useSelector(
    (state) => state?.category?.categories || []
  );

  // ======= SPICES CATEGORIES (Dummy data fallback) =======
  const spicesCategories = [
    { _id: "1", title: "Whole Spices", images: ["https://tse4.mm.bing.net/th/id/OIP.c4Zye7cnr6bm-Uo0F-bECQHaEh?pid=Api&P=0&h=180"] },
    { _id: "2", title: "Ground Powder", images: ["https://tse4.mm.bing.net/th/id/OIP.c4Zye7cnr6bm-Uo0F-bECQHaEh?pid=Api&P=0&h=180"] },
    { _id: "3", title: "Blends & Masalas", images: ["https://tse4.mm.bing.net/th/id/OIP.c4Zye7cnr6bm-Uo0F-bECQHaEh?pid=Api&P=0&h=180"] },
    { _id: "4", title: "Organic", images: ["https://tse4.mm.bing.net/th/id/OIP.c4Zye7cnr6bm-Uo0F-bECQHaEh?pid=Api&P=0&h=180"] },
    { _id: "5", title: "Premium", images: ["https://tse4.mm.bing.net/th/id/OIP.c4Zye7cnr6bm-Uo0F-bECQHaEh?pid=Api&P=0&h=180"] },
  ];

  // ======= FETCH DATA ON LOAD =======
  useEffect(() => {
    if (isLoggedIn && token) {
      dispatch(getUserData());
    }
    dispatch(getAllCategories());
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

  // ===== MOBILE DEVICE DETECTOR =====
  const [isMobile, setIsMobile] = useState(window.innerWidth < 768);

  useEffect(() => {
    const handleResize = () => setIsMobile(window.innerWidth < 768);
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  // ===== CATEGORY CLICK HANDLER =====
  const handleCategoryClick = (title) => {
    if (!title) return;
    navigate(title === "All" ? "/" : `/?category=${title}`);
  };

  return (
    <header className={styles.header}>
      {/* ===================== SPICES HERO BAR ===================== */}
      <div className={styles.heroBar}>
        <div className={styles.heroContent}>
          <span className={styles.heroText}>🌶️ Fresh Spices Delivered</span>
          <Link to="/recipes" className={styles.recipeLink}>
            Recipe Ideas <FaRegSun className={styles.sunIcon} />
          </Link>
        </div>
      </div>

      {/* ===================== TOP ROW ===================== */}
      <div className={styles.topRow}>
        <Link to="/" className={styles.logo}>
          <span className={styles.logoIcon}>🌿</span>
          <span className={styles.logoText}>SpiceHaven</span>
        </Link>

        {!isMobile && (
          <div className={styles.searchContainer}>
            <FiSearch className={styles.searchIcon} />
            <input
              className={styles.searchBar}
              placeholder="Search cumin, turmeric, garam masala, chili powder..."
            />
          </div>
        )}

        <div className={styles.rightIcons}>
          {/* ===================== PROFILE ONLY (No badges) ===================== */}
          <div className={styles.profileWrapper}>
            <FaUser className={styles.iconDesktop} />
            <div className={styles.profile_modal}>
              <div className={styles.profileHeader}>
                <div className={styles.profileImageWrapper}>
                  <img
                    src="https://images.unsplash.com/photo-1494790108755-2616b612b786?w=150"
                    alt="User"
                    className={styles.profileImage}
                  />
                </div>
                <div className={styles.userInfo}>
                  <p className={styles.userName}>
                    Hello, {isLoggedIn ? userData?.name : "Spice Lover"}
                  </p>
                  <span className={styles.userPhone}>
                    {isLoggedIn ? userData?.phone : "+91 Bulk Orders"}
                  </span>
                </div>
              </div>

              <hr className={styles.divider} />

              <div className={styles.profileOptions}>
                {isLoggedIn ? (
                  <>
                    <Link to="/orders">
                      <div className={styles.option}>
                        <span>📦</span> My Orders
                      </div>
                    </Link>
                    <Link to="/wishlist">
                      <div className={styles.option}>
                        <span>❤️</span> Wishlist
                      </div>
                    </Link>
                    <Link to="/bulk">
                      <div className={styles.option}>
                        <span>⚖️</span> Bulk Orders
                      </div>
                    </Link>
                    <div
                      className={`${styles.option} ${styles.logout}`}
                      onClick={handleLogout}
                    >
                      🚪 Logout
                    </div>
                  </>
                ) : (
                  <>
                    <Link to="/about">
                      <div className={styles.option}>
                        <span>ℹ️</span> About Spices
                      </div>
                    </Link>
                    <Link to="/login">
                      <div className={styles.option}>
                        <span>🔐</span> Login
                      </div>
                    </Link>
                  </>
                )}
              </div>
            </div>
          </div>

          <Link to="/cart" className={styles.cartWrapper}>
            <FiShoppingCart className={styles.iconDesktop} />
            <span className={styles.cartBadge}>2</span>
          </Link>
        </div>
      </div>

      {/* ===================== MOBILE SEARCH ===================== */}
      {isMobile && (
        <div className={styles.searchRow}>
          <div className={styles.searchContainerMobile}>
            <FiSearch className={styles.searchIconMobile} />
            <input
              className={styles.searchBarMobile}
              placeholder="Search your favorite spices..."
            />
          </div>
        </div>
      )}

      {/* ===================== SPICES CATEGORIES ===================== */}
      <div className={styles.categoriesRow}>
        <div className={styles.categoriesContainer}>
          <div
            className={styles.categoryItem}
            onClick={() => handleCategoryClick("All")}
          >
            <div className={styles.categoryAllIcon}>🏠</div>
            <span className={styles.categoryText}>All Spices</span>
          </div>
          
          {(categories.length > 0 ? categories : spicesCategories).map((cat) => (
            <div
              key={cat._id}
              className={styles.categoryItem}
              onClick={() => handleCategoryClick(cat.title)}
            >
              <img
                src={cat?.images?.[0] || "https://images.unsplash.com/photo-1585471989368-f2cd188f6645?w=64"}
                alt={cat?.title || "category"}
                className={styles.categoryImg}
              />
              <span className={styles.categoryText}>{cat?.title}</span>
            </div>
          ))}
        </div>
      </div>
    </header>
  );
};

export default Navbar;





// import React, { useState, useEffect } from "react";
// import { useDispatch, useSelector } from "react-redux";
// import { Link, useNavigate } from "react-router-dom";

// import { getUserData, logout } from "../redux/authSlice";
// import { getAllCategories } from "../redux/categorySlice";

// import styles from "./Navbar.module.css";

// import { FiHeart, FiShoppingCart, FiSearch } from "react-icons/fi";
// import { FaUser, FaRegSun } from "react-icons/fa";

// const Navbar = () => {
//   const dispatch = useDispatch();
//   const navigate = useNavigate();

//   // ======= REDUX STATES =======
//   const { isLoggedIn, role, data: userData, token } = useSelector(
//     (state) => state.auth || {}
//   );

//   const categories = useSelector(
//     (state) => state?.category?.categories || []
//   );

//   // ======= SPICES CATEGORIES (Dummy data fallback) =======
//   const spicesCategories = [
//     { _id: "1", title: "Whole Spices", images: ["https://tse4.mm.bing.net/th/id/OIP.c4Zye7cnr6bm-Uo0F-bECQHaEh?pid=Api&P=0&h=180"] },
//     { _id: "2", title: "Ground Powder", images: ["https://tse4.mm.bing.net/th/id/OIP.c4Zye7cnr6bm-Uo0F-bECQHaEh?pid=Api&P=0&h=180"] },
//     { _id: "3", title: "Blends & Masalas", images: ["https://tse4.mm.bing.net/th/id/OIP.c4Zye7cnr6bm-Uo0F-bECQHaEh?pid=Api&P=0&h=180"] },
//     { _id: "4", title: "Organic", images: ["https://tse4.mm.bing.net/th/id/OIP.c4Zye7cnr6bm-Uo0F-bECQHaEh?pid=Api&P=0&h=180"] },
//     { _id: "5", title: "Premium", images: ["https://tse4.mm.bing.net/th/id/OIP.c4Zye7cnr6bm-Uo0F-bECQHaEh?pid=Api&P=0&h=180"] },
//   ];

//   // ======= FETCH DATA ON LOAD =======
//   useEffect(() => {
//     if (isLoggedIn && token) {
//       dispatch(getUserData());
//     }
//     dispatch(getAllCategories());
//   }, [isLoggedIn, token, dispatch]);

//   // ======= LOGOUT HANDLER =======
//   const handleLogout = async () => {
//     try {
//       await dispatch(logout());
//       localStorage.removeItem("token");
//       navigate("/login");
//     } catch (err) {
//       console.error("Logout failed:", err);
//       alert("Something went wrong while logging out!");
//     }
//   };

//   // ===== MOBILE DEVICE DETECTOR =====
//   const [isMobile, setIsMobile] = useState(window.innerWidth < 768);

//   useEffect(() => {
//     const handleResize = () => setIsMobile(window.innerWidth < 768);
//     window.addEventListener("resize", handleResize);
//     return () => window.removeEventListener("resize", handleResize);
//   }, []);

//   // ===== CATEGORY CLICK HANDLER =====
//   const handleCategoryClick = (title) => {
//     if (!title) return;
//     navigate(title === "All" ? "/" : `/?category=${title}`);
//   };

//   return (
//     <header className={styles.header}>
//       {/* ===================== SPICES HERO BAR ===================== */}
//       <div className={styles.heroBar}>
//         <div className={styles.heroContent}>
//           <span className={styles.heroText}>🌶️ Fresh Spices Delivered</span>
//           <Link to="/recipes" className={styles.recipeLink}>
//             Recipe Ideas <FaRegSun className={styles.sunIcon} />
//           </Link>
//         </div>
//       </div>

//       {/* ===================== TOP ROW ===================== */}
//       <div className={styles.topRow}>
//         <Link to="/" className={styles.logo}>
//           <span className={styles.logoIcon}>🌿</span>
//           <span className={styles.logoText}>SpiceHaven</span>
//         </Link>

//         {!isMobile && (
//           <div className={styles.searchContainer}>
//             <FiSearch className={styles.searchIcon} />
//             <input
//               className={styles.searchBar}
//               placeholder="Search cumin, turmeric, garam masala, chili powder..."
//             />
//           </div>
//         )}

//         <div className={styles.rightIcons}>
//           <Link to="/wishlist" className={styles.iconWrapper}>
//             <FiHeart className={styles.icon} />
//             <span className={styles.iconBadge}>3</span>
//           </Link>

//           {/* ===================== PROFILE DROPDOWN ===================== */}
//           <div className={styles.profileWrapper}>
//             <FaUser className={styles.iconDesktop} />
//             <div className={styles.profile_modal}>
//               <div className={styles.profileHeader}>
//                 <div className={styles.profileImageWrapper}>
//                   <img
//                     src="https://images.unsplash.com/photo-1494790108755-2616b612b786?w=150"
//                     alt="User"
//                     className={styles.profileImage}
//                   />
//                 </div>
//                 <div className={styles.userInfo}>
//                   <p className={styles.userName}>
//                     Hello, {isLoggedIn ? userData?.name : "Spice Lover"}
//                   </p>
//                   <span className={styles.userPhone}>
//                     {isLoggedIn ? userData?.phone : "+91 Bulk Orders"}
//                   </span>
//                 </div>
//               </div>

//               <hr className={styles.divider} />

//               <div className={styles.profileOptions}>
//                 {isLoggedIn ? (
//                   <>
//                     <Link to="/orders">
//                       <div className={styles.option}>
//                         <span>📦</span> My Orders
//                       </div>
//                     </Link>
//                     <Link to="/wishlist">
//                       <div className={styles.option}>
//                         <span>❤️</span> Wishlist
//                       </div>
//                     </Link>
//                     <Link to="/bulk">
//                       <div className={styles.option}>
//                         <span>⚖️</span> Bulk Orders
//                       </div>
//                     </Link>
//                     <div
//                       className={`${styles.option} ${styles.logout}`}
//                       onClick={handleLogout}
//                     >
//                       🚪 Logout
//                     </div>
//                   </>
//                 ) : (
//                   <>
//                     <Link to="/about">
//                       <div className={styles.option}>
//                         <span>ℹ️</span> About Spices
//                       </div>
//                     </Link>
//                     <Link to="/login">
//                       <div className={styles.option}>
//                         <span>🔐</span> Login
//                       </div>
//                     </Link>
//                   </>
//                 )}
//               </div>
//             </div>
//           </div>

//           <Link to="/cart" className={styles.cartWrapper}>
//             <FiShoppingCart className={styles.iconDesktop} />
//             <span className={styles.cartBadge}>2</span>
//           </Link>
//         </div>
//       </div>

//       {/* ===================== MOBILE SEARCH ===================== */}
//       {isMobile && (
//         <div className={styles.searchRow}>
//           <div className={styles.searchContainerMobile}>
//             <FiSearch className={styles.searchIconMobile} />
//             <input
//               className={styles.searchBarMobile}
//               placeholder="Search your favorite spices..."
//             />
//           </div>
//         </div>
//       )}

//       {/* ===================== SPICES CATEGORIES ===================== */}
//       <div className={styles.categoriesRow}>
//         <div className={styles.categoriesContainer}>
//           <div
//             className={styles.categoryItem}
//             onClick={() => handleCategoryClick("All")}
//           >
//             <div className={styles.categoryAllIcon}>🏠</div>
//             <span className={styles.categoryText}>All Spices</span>
//           </div>
          
//           {(categories.length > 0 ? categories : spicesCategories).map((cat) => (
//             <div
//               key={cat._id}
//               className={styles.categoryItem}
//               onClick={() => handleCategoryClick(cat.title)}
//             >
//               <img
//                 src={cat?.images?.[0] || "https://images.unsplash.com/photo-1585471989368-f2cd188f6645?w=64"}
//                 alt={cat?.title || "category"}
//                 className={styles.categoryImg}
//               />
//               <span className={styles.categoryText}>{cat?.title}</span>
//             </div>
//           ))}
//         </div>
//       </div>
//     </header>
//   );
// };

// export default Navbar;


