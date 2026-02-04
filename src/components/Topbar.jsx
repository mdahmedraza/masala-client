import React from "react";
import { useNavigate } from "react-router-dom";
import { FiArrowLeft } from "react-icons/fi";
import styles from "./Topbar.module.css";

const Topbar = ({ title = "", showBack = true }) => {
  const navigate = useNavigate();

  return (
    <div className={styles.topbar}>
      {showBack && (
        <FiArrowLeft 
          className={styles.backIcon}
          onClick={() => navigate(-1)}
        />
      )}
      
      <div className={styles.titleContainer}>
        <h1 className={styles.title}>{title}</h1>
      </div>
      
      <div className={styles.spiceAccent} />
    </div>
  );
};

export default Topbar;








// import React from "react";
// import { useNavigate } from "react-router-dom";
// import { FiArrowLeft } from "react-icons/fi";

// const Topbar = ({ title = "" }) => {
//   const navigate = useNavigate();

//   return (
//     <div
//       style={{
//         position: "sticky",
//         top: 0,
//         background: "#fff",
//         padding: "12px 16px",
//         display: "flex",
//         alignItems: "center",
//         // gap: "10px",
//         borderBottom: "1px solid #e5e7eb",
//         boxShadow: "0 1px 4px rgba(0,0,0,0.08)",
//         zIndex: 100,
//       }}
//     >
//       <FiArrowLeft
//         size={22}
//         color="#333"
//         style={{ cursor: "pointer" }}
//         onClick={() => navigate(-1)}
//       />
//       <span
//         style={{
//           fontSize: "18px",
//           fontWeight: "600",
//           color: "#111827",
//         }}
//       >
//         {title}
//       </span>
//     </div>
//   );
// };

// export default Topbar;
