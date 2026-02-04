import React, { useEffect, useState } from "react";
import styles from "./CartSummary.module.css";
import { useDispatch, useSelector } from "react-redux";
import { useLocation, useNavigate } from "react-router-dom";
import { createOrder } from "../redux/orderSlice";

const CartSummary = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const location = useLocation();

  const { loading } = useSelector((state) => state.order);

  // Read data sent from previous page
  const checkoutData = location.state || {};
  console.log("check out data.....", checkoutData);

  const {
    addressId,
    address = {},
    items = [],
    totalAmount = 0,
    paymentMethod = "COD",
  } = checkoutData;

  const [paymentMode, setPaymentMode] = useState(paymentMethod);

  const deliveryCharge = 40;
  const finalAmount = totalAmount + deliveryCharge;

  // Prevent access without correct data
  // useEffect(() => {
  //   if (!addressId || !items.length || !totalAmount) {
  //     navigate("/cart");
  //   }
  // }, []);

  const handlePlaceOrder = () => {
    const payload = {
      items,
      addressId,
      paymentMode,
      totalAmount,
      deliveryCharge,
    };

    dispatch(createOrder(payload));
  };

  return (
    <div className={styles.orderContainer}>
      <div className={styles.heroHeader}>
        <h2 className={styles.heading}>🌶️ Review & Confirm</h2>
        <span className={styles.orderCount}>{items.length} Spice Items</span>
      </div>

      {/* ============================
          DELIVERY ADDRESS
        ============================ */}
      <div className={styles.box}>
        <h3 className={styles.subHeading}>📍 Delivery Address</h3>
        <div className={styles.addressDetails}>
          <p className={styles.addressTitle}>{address.buildingName}</p>
          <p className={styles.valueText}>
            {address.area}, {address.city}
          </p>
          <p className={styles.valueText}>
            {address.state} - {address.pincode}
          </p>
        </div>
      </div>

      {/* ============================
          ITEMS SUMMARY
        ============================ */}
      <div className={styles.box}>
        <h3 className={styles.subHeading}>🛒 Items Summary</h3>
        <div className={styles.itemsList}>
          {items.map((item, index) => (
            <div key={index} className={styles.itemRow}>
              <div className={styles.itemInfo}>
                <span className={styles.itemTitle}>{item.title}</span>
                <span className={styles.itemQty}>Qty: {item.quantity}</span>
              </div>
              <div className={styles.itemPrice}>
                <span>₹{item.price}</span>
                <span className={styles.itemTotal}>
                  ₹{item.price * item.quantity}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* ============================
          PAYMENT MODE
        ============================ */}
      <div className={styles.box}>
        <h3 className={styles.subHeading}>💳 Payment Method</h3>
        <select
          value={paymentMode}
          onChange={(e) => setPaymentMode(e.target.value)}
          className={styles.select}
        >
          <option value="COD">💰 Cash on Delivery</option>
          <option value="ONLINE">💳 Online Payment</option>
        </select>
      </div>

      {/* ============================
          PRICE SUMMARY
        ============================ */}
      <div className={styles.summary}>
        <div className={styles.priceRow}>
          <span>Items Total</span>
          <span>₹{totalAmount}</span>
        </div>
        <div className={styles.priceRow}>
          <span>Delivery Charge</span>
          <span>₹{deliveryCharge}</span>
        </div>
        <hr className={styles.divider} />
        <div className={styles.finalTotal}>
          <span>Final Amount</span>
          <strong>₹{finalAmount}</strong>
        </div>
      </div>

      <button
        className={styles.orderBtn}
        disabled={loading}
        onClick={handlePlaceOrder}
      >
        {loading ? "🔥 Cooking your order..." : "✅ Place Order Now"}
      </button>
    </div>
  );
};

export default CartSummary;






// import React, { useEffect, useState } from "react";
// import styles from "./CartSummary.module.css";
// import { useDispatch, useSelector } from "react-redux";
// import { useLocation, useNavigate } from "react-router-dom";
// import { createOrder } from "../redux/orderSlice";

// const CartSummary = () => {
//   const dispatch = useDispatch();
//   const navigate = useNavigate();
//   const location = useLocation();

//   const { loading } = useSelector((state) => state.order);

//   // Read data sent from previous page
//   const checkoutData = location.state || {};
//   console.log("check out data.....", checkoutData);

//   const {
//     addressId,
//     address = {},
//     items = [],
//     totalAmount = 0,
//     paymentMethod = "COD",
//   } = checkoutData;

//   const [paymentMode, setPaymentMode] = useState(paymentMethod);

//   const deliveryCharge = 40;
//   const finalAmount = totalAmount + deliveryCharge;

//   // Prevent access without correct data
//   useEffect(() => {
//     if (!addressId || !items.length || !totalAmount) {
//       navigate("/cart");
//     }
//   }, []);

//   const handlePlaceOrder = () => {
//     const payload = {
//       items,
//       addressId,
//       paymentMode,
//       totalAmount,
//       deliveryCharge,
//     };

//     dispatch(createOrder(payload));
//   };

//   return (
//     <div className={styles.orderContainer}>
//       <h2 className={styles.heading}>Review & Confirm Your Order</h2>

//       {/* ============================
//             DELIVERY ADDRESS
//         ============================ */}
//       <div className={styles.box}>
//         <h3 className={styles.subHeading}>Delivery Address</h3>

//         <p className={styles.valueText}>
//           {address.buildingName}, {address.area}
//         </p>
//         <p className={styles.valueText}>
//           {address.city} - {address.pincode}
//         </p>
//         <p className={styles.valueText}>{address.state}</p>
//       </div>

//       {/* ============================
//             ITEMS SUMMARY
//         ============================ */}
//       <div className={styles.box}>
//         <h3 className={styles.subHeading}>Items Summary</h3>

//         {items.map((item, index) => (
//           <div key={index} className={styles.itemRow}>
//             <p className={styles.itemTitle}>{item.title}</p>
//             <p>Price: ₹{item.price}</p>
//             <p>Qty: {item.quantity}</p>
//             <p>Total: ₹{item.price * item.quantity}</p>
//           </div>
//         ))}
//       </div>

//       {/* ============================
//             PAYMENT MODE
//         ============================ */}
//       <div className={styles.box}>
//         <h3 className={styles.subHeading}>Payment Method</h3>

//         <select
//           value={paymentMode}
//           onChange={(e) => setPaymentMode(e.target.value)}
//           className={styles.select}
//         >
//           <option value="COD">Cash on Delivery</option>
//           <option value="ONLINE">Online Payment</option>
//         </select>
//       </div>

//       {/* ============================
//             PRICE SUMMARY
//         ============================ */}
//       <div className={styles.summary}>
//         <p>Items Total: ₹{totalAmount}</p>
//         <p>Delivery Charge: ₹{deliveryCharge}</p>
//         <h3 className={styles.totalAmount}>Final Amount: ₹{finalAmount}</h3>
//       </div>

//       <button
//         className={styles.orderBtn}
//         disabled={loading}
//         onClick={handlePlaceOrder}
//       >
//         {loading ? "Processing..." : "Place Order"}
//       </button>
//     </div>
//   );
// };

// export default CartSummary;

