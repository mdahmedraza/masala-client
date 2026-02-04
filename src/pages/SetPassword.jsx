import React, { useState, useEffect } from "react";
import { useDispatch } from "react-redux";
import { useNavigate, useLocation } from "react-router-dom";
import styles from "./SetPassword.module.css";
import { toast } from "react-hot-toast";
import { signupPassword } from "../redux/authSlice";

const SetPassword = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const location = useLocation();

  // =============================
  // EXTRA SAFETY: CHECK SESSION TOKEN
  // =============================
  const sessionToken = location.state?.sessionToken || null;

  useEffect(() => {
    if (!sessionToken) {
      toast.error("Session expired! Please request OTP again.");
      navigate("/signup");
    }
  }, [sessionToken, navigate]);

  // =============================
  // FORM STATES
  // =============================
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  // =============================
  // PASSWORD RULES
  // =============================
  const is8to20 = password.length >= 8 && password.length <= 20;
  const hasUpper = /[A-Z]/.test(password);
  const hasNumber = /[0-9]/.test(password);
  const hasSpecial = /[!@#$%^&*]/.test(password);

  // =============================
  // SUBMIT HANDLER (FULLY SAFE)
  // =============================
  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!password || !confirmPassword) {
      return toast.error("Please fill all fields");
    }

    if (!is8to20 || !hasUpper || !hasNumber || !hasSpecial) {
      return toast.error("Password does not meet the required conditions");
    }

    if (password !== confirmPassword) {
      return toast.error("Passwords do not match");
    }

    // Safety: backend requires sessionToken
    if (!sessionToken) {
      toast.error("Invalid session. Please request OTP again.");
      return navigate("/signup");
    }

    // =============================
    // CALL API WITH SAFETY CHECKS
    // =============================
    const response = await dispatch(signupPassword({ password, sessionToken }));

    console.log("Set Password Response:", response);

    // When API fails -> response.error becomes TRUE
    if (response.error) {
      return toast.error(
        response.payload?.message || "Failed to set password. Try again."
      );
    }

    // Extra Safety: ensure payload exists
    if (!response.payload) {
      return toast.error("Unexpected response from server.");
    }

    if (response.payload.success === true) {
      toast.success("Password created successfully!");
      return navigate("/login");
    } else {
      return toast.error(response.payload.message || "Something went wrong");
    }
  };

  return (
    <div className={styles.signupWrapper}>
      <div className={styles.signupCard}>
        <div className={styles.signupTop}>
          <div className={styles.bannerLeft}>
            <div className={styles.product}>
              <img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRz5YxYdPUXlHor5Hdn9Y1wkpw4M59UFs0rFQ&s" alt="Phones" />
              <p>₹1499</p>
              <span>Phones</span>
            </div>
            <div className={styles.product}>
              <img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTMYtJwj-jRid9oStU0kS_WE6t4oukQPizNqA&s" alt="Laptops" />
              <p>₹39,999</p>
              <span>Laptops</span>
            </div>
            <div className={styles.product}>
              <img src="https://craftbymerlin.com/cdn/shop/files/img-4_4694e2eb-1ab6-489b-8cd6-60d1b49d8235.jpg?v=1749647723&width=1090" alt="Earphones" />
              <p>₹899</p>
              <span>Earphones</span>
            </div>
            <div className={styles.product}>
              <img src="https://kalakaarindiaa.com/cdn/shop/files/IMG_9855_b53ebfe5-1e98-4abd-bf4b-e097a3f31980.jpg?v=1731147470&width=770" alt="Covers" />
              <p>₹99</p>
              <span>Covers</span>
            </div>
          </div>

          <div className={styles.bannerRight}>
            <h2>Secure Login</h2>
            <p>Set your password</p>
          </div>
        </div>

        <div className={styles.signupContent}>
          <h3>Create your account password</h3>

          <form onSubmit={handleSubmit}>
            {/* Password */}
            <label className={styles.label}>Password</label>
            <div className={styles.phoneInput}>
              <input
                type="password"
                placeholder="Enter Password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
              />
            </div>

            {/* Confirm Password */}
            <label className={styles.label}>Confirm Password</label>
            <div className={styles.phoneInput}>
              <input
                type="password"
                placeholder="Re-enter Password"
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
              />
            </div>

            {/* Password Rules */}
            <div className={styles.rulesBox}>
              <p className={is8to20 ? styles.valid : styles.invalid}>• 8–20 characters</p>
              <p className={hasUpper ? styles.valid : styles.invalid}>• One uppercase letter (A–Z)</p>
              <p className={hasNumber ? styles.valid : styles.invalid}>• One number (0–9)</p>
              <p className={hasSpecial ? styles.valid : styles.invalid}>• One special character (!@#$%^&*)</p>
            </div>

            <button type="submit" className={styles.continueBtn}>
              Set Password
            </button>
          </form>
        </div>

      </div>
    </div>
  );
};

export default SetPassword;





// import React, { useState } from "react";
// import { useDispatch } from 'react-redux';
// import { useNavigate, useLocation } from 'react-router-dom';
// import styles from "./SetPassword.module.css";
// import { toast } from "react-hot-toast";
// import { signupPassword } from "../redux/authSlice";

// const SetPassword = () => {
//   const navigate = useNavigate();
//     const dispatch = useDispatch();
//     const location = useLocation();

//   const { sessionToken } = location.state || {};

//   const [password, setPassword] = useState("");
//   const [confirmPassword, setConfirmPassword] = useState("");

//   // Password rules
//   const is8to20 = password.length >= 8 && password.length <= 20;
//   const hasUpper = /[A-Z]/.test(password);
//   const hasNumber = /[0-9]/.test(password);
//   const hasSpecial = /[!@#$%^&*]/.test(password);

//   const handleSubmit = async (e) => {
//     e.preventDefault();

//     if (!password || !confirmPassword) {
//       toast.error("Please fill all fields");
//       return;
//     }

//     if (!is8to20 || !hasUpper || !hasNumber || !hasSpecial) {
//       toast.error("Password does not meet the required conditions");
//       return;
//     }

//     if (password !== confirmPassword) {
//       toast.error("Passwords do not match");
//       return;
//     }

//     // After successful validation
//     // toast.success("Password set successfully!");
//     const response = await dispatch(signupPassword({ password, sessionToken }))
//         console.log("response", response);
//         if (response.payload.success === true) {
//           navigate('/login');
//         }
//     navigate("/login");
//   };

//   return (
//     <div className={styles.signupWrapper}>
//       <div className={styles.signupCard}>
        
//         <div className={styles.signupTop}>
//           <div className={styles.bannerLeft}>
//             <div className={styles.product}>
//               <img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRz5YxYdPUXlHor5Hdn9Y1wkpw4M59UFs0rFQ&s" alt="Sarees" />
//               <p>₹1499</p>
//               <span>Phones</span>
//             </div>
//             <div className={styles.product}>
//               <img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTMYtJwj-jRid9oStU0kS_WE6t4oukQPizNqA&s" alt="Kurtis" />
//               <p>₹39,999</p>
//               <span>/Laptops</span>
//             </div>
//             <div className={styles.product}>
//               <img src="https://craftbymerlin.com/cdn/shop/files/img-4_4694e2eb-1ab6-489b-8cd6-60d1b49d8235.jpg?v=1749647723&width=1090" alt="Sofa" />
//               <p>₹899</p>
//               <span>Earphones</span>
//             </div>
//             <div className={styles.product}>
//               <img src="https://kalakaarindiaa.com/cdn/shop/files/IMG_9855_b53ebfe5-1e98-4abd-bf4b-e097a3f31980.jpg?v=1731147470&width=770" alt="Blazer" />
//               <p>₹99</p>
//               <span>Covers</span>
//             </div>
//           </div>

//           <div className={styles.bannerRight}>
//             <h2>Secure Login</h2>
//             <p>Set your password</p>
//           </div>
//         </div>

//         <div className={styles.signupContent}>
//           <h3>Create your account password</h3>

//           <form onSubmit={handleSubmit}>
//             {/* Password */}
//             <label className={styles.label}>Password</label>
//             <div className={styles.phoneInput}>
//               <input
//                 type="password"
//                 placeholder="Enter Password"
//                 value={password}
//                 onChange={(e) => setPassword(e.target.value)}
//               />
//             </div>

//             {/* Confirm Password */}
//             <label className={styles.label}>Confirm Password</label>
//             <div className={styles.phoneInput}>
//               <input
//                 type="password"
//                 placeholder="Re-enter Password"
//                 value={confirmPassword}
//                 onChange={(e) => setConfirmPassword(e.target.value)}
//               />
//             </div>

//             {/* Password Rules */}
//             <div className={styles.rulesBox}>
//               <p className={is8to20 ? styles.valid : styles.invalid}>
//                 • 8–20 characters
//               </p>
//               <p className={hasUpper ? styles.valid : styles.invalid}>
//                 • One uppercase letter (A–Z)
//               </p>
//               <p className={hasNumber ? styles.valid : styles.invalid}>
//                 • One number (0–9)
//               </p>
//               <p className={hasSpecial ? styles.valid : styles.invalid}>
//                 • One special character (!@#$%...)
//               </p>
//             </div>

//             <button type="submit" className={styles.continueBtn}>
//               Set Password
//             </button>
//           </form>
//         </div>

//       </div>
//     </div>
//   );
// };

// export default SetPassword;
