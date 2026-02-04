import React, { useState } from "react";
import styles from "./Cart.module.css";

import BuyDetail from '../components/BuyDetail';
import BuyPayment from "../components/BuyPayment";
import Topbar from "../components/Topbar";

const Cart = () => {
  const [currentStep, setCurrentStep] = useState(1);

  const steps = [
    { id: 1, label: "Review" },
    { id: 2, label: "Payment" },
  ];

  // Handlers to move between steps
  const goNext = () => setCurrentStep((prev) => Math.min(prev + 1, 4));
  const goBack = () => setCurrentStep((prev) => Math.max(prev - 1, 1));

  return (
    <div className={styles.checkoutContainer}>
      <Topbar title="Buy" />
      {/* Progress Bar */}
      <div className={styles.progressContainer}>
        {steps.map((step, index) => (
          <div
            key={step.id}
            className={`${styles.step} ${
              currentStep === step.id
                ? styles.active
                : currentStep > step.id
                ? styles.completed
                : ""
            }`}
          >
            <div className={styles.circle}>{step.id}</div>
            <span className={styles.label}>{step.label}</span>
            {index < steps.length - 1 && <div className={styles.line}></div>}
          </div>
        ))}
      </div>

      {/* Step Content */}
      <div className={styles.contentArea}>
        {currentStep === 1 && (
          <BuyDetail goNext={goNext} goBack={goBack} />
        )}
        {currentStep === 2 && (
          <BuyPayment goNext={goNext} goBack={goBack} />
        )}
      </div>
    </div>
  );
};

export default Cart;
