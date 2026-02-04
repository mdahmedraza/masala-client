import React from "react";
import { Outlet, useLocation } from "react-router-dom";
import styles from "./Cart.module.css";
import Topbar from "../components/Topbar";

const CartLayout = () => {
  const { pathname } = useLocation();

  const steps = [
    { id: 1, label: "Cart", path: "/cart" },
    { id: 2, label: "Address", path: "/cart/address" },
    { id: 3, label: "Payment", path: "/cart/payment" },
    { id: 4, label: "Summary", path: "/cart/summary" },
  ];

  return (
    <div className={styles.checkoutContainer}>
      <Topbar title="Checkout" />

      {/* Progress Bar */}
      <div className={styles.progressContainer}>
        {steps.map((step, index) => {
          const active = pathname === step.path;
          const completed = steps.findIndex(s => s.path === pathname) > index;

          return (
            <div
              key={step.id}
              className={`${styles.step} ${active ? styles.active : ""} ${
                completed ? styles.completed : ""
              }`}
            >
              <div className={styles.circle}>{step.id}</div>
              <span className={styles.label}>{step.label}</span>
              {index < steps.length - 1 && <div className={styles.line}></div>}
            </div>
          );
        })}
      </div>

      {/* Page Content */}
      <div className={styles.contentArea}>
        <Outlet />
      </div>
    </div>
  );
};

export default CartLayout;








// import React from "react";
// import { Outlet, useLocation, useNavigate } from "react-router-dom";
// import styles from "./Cart.module.css";
// import Topbar from "../components/Topbar";

// const CartLayout = () => {
//   const { pathname } = useLocation();

//   const steps = [
//     { id: 1, label: "Cart", path: "/cart" },
//     { id: 2, label: "Address", path: "/cart/address" },
//     { id: 3, label: "Payment", path: "/cart/payment" },
//     { id: 4, label: "Summary", path: "/cart/summary" },
//   ];

//   return (
//     <div className={styles.checkoutContainer}>
//       <Topbar title="Checkout" />

//       {/* Progress Bar */}
//       <div className={styles.progressContainer}>
//         {steps.map((step, index) => {
//           const active = pathname === step.path;
//           const completed = steps.findIndex(s => s.path === pathname) > index;

//           return (
//             <div
//               key={step.id}
//               className={`${styles.step} ${active ? styles.active : ""} ${completed ? styles.completed : ""}`}
//             >
//               <div className={styles.circle}>{step.id}</div>
//               <span className={styles.label}>{step.label}</span>
//               {index < steps.length - 1 && <div className={styles.line}></div>}
//             </div>
//           );
//         })}
//       </div>

//       {/* Page (Changes based on url) */}
//       <div className={styles.contentArea}>
//         <Outlet />
//       </div>
//     </div>
//   );
// };

// export default CartLayout;
