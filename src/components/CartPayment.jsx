import React, { useState } from "react";
import styles from "./CartPayment.module.css";
import { useLocation, useNavigate } from "react-router-dom";

const CartPayment = () => {
  const [selected, setSelected] = useState(null);
  const location = useLocation();
  const navigate = useNavigate();

  // Receiving data from Address Page
  const { addressId, items, totalAmount, address } = location.state || {};

  console.log("📥 Received in Payment Page:");
  console.log("Address ID:", addressId);
  console.log("Address:", address);
  console.log("Items:", items);
  console.log("Total:", totalAmount);

  const handleContinue = () => {
    // if (!selected) {
    //   return alert("Please select a payment method");
    // }

    // // Build final data to pass to next page
    // const finalData = {
    //   addressId,
    //   address,
    //   items,
    //   totalAmount,
    //   paymentMethod: selected,
    // };

    // console.log("📤 Sending to Summary Page:", finalData);

    // Navigate to summary page with data
    navigate("/cart/summary", {
      // state: finalData,
    });
  };

  return (
    <div className={styles.container}>
      <h2 className={styles.title}>💳 Select Payment Method</h2>

      <div className={styles.paymentOptions}>
        {/* COD */}
        <div
          className={`${styles.card} ${
            selected === "COD" ? styles.active : ""
          }`}
          onClick={() => setSelected("COD")}
        >
          <div className={styles.radioOuter}>
            <div
              className={`${styles.radioInner} ${
                selected === "COD" ? styles.radioActive : ""
              }`}
            ></div>
          </div>

          <div>
            <h3 className={styles.methodTitle}>Cash on Delivery</h3>
            <p className={styles.methodDesc}>Pay when your spices arrive 🌶️</p>
          </div>
        </div>

        {/* ONLINE */}
        <div
          className={`${styles.card} ${
            selected === "ONLINE" ? styles.active : ""
          }`}
          onClick={() => setSelected("ONLINE")}
        >
          <div className={styles.radioOuter}>
            <div
              className={`${styles.radioInner} ${
                selected === "ONLINE" ? styles.radioActive : ""
              }`}
            ></div>
          </div>

          <div>
            <h3 className={styles.methodTitle}>Online Payment</h3>
            <p className={styles.methodDesc}>
              UPI, Cards, Netbanking • Instant Confirmation
            </p>
          </div>
        </div>
      </div>

      <button className={styles.continueBtn} onClick={handleContinue}>
        Continue to Order Summary
      </button>
    </div>
  );
};

export default CartPayment;








// import React, { useState } from "react";
// import styles from "./CartPayment.module.css";
// import { useLocation, useNavigate } from "react-router-dom";

// const CartPayment = () => {
//   const [selected, setSelected] = useState(null);
//   const location = useLocation();
//   const navigate = useNavigate();

//   // Receiving data from Address Page
//   const { addressId, items, totalAmount, address } = location.state || {};

//   console.log("📥 Received in Payment Page:");
//   console.log("Address ID:", addressId);
//   console.log("Address:", address);
//   console.log("Items:", items);
//   console.log("Total:", totalAmount);

//   const handleContinue = () => {
//     if (!selected) {
//       return alert("Please select a payment method");
//     }

//     // Build final data to pass to next page
//     const finalData = {
//       addressId,
//       address,
//       items,
//       totalAmount,
//       paymentMethod: selected,
//     };

//     console.log("📤 Sending to Summary Page:", finalData);

//     // Navigate to summary page with data
//     navigate("/cart/summary", {
//       state: finalData,
//     });
//   };

//   return (
//     <div className={styles.container}>
//       <h2 className={styles.title}>Select Payment Method</h2>

//       <div className={styles.paymentOptions}>
//         {/* COD */}
//         <div
//           className={`${styles.card} ${
//             selected === "COD" ? styles.active : ""
//           }`}
//           onClick={() => setSelected("COD")}
//         >
//           <div className={styles.radioOuter}>
//             <div
//               className={`${styles.radioInner} ${
//                 selected === "COD" ? styles.radioActive : ""
//               }`}
//             ></div>
//           </div>

//           <div>
//             <h3 className={styles.methodTitle}>Cash on Delivery</h3>
//             <p className={styles.methodDesc}>Pay when your order is delivered</p>
//           </div>
//         </div>

//         {/* ONLINE */}
//         <div
//           className={`${styles.card} ${
//             selected === "ONLINE" ? styles.active : ""
//           }`}
//           onClick={() => setSelected("ONLINE")}
//         >
//           <div className={styles.radioOuter}>
//             <div
//               className={`${styles.radioInner} ${
//                 selected === "ONLINE" ? styles.radioActive : ""
//               }`}
//             ></div>
//           </div>

//           <div>
//             <h3 className={styles.methodTitle}>Online Payment</h3>
//             <p className={styles.methodDesc}>
//               UPI, Debit/Credit Card, Netbanking
//             </p>
//           </div>
//         </div>
//       </div>

//       <button className={styles.continueBtn} onClick={handleContinue}>
//         Continue
//       </button>
//     </div>
//   );
// };

// export default CartPayment;

