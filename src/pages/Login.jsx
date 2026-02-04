import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import styles from "./Login.module.css";
import { toast } from "react-hot-toast";
import { useDispatch } from "react-redux";
import { login } from "../redux/authSlice";

const SigninPage = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const [phone, setPhone] = useState("");
  const [password, setPassword] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();

    // ==========================
    // BASIC VALIDATIONS
    // ==========================
    if (!phone || !password) {
      return toast.error("Please fill all fields");
    }

    if (!/^\d{10}$/.test(phone)) {
      return toast.error("Invalid phone number");
    }

    // ==========================
    // API CALL
    // ==========================
    const res = await dispatch(login({ phone, password }));

    console.log("Login Response:", res);

    // ==========================
    // HANDLE FAILURES SAFELY
    // ==========================
    if (res.error) {
      // backend error message OR fallback
      return toast.error(
        res.payload?.message || "Invalid credentials. Please try again."
      );
    }

    // extra safety
    if (!res.payload) {
      return toast.error("Unexpected server response.");
    }

    // ==========================
    // SUCCESS
    // ==========================
    if (res.payload.success === true) {
      toast.success("Login successful!");
      return navigate("/");
    } else {
      return toast.error(res.payload.message || "Login failed");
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
              <img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTMYtJwj-jRid9oStU0kS_WE6t4oukQPizNqA&s" alt="Laptop" />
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
            <h2>Great Quality</h2>
            <p>Lowest prices</p>
          </div>
        </div>

        <div className={styles.signupContent}>
          <h3>Sign In to view your profile</h3>

          <form onSubmit={handleSubmit}>
            <label className={styles.label}>Phone</label>
            <div className={styles.phoneInput}>
              <span className={styles.countryCode}>IN +91</span>
              <input
                type="text"
                placeholder="Phone Number"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
              />
            </div>

            <label className={styles.label}>Password</label>
            <div className={styles.phoneInput}>
              <input
                type="password"
                placeholder="Your Password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
              />
            </div>

            <button type="submit" className={styles.continueBtn}>
              Continue
            </button>
          </form>

          <p className={styles.loginLink}>
            Don’t have an account?{" "}
            <span onClick={() => navigate("/signup")} style={{ cursor: "pointer" }}>
              Signup
            </span>
          </p>

          <p className={styles.terms}>
            By continuing, you agree to Terms & Conditions and Privacy Policy.
          </p>
        </div>
      </div>
    </div>
  );
};

export default SigninPage;



// import React, { useState } from "react";
// import { Link, useNavigate } from "react-router-dom";
// import styles from "./Login.module.css";
// import { toast } from "react-hot-toast";
// import { useDispatch } from "react-redux";
// import { login } from "../redux/authSlice";

// const SigninPage = () => {
//   const dispatch = useDispatch();
//   const navigate = useNavigate();

//   const [phone, setPhone] = useState("");
//   const [password, setPassword] = useState("");

//   const handleSubmit = async (e) => {
//     e.preventDefault();
//       if (
//       !phone ||
//       !password
//     ) {
//       toast.error("Please fill all the fields");
//       return;
//     }
//     if (!phone.match(/^\d{10}$/)) {
//       toast.error("Invalid phone number");
//       return;
//     }

//     console.log("form value", { phone, password})

//     const res = await dispatch(login(
//       {
//         phone,
//         password
//       }
//     ));
//     if (res.payload.success) navigate("/");
//   }
  
//   return (
//     <div className={styles.signupWrapper}>
//       <div className={styles.signupCard}>
//         {/* Top banner */}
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
//             <h2>Great Quality</h2>
//             <p>Lowest prices</p>
//           </div>
//         </div>

//         {/* Signup form */}
//         <div className={styles.signupContent}>
//           <h3>Sign In to view your profile</h3>
//           <form onSubmit={handleSubmit}>
//           <label className={styles.label}>Phone</label>
//             <div className={styles.phoneInput}>
//               <span className={styles.countryCode}>IN +91</span>
//               <input
//                 type="text"
//                 placeholder="Phone Number"
//                 value={phone}
//                 onChange={(e) => setPhone(e.target.value)}
//               />
//             </div>

//             <label className={styles.label}>Password</label>
//             <div className={styles.phoneInput}>
//               <input
//                 type="text"
//                 placeholder="Your Password"
//                 value={password}
//                 onChange={(e) => setPassword(e.target.value)}
//               />
//             </div>


//           <button type="submit" className={styles.continueBtn}>Continue</button>
//           </form>

//           <p className={styles.loginLink}>
//             Don't Have an account? <a onClick={() => navigate('/signup')}>Signup</a>
//           </p>

//           <p className={styles.terms}>
//             By continuing, you agree to Meesho’s{" "}
//             <a href="/facebook">Terms & Conditions</a> and{" "}
//             <a href="/facebook">Privacy Policy</a>.
//           </p>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default SigninPage;