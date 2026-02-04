



import React, { useState } from "react";
import styles from "./BuyPayment.module.css";

const BuyPayment = ({goNext}) => {
  const [paymentMethod, setPaymentMethod] = useState("cod");
  const [reselling, setReselling] = useState("no");

  const totalPrice = 395;
  const onlinePrice = 373;

  return (
    <div className={styles.container}>
      {/* Left Section */}
      <div className={styles.leftSection}>
        <h2>Select Payment Method</h2>

        {/* Cash on Delivery */}
        <div
          className={`${styles.paymentCard} ${
            paymentMethod === "cod" ? styles.active : ""
          }`}
          onClick={() => setPaymentMethod("cod")}
        >
          <div className={styles.left}>
            <h3>₹{totalPrice}</h3>
            <span>Cash on Delivery</span>
          </div>
          <div className={styles.right}>
            {paymentMethod === "cod" ? (
              <div className={styles.checkIcon}>✔</div>
            ) : (
              <div className={styles.radio}></div>
            )}
          </div>
        </div>

        {/* Pay Online */}
        <div
          className={`${styles.paymentCard} ${
            paymentMethod === "online" ? styles.active : ""
          }`}
          onClick={() => setPaymentMethod("online")}
        >
          <div className={styles.left}>
            <div className={styles.priceGroup}>
              <span className={styles.strike}>₹{totalPrice}</span>
              <h3>₹{onlinePrice}</h3>
              <span className={styles.saveTag}>Save ₹{totalPrice - onlinePrice}</span>
            </div>
            <span>Pay Online</span>
          </div>
          <div className={styles.right}>
            {paymentMethod === "online" ? (
              <div className={styles.checkIcon}>✔</div>
            ) : (
              <div className={styles.radio}></div>
            )}
          </div>
          <div className={styles.offerBar}>
            💳 Extra discount with bank offers
          </div>
        </div>

        <hr className={styles.separator} />

        {/* Reselling Section */}
        <div className={styles.resellBox}>
          <h3>Reselling the order?</h3>
          <p>Click on 'Yes' to add Final Price</p>
          <div className={styles.resellButtons}>
            <button
              className={`${styles.resellBtn} ${
                reselling === "no" ? styles.selectedNo : ""
              }`}
              onClick={() => setReselling("no")}
            >
              No
            </button>
            <button
              className={`${styles.resellBtn} ${
                reselling === "yes" ? styles.selectedYes : ""
              }`}
              onClick={() => setReselling("yes")}
            >
              Yes
            </button>
          </div>
        </div>
      </div>

      {/* Right Section */}
      <div className={styles.rightSection}>
        <div className={styles.priceBox}>
          <h3>Price Details (1 Item)</h3>
          <div className={styles.row}>
            <span>Total Product Price</span>
            <span>₹{paymentMethod === "online" ? onlinePrice : totalPrice}</span>
          </div>
          <hr />
          <div className={styles.row}>
            <strong>Order Total</strong>
            <strong>₹{paymentMethod === "online" ? onlinePrice : totalPrice}</strong>
          </div>
        </div>

        <p className={styles.note}>
          Clicking on 'Continue' will not deduct any money
        </p>

        <button className={styles.continueBtn} onClick={goNext}>Continue</button>
      </div>
    </div>
  );
};

export default BuyPayment;