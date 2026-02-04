import React, { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useParams } from "react-router-dom";
import { getProductById } from "../redux/productSlice";
import styles from "./ProductDetailss.module.css";

const ProductDetails2 = () => {
  const { id } = useParams();
  const dispatch = useDispatch();

  const { loading, singleProduct } = useSelector((state) => state.product);

  useEffect(() => {
    dispatch(getProductById(id));
  }, [dispatch, id]);

  if (loading || !singleProduct) {
    return <div className={styles.loading}>Loading product...</div>;
  }

  const p = singleProduct;

  return (
    <div className={styles.container}>
      {/* LEFT IMAGE */}
      <div className={styles.left}>
        <img src={p.images[0]} alt={p.title} className={styles.mainImg} />

        {/* thumbnails if you later add multiple */}
        <div className={styles.thumbnailRow}>
          {p.images?.map((img, i) => (
            <img key={i} src={img} className={styles.thumb} />
          ))}
        </div>
      </div>

      {/* RIGHT PRODUCT INFO */}
      <div className={styles.right}>
        <h2 className={styles.title}>{p.title}</h2>

        <div className={styles.category}>Category: {p.category}</div>

        {/* PRICE ROW */}
        <div className={styles.priceRow}>
          <span className={styles.price}>₹{p.price}</span>
          {p.discountPrice && (
            <>
              <span className={styles.cutPrice}>₹{p.discountPrice}</span>
              <span className={styles.discount}>
                {p.discount ? p.discount : "7"}% OFF
              </span>
            </>
          )}
        </div>

        {/* RATING */}
        <div className={styles.ratingRow}>
          ⭐ {p.rating || "4.0"}  
          <span className={styles.review}>({p.review || 0} Reviews)</span>
        </div>

        {/* FEATURES */}
        <div className={styles.sectionTitle}>Features:</div>
        <ul className={styles.featureList}>
          {p.features?.map((item, i) => (
            <li key={i}>{item}</li>
          ))}
        </ul>

      </div>
    </div>
  );
};

export default ProductDetails2;
