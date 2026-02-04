import React from "react";
import styles from "./BuyDetail.module.css";

const BuyDetail = ({goNext}) => {
  return (
    <div className={styles.container}>
      <div className={styles.main}>
        {/* LEFT SECTION */}
        <div className={styles.left}>
          {/* Product Details */}
          <div className={styles.section}>
            <div className={styles.deliveryHeader}>
              <span role="img" aria-label="truck">🚚</span>
              <span>Estimated Delivery by <b>Thursday, 20th Nov</b></span>
            </div>

            <div className={styles.productRow}>
              <div className={styles.productInfo}>
                <img
                  src="https://via.placeholder.com/80"
                  alt="Product"
                  className={styles.productImg}
                />
                <div>
                  <p className={styles.productTitle}>
                    kurti with dupatta | ladies dress for sale | women kurti
                  </p>
                  <p className={styles.price}>₹395</p>
                  <p className={styles.text}>All issue easy returns</p>
                  <p className={styles.text}>Size: M • Qty: 1</p>
                  <p className={styles.smallText}>Sold by: COLLECTION JK</p>
                </div>
              </div>
              <button className={styles.editBtn}>EDIT</button>
            </div>
            <div className={styles.freeDelivery}>Free Delivery</div>
          </div>

          {/* Delivery Address */}
          <div className={styles.section}>
            <div className={styles.sectionHeader}>
              <div>
                <span role="img" aria-label="pin">📍</span> Delivery Address
              </div>
              <button className={styles.editBtn}>EDIT</button>
            </div>
            <div className={styles.addressBox}>
              <p className={styles.addressName}>Ahmed Raza</p>
              <p className={styles.text}>
                road no 1B, masjid colony, patratu, ramgarh, Jharkhand - 829119
              </p>
              <p className={styles.text}>8757038530</p>
            </div>
          </div>

          {/* Payment Mode */}
          {/* <div className={styles.section}>
            <div className={styles.sectionHeader}>
              <p>Payment Mode</p>
              <button className={styles.editBtn}>EDIT</button>
            </div>
            <div className={styles.paymentMode}>Cash on Delivery</div>
          </div> */}
        </div>

        {/* RIGHT SECTION */}
        <div className={styles.right}>
          <div className={styles.priceBox}>
            <h3 className={styles.priceHeading}>Price Details (1 Items)</h3>
            <div className={styles.priceRow}>
              <p>Total Product Price</p>
              <p>₹395</p>
            </div>
            <hr className={styles.divider} />
            <div className={styles.totalRow}>
              <p>Order Total</p>
              <p>₹395</p>
            </div>
            <button onClick={goNext} className={styles.placeOrderBtn}>Place Order</button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default BuyDetail;
