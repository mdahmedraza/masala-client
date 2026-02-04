import React from "react";
import styles from "./ProductReview.module.css";
import { FaStar } from "react-icons/fa";

const ratingsData = [
  { label: "Excellent", value: 1670, color: "#00B67A" },
  { label: "Very Good", value: 461, color: "#00B67A" },
  { label: "Good", value: 262, color: "#FFB400" },
  { label: "Average", value: 106, color: "#FF8C00" },
  { label: "Poor", value: 367, color: "#FF4D4F" },
];

const totalRatings = ratingsData.reduce((acc, item) => acc + item.value, 0);

const ProductReviews = () => {
  const averageRating = 3.9;
  const totalReviews = 905;

  return (
    <div className={styles.reviewsContainer}>
      <h3 className={styles.heading}>Product Ratings & Reviews</h3>
      <div className={styles.content}>
        {/* LEFT SIDE - Average Rating */}
        <div className={styles.leftSection}>
          <div className={styles.avgRating}>
            <span className={styles.ratingValue}>{averageRating}</span>
            <FaStar className={styles.starIcon} />
          </div>
          <p className={styles.ratingCount}>
            {totalRatings.toLocaleString()} Ratings,{" "}
            <span>{totalReviews.toLocaleString()} Reviews</span>
          </p>
        </div>

        {/* RIGHT SIDE - Progress Bars */}
        <div className={styles.rightSection}>
          {ratingsData.map((item, index) => {
            const percent = ((item.value / totalRatings) * 100).toFixed(1);
            return (
              <div key={index} className={styles.ratingRow}>
                <span className={styles.label}>{item.label}</span>
                <div className={styles.barContainer}>
                  <div
                    className={styles.barFill}
                    style={{ width: `${percent}%`, backgroundColor: item.color }}
                  ></div>
                </div>
                <span className={styles.count}>{item.value}</span>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default ProductReviews;
