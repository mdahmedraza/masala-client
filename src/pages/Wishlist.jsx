import React, { useState, useEffect } from "react";
import { FiHeart, FiShoppingCart, FiTrash2 } from "react-icons/fi";
import styles from "./Wishlist.module.css";
import Topbar from "../components/Topbar";
import { useDispatch, useSelector } from "react-redux";
import { addToCart } from "../redux/cartSlice";
import { getWishlist, removeWishlistItem } from "../redux/wishlistSlice";

// Spices dummy wishlist data
const dummyWishlist = [
  {
    id: "1",
    product: {
      _id: "1",
      title: "Organic Turmeric Powder",
      images: ["https://tse3.mm.bing.net/th/id/OIP.ND_okirE4qP4kGF6SvDX4QHaHa?pid=Api&P=0&h=180"],
      price: 149,
      origin: "Kerala",
      heatLevel: "Mild",
      grindType: "Fine Powder"
    }
  },
  {
    id: "2",
    product: {
      _id: "2",
      title: "Kashmiri Red Chili Powder",
      images: ["https://tse3.mm.bing.net/th/id/OIP.ND_okirE4qP4kGF6SvDX4QHaHa?pid=Api&P=0&h=180"],
      price: 199,
      origin: "Kashmir",
      heatLevel: "Hot 🔥🔥🔥",
      grindType: "Powder"
    }
  },
  {
    id: "3",
    product: {
      _id: "3",
      title: "Whole Black Pepper",
      images: ["https://tse3.mm.bing.net/th/id/OIP.ND_okirE4qP4kGF6SvDX4QHaHa?pid=Api&P=0&h=180"],
      price: 299,
      origin: "Kerala",
      heatLevel: "Mild",
      grindType: "Whole"
    }
  }
];

const Wishlist = () => {
  const dispatch = useDispatch();
  const { wishlist, loading } = useSelector((state) => state.wishlist);

  useEffect(() => {
    dispatch(getWishlist());
  }, [dispatch]);

  // Use dummy data if no real wishlist
  const wishlistData = wishlist.length > 0 ? wishlist : dummyWishlist;

  const handleAddToCart = (productId) => {
    dispatch(addToCart({ productId }));
  };

  const handleRemoveItem = (productId) => {
    dispatch(removeWishlistItem(productId));
  };

  const formatPrice = (price) => {
    if (!price) return "₹0";
    return `₹${typeof price === 'number' ? price : price}`;
  };

  if (loading) {
    return (
      <div className={styles.loading}>
        <div className={styles.spinner}>❤️</div>
        <p>Loading your wishlist...</p>
      </div>
    );
  }

  return (
    <div className={styles.wishlistPage}>
      <Topbar title="Wishlist" />
      
      <div className={styles.heroSection}>
        <h2 className={styles.heading}>❤️ Saved Spices</h2>
        <span className={styles.count}>{wishlistData.length} items</span>
      </div>

      {wishlistData.length === 0 ? (
        <div className={styles.emptyState}>
          <div className={styles.emptyIcon}>🌶️</div>
          <h3>Your wishlist is empty</h3>
          <p>Add your favorite spices to save them for later!</p>
          <button className={styles.browseBtn}>Explore Spices</button>
        </div>
      ) : (
        <div className={styles.grid}>
          {wishlistData.map((item) => (
            <div key={item.id} className={styles.card}>
              <div className={styles.imageWrapper}>
                <img 
                  src={item.product.images?.[0] || "https://images.unsplash.com/photo-1619184519317-f3f3df91897f?w=300"} 
                  alt={item.product.title} 
                />
                <div className={styles.spiceBadges}>
                  <span className={styles.originBadge}>{item.product.origin}</span>
                  {item.product.heatLevel && (
                    <span className={styles.heatBadge}>{item.product.heatLevel}</span>
                  )}
                </div>
                <button
                  className={styles.removeIcon}
                  onClick={() => handleRemoveItem(item.product._id)}
                >
                  <FiTrash2 />
                </button>
              </div>
              
              <div className={styles.info}>
                <h3 className={styles.name}>{item.product.title}</h3>
                <div className={styles.grindTag}>{item.product.grindType}</div>
                <div className={styles.price}>{formatPrice(item.product.price)}</div>
                
                <button
                  className={styles.addToCartBtn}
                  onClick={() => handleAddToCart(item.product._id)}
                >
                  <FiShoppingCart /> Add to Cart
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default Wishlist;








// import React, { useState, useEffect } from "react";
// import { FiHeart, FiShoppingCart, FiTrash2 } from "react-icons/fi";
// import styles from "./Wishlist.module.css";
// import Topbar from "../components/Topbar";
// import { useDispatch, useSelector } from "react-redux";
// import { addToCart } from "../redux/cartSlice";
// import { getWishlist, removeWishlistItem } from "../redux/wishlistSlice";
// const Wishlist = () => {
//   const dispatch = useDispatch();
//   const { wishlist, loading } = useSelector((state) => state.wishlist);

//   useEffect(() => {
//     dispatch(getWishlist());
//   }, [dispatch]);
  
//   console.log("wishlist..", wishlist);

//   if (loading) return <div className={styles.loading}>Loading...</div>;

//   const handleAddToCart = (productId) => {
//   // dispatch(addToCart(productId));
//   dispatch(addToCart({ productId }));
// };
//   return (
//     <div className={styles.wishlistPage}>
//       <Topbar title="Wishlist" />
//       <h2 className={styles.heading}>❤️ My Wishlist</h2>

//       {wishlist.length === 0 ? (
//         <div className={styles.emptyState}>
//           <FiHeart className={styles.emptyIcon} />
//           <p>No wishlist items added yet!</p>
//           <button className={styles.browseBtn}>Browse Products</button>
//         </div>
//       ) : (
//         <div className={styles.grid}>
//           {wishlist.map((item) => (
//             <div key={item.id} className={styles.card}>
//               <div className={styles.imageWrapper}>
//                 <img src={item.product.images[0]} alt={item.product.title} />
//                 <button
//                   className={styles.removeIcon}
//                   // onClick={() => handleRemove(item.id)}
//                   onClick={() => dispatch(removeWishlistItem(item.product._id))}
//                 >
//                   <FiTrash2 />
//                 </button>
//               </div>
//               <div className={styles.info}>
//                 <h3 className={styles.name}>{item.product.title}</h3>
//                 <p className={styles.price}>₹{item.product.price}</p>
//                 <button
//                   className={styles.addToCartBtn}
//                    onClick={() => handleAddToCart(item.product._id)}
//                 >
//                   <FiShoppingCart /> Add to Cart
//                 </button>
//               </div>
//             </div>
//           ))}
//         </div>
//       )}
//     </div>
//   );
// };

// export default Wishlist;
