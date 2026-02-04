import React, { useState, useEffect } from "react";
import styles from "./OtpPage.module.css";
import { useDispatch } from "react-redux";
import { useLocation, useNavigate } from "react-router-dom";
import { verifyOtp, createAccount } from "../redux/authSlice";
import { toast } from "react-hot-toast";

const OtpPage = () => {
  const dispatch = useDispatch();
  const location = useLocation();
  const navigate = useNavigate();

  const { otpSessionId, phone, name } = location.state || {};

  
    const OtpSessionId = otpSessionId || null;
  
    useEffect(() => {
      if (!OtpSessionId) {
        toast.error("Token expired! Please resend again.");
        navigate("/signup");
      }
    }, [OtpSessionId, navigate]);

  // IMPORTANT: Use a local session state to update after resend
  const [sessionId, setSessionId] = useState(otpSessionId);
  const [timeLeft, setTimeLeft] = useState(59);
  const [otp, setOtp] = useState(["", "", "", "", "", ""]);

  // TIMER countdown
  useEffect(() => {
    if (timeLeft > 0) {
      const timer = setTimeout(() => setTimeLeft(prev => prev - 1), 1000);
      return () => clearTimeout(timer);
    }
  }, [timeLeft]);

  // OTP input box logic
  const handleOtpChange = (index, value) => {
    if (/^[0-9]?$/.test(value)) {
      const newOtp = [...otp];
      newOtp[index] = value;
      setOtp(newOtp);

      if (value && index < 5) {
        document.getElementById(`otp-${index + 1}`).focus();
      }
    }
  };

  // RESEND OTP — calls createAccount again
  const handleResend = async () => {
    if (!phone || !name) {
      toast.error("Missing user data");
      return;
    }

    setTimeLeft(59);
    setOtp(["", "", "", "", "", ""]);

    const res = await dispatch(createAccount({ name, phone }));
    console.log("Resend API =>", res);

    if (res.error) {
      toast.error(res.payload?.message || "Failed to resend OTP");
      return;
    }

    // Update new otpSessionId
    const newSessionId = res.payload?.otpSessionId;
    setSessionId(newSessionId);

    toast.success("OTP sent again!");
  };

  // VERIFY OTP
  const handleVerify = async () => {
    const enteredOtp = otp.join("");
    if (enteredOtp.length !== 6) {
      toast.error("Enter full 6-digit OTP");
      return;
    }

    const response = await dispatch(
      verifyOtp({ otpSessionId: sessionId, otp: enteredOtp })
    );

    console.log("Verify Response =>", response);

    if (response.error) {
      toast.error(response.payload?.message || "Invalid OTP");
      return;
    }

    const sessionToken = response.payload.sessionToken;
    navigate("/set-password", { state: { sessionToken } });
  };

  return (
    <div className={styles.otpWrapper}>
      <div className={styles.otpCard}>

        {/* Top Banner */}
        <div className={styles.otpTop}>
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
            <h2>Great Quality</h2>
            <p>Lowest Prices</p>
          </div>
        </div>

        {/* OTP Input Section */}
        <div className={styles.otpContent}>
          <h3>Enter the OTP sent to your number</h3>

          <div className={styles.otpInputs}>
            {otp.map((digit, index) => (
              <input
                key={index}
                id={`otp-${index}`}
                type="text"
                maxLength="1"
                value={digit}
                onChange={(e) => handleOtpChange(index, e.target.value)}
              />
            ))}
          </div>

          {/* Timer */}
          <div className={styles.timer}>
            {timeLeft > 0 ? (
              <p>Resend OTP in {timeLeft}s</p>
            ) : (
              <button className={styles.resendBtn} onClick={handleResend}>
                Resend OTP
              </button>
            )}
          </div>

          {/* Verify Button */}
          <button className={styles.verifyBtn} onClick={handleVerify}>
            Verify
          </button>

          <p className={styles.terms}>
            By continuing, you agree to Meesho’s{" "}
            <a href="/facebook">Terms & Conditions</a> and{" "}
            <a href="/facebook">Privacy Policy</a>.
          </p>
        </div>
      </div>
    </div>
  );
};

export default OtpPage;
