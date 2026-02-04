import React from "react";
import styles from "./DiscountBanner.module.css";
import { FiChevronRight } from "react-icons/fi";

const DiscountBanner = ({
  title = "Spice Festival — Up to 40% OFF",
  subtitle = "Premium whole spices, aromatic powders & authentic blends. Farm-fresh quality at unbeatable prices.",
  discount = "Up to 40% OFF",
  categories = ["Whole Spices", "Powder", "Masalas", "Organic"],
  ctaText = "Grab Fresh Spices",
  image = "https://images.unsplash.com/photo-1585471989368-f2cd188f6645?w=500&fit=crop", // Spices image
  onCta = () => {},
}) => {
  return (
    <section className={styles.banner} aria-label="Spice Festival banner">
      <div className={styles.content}>
        <div className={styles.kicker}>🌶️ Spice Harvest</div>

        <h1 className={styles.title}>
          {title}
          <span className={styles.pulseBadge}>{discount}</span>
        </h1>

        <p className={styles.subtitle}>{subtitle}</p>

        <div className={styles.badges}>
          {categories.map((c) => (
            <span key={c} className={styles.badge}>
              {c}
            </span>
          ))}
        </div>

        <div className={styles.controls}>
          <button
            className={styles.cta}
            onClick={onCta}
            aria-label={ctaText}
            type="button"
          >
            <span>{ctaText}</span>
            <FiChevronRight size={18} />
          </button>

          <div className={styles.smallNote}>
            Limited harvest • Free shipping over ₹499 • Bulk discounts available
          </div>
        </div>
      </div>

      <div className={styles.media} role="img" aria-label="Premium spices">
        <div className={styles.imageWrap}>
          <img src={image} alt="Fresh spice collection" className={styles.image} />
        </div>
        <div className={styles.priceTag}>
          <div className={styles.priceBig}>₹199</div>
          <div className={styles.priceSmall}>From per 100g</div>
        </div>
      </div>
    </section>
  );
};

export default DiscountBanner;




// import React from "react";
// import styles from "./DiscountBanner.module.css";
// import { FiChevronRight } from "react-icons/fi";

// const DiscountBanner = ({
//   title = "Mega Sale — Up to 50% OFF",
//   subtitle = "Latest phones, laptops & accessories. Grab limited-time deals now.",
//   discount = "Up to 50% off",
//   categories = ["Phones", "Laptops", "Earphones", "chargers"],
//   ctaText = "Shop Deals",
//   image = "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?q=80&w=1400&auto=format&fit=crop&ixlib=rb-4.0.3&s=0b5f3f0f8f8a7b9a2b6e1a5f6f2c3d4e", // replace with your own
//   onCta = () => {},
// }) => {
//   return (
//     <section className={styles.banner} aria-label="Discount banner">
//       <div className={styles.content}>
//         <div className={styles.kicker}>Flash Offer</div>

//         <h1 className={styles.title}>
//           {title}
//           <span className={styles.pulseBadge}>{discount}</span>
//         </h1>

//         <p className={styles.subtitle}>{subtitle}</p>

//         <div className={styles.badges}>
//           {categories.map((c) => (
//             <span key={c} className={styles.badge}>
//               {c}
//             </span>
//           ))}
//         </div>

//         <div className={styles.controls}>
//           <button
//             className={styles.cta}
//             onClick={onCta}
//             aria-label={ctaText}
//             type="button"
//           >
//             <span>{ctaText}</span>
//             <FiChevronRight size={18} />
//           </button>

//           <div className={styles.smallNote}>
//             Limited stock • Free shipping over ₹999
//           </div>
//         </div>
//       </div>

//       <div className={styles.media} role="img" aria-label="Products preview">
//         <div className={styles.imageWrap}>
//           <img src={image} alt="Featured products" className={styles.image} />
//         </div>
//         <div className={styles.priceTag}>
//           <div className={styles.priceBig}>₹999</div>
//           <div className={styles.priceSmall}>Starting from</div>
//         </div>
//       </div>
//     </section>
//   );
// };

// export default DiscountBanner;
