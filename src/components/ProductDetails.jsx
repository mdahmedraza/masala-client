import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useParams } from "react-router-dom";
import styles from "./ProductDetails.module.css";
import { getProductById } from "../redux/productSlice";
import { addToCart } from "../redux/cartSlice";
import { addToWishlist } from "../redux/wishlistSlice";

const ProductDetails = () => {
  // const { id } = useParams();
  const dispatch = useDispatch();

  const handleAddToCart = (productId) => {
    dispatch(addToCart({ productId }));
  };
  
  const handleAddToWishlist = (productId) => {
    dispatch(addToWishlist({ productId }));
  };

  const { loading, singleProduct } = useSelector((state) => state.product);

  const [activeImage, setActiveImage] = useState("");

  // Spice dummy data fallback
  const spiceDummy = {
    // _id: id,
    _id: "123",
    title: "Organic Kashmiri Red Chili Powder",
    images: [
      "https://tse3.mm.bing.net/th/id/OIP.ND_okirE4qP4kGF6SvDX4QHaHa?pid=Api&P=0&h=180",
      "https://tse4.mm.bing.net/th/id/OIP.c4Zye7cnr6bm-Uo0F-bECQHaEh?pid=Api&P=0&h=180",
      "https://tse3.mm.bing.net/th/id/OIP.ND_okirE4qP4kGF6SvDX4QHaHa?pid=Api&P=0&h=180"
    ],
    price: 199,
    discountPrice: 249,
    discount: "20%",
    rating: 4.8,
    reviews: 2345,
    description: "Premium Kashmiri red chili powder sourced directly from the valleys of Kashmir. Known for its vibrant red color and mild to medium heat. Perfect for curries, rice dishes, and marinades. 100% pure, no artificial colors or preservatives.",
    origin: "Kashmir Valley",
    heatLevel: "Hot 🔥🔥🔥",
    grindType: "Fine Powder",
    packSizes: ["100g", "250g", "500g", "1kg"],
    features: [
      "100% Pure & Natural",
      "Farm Fresh Harvest",
      "No Artificial Colors",
      "Rich Aroma & Flavor",
      "Kashmiri Origin"
    ],
    usage: "Ideal for Indian curries, tandoori marinades, rice dishes"
  };

  // useEffect(() => {
  //   dispatch(getProductById(id));
  // }, [dispatch, id]);

  // useEffect(() => {
  //   if (singleProduct?.images?.length > 0) {
  //     setActiveImage(singleProduct.images[0]);
  //   }
  // }, [singleProduct]);

  // if (loading || !singleProduct) {
  //   return (
  //     <div className={styles.loading}>
  //       <div className={styles.spinner}>🌶️</div>
  //       <p>Loading spice details...</p>
  //     </div>
  //   );
  // }

  const product = spiceDummy;
  // const product = singleProduct || spiceDummy;

  return (
    <div className={styles.container}>
      {/* SPICE HEADER */}
      <div className={styles.heroHeader}>
        <div className={styles.breadcrumbs}>
          Home → {product.origin || "Premium Spices"} → {product.title}
        </div>
      </div>

      {/* MAIN CONTENT */}
      <div className={styles.mainContent}>
        {/* LEFT SECTION - IMAGES */}
        <div className={styles.left}>
          <div className={styles.mainImageBox}>
            <img 
              src={activeImage || product.images[0]} 
              alt={product.title} 
              className={styles.mainImage} 
            />
            <div className={styles.imageBadges}>
              <span className={styles.badgeOrganic}>Organic</span>
            </div>
          </div>

          {/* Thumbnails */}
          <div className={styles.thumbnailRow}>
            {product.images.map((img, i) => (
              <div 
                key={i}
                className={`${styles.thumbWrapper} ${
                  activeImage === img ? styles.activeThumbWrapper : ""
                }`}
                onClick={() => setActiveImage(img)}
              >
                <img src={img} alt="" className={styles.thumb} />
              </div>
            ))}
          </div>
        </div>

        {/* RIGHT SECTION - DETAILS */}
        <div className={styles.right}>
          <div className={styles.spiceInfo}>
            <div className={styles.originTag}>{product.origin || "India"}</div>
            <h1 className={styles.title}>{product.title}</h1>
            
            <div className={styles.ratingRow}>
              <div className={styles.rating}>
                <span className={styles.ratingValue}>{product.rating || 4.8}</span>
                <span className={styles.stars}>⭐⭐⭐⭐⭐</span>
              </div>
              <span className={styles.reviewCount}>
                {product.reviews?.toLocaleString() || "2K+"} reviews
              </span>
            </div>

            {/* HEAT LEVEL */}
            {product.heatLevel && (
              <div className={styles.heatBadge}>
                🌶️ {product.heatLevel} Heat Level
              </div>
            )}

            {/* GRIND TYPE */}
            {product.grindType && (
              <div className={styles.grindTag}>{product.grindType}</div>
            )}
          </div>

          {/* PRICE */}
          <div className={styles.priceBox}>
            <div className={styles.currentPrice}>
              {formatPrice(product.price)}
            </div>
            {product.discountPrice && (
              <>
                <div className={styles.cutPrice}>{formatPrice(product.discountPrice)}</div>
                <div className={styles.discountBadge}>{product.discount || "20%"} OFF</div>
              </>
            )}
          </div>

          {/* DESCRIPTION */}
          <p className={styles.desc}>{product.description}</p>

          {/* PACK SIZES */}
          {product.packSizes && (
            <div className={styles.packSizes}>
              <label>Pack Size:</label>
              <div className={styles.sizeButtons}>
                {product.packSizes.map((size, i) => (
                  <button key={i} className={styles.sizeBtn}>
                    {size}
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* ACTION BUTTONS */}
          <div className={styles.btnRow}>
            <button 
              className={styles.cartBtn} 
              onClick={() => handleAddToCart(product._id)}
            >
              <span>🛒 Add to Cart</span>
              <span className={styles.priceSmall}>{formatPrice(product.price)}</span>
            </button>
            <button 
              className={styles.wishlistBtn} 
              onClick={() => handleAddToWishlist(product._id)}
            >
              ❤️ Wishlist
            </button>
          </div>

          {/* FEATURES */}
          {product.features && product.features.length > 0 && (
            <div className={styles.featureBox}>
              <h3>🌿 Why Choose This Spice?</h3>
              <div className={styles.featureGrid}>
                {product.features.map((feat, i) => (
                  <div key={i} className={styles.featureItem}>
                    <span className={styles.checkIcon}>✔</span>
                    <span>{feat}</span>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

// Safe price formatting
const formatPrice = (price) => {
  if (!price) return "₹0";
  const priceStr = typeof price === 'number' ? price.toString() : price;
  return `₹${priceStr}`;
};

export default ProductDetails;








// import React, { useEffect, useState } from "react";
// import { useDispatch, useSelector } from "react-redux";
// import { useParams } from "react-router-dom";
// import styles from "./ProductDetails.module.css";
// import { getProductById } from "../redux/productSlice";
// import { addToCart } from "../redux/cartSlice";
// import { addToWishlist } from "../redux/wishlistSlice";

// const ProductDetails = () => {
//   const { id } = useParams();
//   const dispatch = useDispatch();

//   const handleAddToCart = (productId) => {
//   // dispatch(addToCart(productId));
//   dispatch(addToCart({ productId }));
// };
//   const handleAddToWishlist = (productId) => {
//   // dispatch(addToCart(productId));
//   dispatch(addToWishlist({ productId }));
// };

//   const { loading, singleProduct } = useSelector((state) => state.product);

//   const [activeImage, setActiveImage] = useState("");

//   useEffect(() => {
//     dispatch(getProductById(id));
//   }, [dispatch, id]);

//   useEffect(() => {
//     if (singleProduct?.images?.length > 0) {
//       setActiveImage(singleProduct.images[0]);
//     }
//   }, [singleProduct]);

//   if (loading || !singleProduct) return <div className={styles.loading}>Loading...</div>;

//   return (
//     <div className={styles.container}>
      
//       {/* LEFT SECTION */}
//       <div className={styles.left}>
        
//         {/* Main Image */}
//         <div className={styles.mainImageBox}>
//           <img src={activeImage} alt="product" className={styles.mainImage} />
//         </div>

//         {/* Thumbnails */}
//         <div className={styles.thumbnailRow}>
//           {singleProduct.images.map((img, i) => (
//             <img
//               key={i}
//               src={img}
//               alt=""
//               onClick={() => setActiveImage(img)}
//               className={`${styles.thumb} ${
//                 activeImage === img ? styles.activeThumb : ""
//               }`}
//             />
//           ))}
//         </div>
//       </div>

//       {/* RIGHT SECTION */}
//       <div className={styles.right}>
//         <h2 className={styles.title}>{singleProduct.title}</h2>

//         <div className={styles.rating}>
//           ⭐ 4.0 | <span>65,677 Reviews</span>
//         </div>

//         <div className={styles.priceBox}>
//           <span className={styles.price}>₹{singleProduct.price}</span>

//           {singleProduct.discountPrice && (
//             <>
//               <span className={styles.cutPrice}>₹{singleProduct.discountPrice}</span>
//               <span className={styles.off}>7% OFF</span>
//             </>
//           )}
//         </div>

//         <p className={styles.desc}>{singleProduct.description}</p>

//         {/* FEATURE SECTION */}
// {singleProduct.features && singleProduct.features.length > 0 && (
//   <div className={styles.featureBox}>
//     <h3>Key Features</h3>

//     <ul className={styles.featureList}>
//       {singleProduct.features.map((feat, i) => (
//         <li key={i}>
//           <span>✔</span> {typeof feat === "string" ? feat : feat.name}
//         </li>
//       ))}
//     </ul>
//   </div>
// )}


//         {/* Buttons */}
//         <div className={styles.btnRow}>
//           <button className={styles.cartBtn} onClick={() => handleAddToCart(singleProduct._id)}>Add to Cart</button>
//           <button className={styles.buyBtn} onClick={() => handleAddToWishlist(singleProduct._id)}>Add to Wishlist</button>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default ProductDetails;
