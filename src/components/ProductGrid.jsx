import React, { useState, useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate, useSearchParams } from "react-router-dom";
import styles from "./ProductGrid.module.css";
import DiscountBanner from "./DiscountBanner";
import { getAllProducts } from '../redux/productSlice';

const ProductGrid = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  
  const category = searchParams.get("category");
  const products = useSelector((state) => state.product.products);

  // ✅ FIXED: Safe price formatting function
  const formatPrice = (price) => {
    if (!price) return "₹0";
    const priceStr = typeof price === 'number' ? price.toString() : price;
    return `₹${priceStr}`;
  };

  // Spices dummy data (with NUMBER prices to match your API)
  const spicesDummy = [
    {
      _id: "1",
      title: "Organic Turmeric Powder",
      images: ["https://tse3.mm.bing.net/th/id/OIP.ND_okirE4qP4kGF6SvDX4QHaHa?pid=Api&P=0&h=180"],
      price: 149,  // ✅ NUMBER (matches your API)
      discountPrice: 199,
      discount: "25%",
      rating: 4.8,
      reviews: 2345,
      origin: "Kerala",
      heat: "Mild",
      grind: "Fine Powder",
      category: "Powder"
    },
    {
      _id: "2",
      title: "Kashmiri Red Chili Powder",
      images: ["https://tse3.mm.bing.net/th/id/OIP.ND_okirE4qP4kGF6SvDX4QHaHa?pid=Api&P=0&h=180"],
      price: 199,  // ✅ NUMBER
      discountPrice: 249,
      discount: "20%",
      rating: 4.7,
      reviews: 1890,
      origin: "Kashmir",
      heat: "Hot",
      grind: "Powder",
      category: "Powder"
    },
    {
      _id: "3",
      title: "Whole Black Pepper",
      images: ["https://tse3.mm.bing.net/th/id/OIP.ND_okirE4qP4kGF6SvDX4QHaHa?pid=Api&P=0&h=180"],
      price: 299,  // ✅ NUMBER
      discountPrice: 399,
      discount: "25%",
      rating: 4.9,
      reviews: 4567,
      origin: "Kerala",
      heat: "Mild",
      grind: "Whole",
      category: "Whole Spices"
    }
  ];

  useEffect(() => {
    dispatch(getAllProducts());
  }, [dispatch]);

  const filteredProducts = !category || category === "All"
    ? products.length < 0 ? products : spicesDummy
    : (products.length < 0 ? products : spicesDummy).filter((p) => 
        p.category === category || p.title.toLowerCase().includes(category.toLowerCase())
      );
  // const filteredProducts = !category || category === "All"
  //   ? products.length > 0 ? products : spicesDummy
  //   : (products.length > 0 ? products : spicesDummy).filter((p) => 
  //       p.category === category || p.title.toLowerCase().includes(category.toLowerCase())
  //     );

  return (
    <>
      <DiscountBanner
        title="Spice Harvest Sale — Up to 40% OFF"
        subtitle="Fresh whole spices, aromatic powders & authentic Indian masalas. Farm-direct quality."
        discount="Up to 40% OFF"
        categories={["Whole Spices", "Powder", "Masalas", "Organic"]}
        ctaText="Shop Fresh Spices"
        image="https://images.unsplash.com/photo-1585471989368-f2cd188f6645?w=500"
        onCta={() => { window.location.href = "/"; }}
      />
      
      <div className={styles.container}>
        <div className={styles.header}>
          <h2 className={styles.sectionTitle}>
            {category ? `${category} Spices` : "Premium Spice Collection"}
          </h2>
          <span className={styles.count}>{filteredProducts.length} spices available</span>
        </div>

        <div className={styles.grid}>
          {filteredProducts.length > 0 ? (
            filteredProducts.map((p) => (
              <div
                className={styles.card}
                key={p._id || p.id}
                onClick={() => navigate(`/product/${p._id || p.id}`)}
              >
                <div className={styles.imageContainer}>
                  <img 
                    src={p.images?.[0] || "https://images.unsplash.com/photo-1619184519317-f3f3df91897f?w=300"} 
                    alt={p.title} 
                    className={styles.productImg} 
                  />
                  <div className={styles.originBadge}>{p.origin || "India"}</div>
                  {p.heat && <div className={styles.heatBadge}>{p.heat}</div>}
                </div>
                
                <div className={styles.content}>
                  <h3 className={styles.title}>{p.title}</h3>
                  {p.grind && <div className={styles.grindTag}>{p.grind}</div>}
                  
                  <div className={styles.priceRow}>
                    <span className={styles.price}>{formatPrice(p.price)}</span>
                    <span className={styles.original}>{formatPrice(p.discountPrice)}</span>
                    <span className={styles.discount}>{p.discount || "20%"} OFF</span>
                  </div>
                  
                  <div className={styles.ratingRow}>
                    <div className={styles.rating}>
                      <span className={styles.ratingValue}>{p.rating || 4.8}</span>
                      <span className={styles.stars}>⭐⭐⭐⭐⭐</span>
                    </div>
                    <span className={styles.reviewCount}>
                      {p.reviews ? (p.reviews >= 1000 ? `${(p.reviews/1000).toFixed(1)}K+` : p.reviews) : "2K+"} reviews
                    </span>
                  </div>
                  
                  <button className={styles.addBtn}>Add to Cart</button>
                </div>
              </div>
            ))
          ) : (
            <div className={styles.noProducts}>
              <div className={styles.emptyIcon}>🌶️</div>
              <h3>No spices found</h3>
              <p>Try different categories or search for your favorite spices</p>
            </div>
          )}
        </div>
      </div>
    </>
  );
};

export default ProductGrid;











// import React, { useState, useEffect } from "react";
// import { useDispatch, useSelector } from "react-redux";
// import { useNavigate, useSearchParams } from "react-router-dom";
// import styles from "./ProductGrid.module.css";
// import DiscountBanner from "./DiscountBanner";
// // import Footer from "./Footer";
// import { getAllProducts } from '../redux/productSlice'


// const ProductGrid = () => {
//     const dispatch = useDispatch();
//   const navigate = useNavigate();
//   useEffect(() => {
//         // getting user details
//         dispatch(getAllProducts());
//       }, []);
  
      
//    const products = useSelector((state) => state.product.products);
//   console.log("productss: ", products);
  
//   const [searchParams] = useSearchParams();

//   const category = searchParams.get("category");

//   const filteredProducts =
//     !category || category === "All"
//       ? products
//       : products.filter((p) => p.category === category);

//   return (
//     <>
    
//       <DiscountBanner
//         title="Festive Tech Sale — Best Prices"
//         subtitle="Top phones, laptops & accessories with huge offers. Hurry — deals end soon."
//         discount="Flat 40% OFF"
//         categories={["Phones", "Laptops", "Earphones", "Cover"]}
//         ctaText="Explore Offers"
//         image="https://images.unsplash.com/photo-1517336714731-489689fd1ca8?q=80&w=1400&auto=format&fit=crop"
//         onCta={() => { window.location.href = "/?category=phone"; }}
//       />
//     <div className={styles.grid}>
//       {filteredProducts.length > 0 ? (
//         filteredProducts.map((p) => (
//           <div
//             className={styles.card}
//             key={p.id}
//             onClick={() => navigate(`/product/${p._id}`)}
//           >
//             <img src={p.images[0]} alt={p.title} className={styles.productImg} />
//             <div className={styles.title}>{p.title}</div>
//             <div className={styles.priceRow}>
//               <span className={styles.price}>{p.price}</span>
//               <span className={styles.original}>{p.discountPrice}</span>
//               <span className={styles.discount}>7%OFF</span> {/** */}
//             </div>
//             <div className={styles.rating}>
//               <span className={styles.ratingValue}>4.0</span> {/** */}
//               <span className={styles.reviewCount}>65677 Reviews</span> {/** */}
//             </div>
//           </div>
//         ))
//       ) : (
//         <div className={styles.noProducts}>No products found.</div>
//       )}
//     </div>
//     {/* <Footer /> */}
//     </>
//   );
// };

// export default ProductGrid;

