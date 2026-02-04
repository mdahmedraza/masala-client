import React, { useEffect, useState } from "react";
import styles from "./CartProductDetails.module.css";
import { useDispatch, useSelector } from "react-redux";
import { getCart, removeCartItem } from "../redux/cartSlice";
import { useNavigate } from "react-router-dom";



// Add this at the top of CartPage component (after imports)
const dummyCart = [
  {
    product: {
      _id: "1",
      title: "Organic Turmeric Powder 250g",
      price: 149,
      images: ["https://tse3.mm.bing.net/th/id/OIP.ND_okirE4qP4kGF6SvDX4QHaHa?pid=Api&P=0&h=180"],
      origin: "Kerala",
      grindType: "Fine Powder"
    }
  },
  {
    product: {
      _id: "2", 
      title: "Kashmiri Red Chili Powder 100g",
      price: 199,
      images: ["https://tse3.mm.bing.net/th/id/OIP.ND_okirE4qP4kGF6SvDX4QHaHa?pid=Api&P=0&h=180"],
      origin: "Kashmir",
      heatLevel: "Hot 🔥🔥🔥"
    }
  },
  {
    product: {
      _id: "3",
      title: "Whole Black Pepper 500g",
      price: 299,
      images: ["https://tse3.mm.bing.net/th/id/OIP.ND_okirE4qP4kGF6SvDX4QHaHa?pid=Api&P=0&h=180"],
      origin: "Kerala", 
      grindType: "Whole"
    }
  },
  {
    product: {
      _id: "4",
      title: "Garam Masala Blend 100g",
      price: 179,
      images: ["https://tse3.mm.bing.net/th/id/OIP.ND_okirE4qP4kGF6SvDX4QHaHa?pid=Api&P=0&h=180"],
      origin: "Rajasthan",
      grindType: "Powder"
    }
  }
];


const CartPage = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const { cart, loading } = useSelector((state) => state.cart);

  // Local state for quantity management
  const [cartItems, setCartItems] = useState([]);

  useEffect(() => {
    dispatch(getCart());
  }, [dispatch]);

  // Sync redux cart to local
  // useEffect(() => {
  //   if (cart.length > 0) {
  //     const formatted = cart.map((item) => ({
  //       productId: item.product._id,
  //       title: item.product.title,
  //       price: item.product.price,
  //       quantity: 1,
  //       images: item.product.images,
  //     }));
  //     setCartItems(formatted);
  //   }
  // }, [cart]);


  // Replace the cart sync useEffect with this for dummy data
useEffect(() => {
  // Use dummy data if no real cart
  if (cart.length === 0) {
    const formatted = dummyCart.map((item) => ({
      productId: item.product._id,
      title: item.product.title,
      price: item.product.price,
      quantity: 2, // Start with quantity 2 for demo
      images: item.product.images,
    }));
    setCartItems(formatted);
  } else {
    // Real cart logic (existing code)
    const formatted = cart.map((item) => ({
      productId: item.product._id,
      title: item.product.title,
      price: item.product.price,
      quantity: 1,
      images: item.product.images,
    }));
    setCartItems(formatted);
  }
}, [cart]);


  const increaseQty = (id) => {
    setCartItems((prev) =>
      prev.map((i) =>
        i.productId === id ? { ...i, quantity: i.quantity + 1 } : i
      )
    );
  };

  const decreaseQty = (id) => {
    setCartItems((prev) =>
      prev.map((i) =>
        i.productId === id && i.quantity > 1
          ? { ...i, quantity: i.quantity - 1 }
          : i
      )
    );
  };

  const handleRemove = (id) => {
    dispatch(removeCartItem(id));
    setCartItems((prev) => prev.filter((i) => i.productId !== id));
  };

  const subtotal = cartItems.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );

  const totalAmount = subtotal; // Delivery is free

  const handleCheckout = () => {
    if (cartItems.length === 0) {
      alert("Your cart is empty!");
      return;
    }

    if (totalAmount <= 0) {
      alert("Invalid total amount!");
      return;
    }

    const checkoutData = {
      items: cartItems,
      totalAmount,
    };

    console.log("📦 Sending Data to next page:", checkoutData);

    navigate("/cart/address", {
      state: checkoutData,
    });
  };

  if (loading) return <div className={styles.loading}>Loading...</div>;

  return (
    <div className={styles.cartWrapper}>
      {/* LEFT SIDE CART ITEMS */}
      <div className={styles.left}>
        <h2 className={styles.heading}>🛒 Spice Cart</h2>

        {cartItems.length === 0 ? (
          <div className={styles.empty}>Your cart is empty 🛒</div>
        ) : (
          <div className={styles.grid}>
            {cartItems.map((item) => (
              <div className={styles.card} key={item.productId}>
                <img
                  src={item.images?.[0] || ""}
                  alt={item.title}
                  className={styles.img}
                />

                <div className={styles.cardDetails}>
                  <h3 className={styles.title}>{item.title}</h3>
                  <p className={styles.price}>₹{item.price}</p>

                  {/* QUANTITY CONTROLS */}
                  <div className={styles.qtyBox}>
                    <button
                      className={styles.qtyBtn}
                      onClick={() => decreaseQty(item.productId)}
                    >
                      -
                    </button>

                    <span className={styles.qty}>{item.quantity}</span>

                    <button
                      className={styles.qtyBtn}
                      onClick={() => increaseQty(item.productId)}
                    >
                      +
                    </button>
                  </div>

                  <p className={styles.subtotal}>
                    Subtotal: ₹{item.price * item.quantity}
                  </p>

                  <button
                    className={styles.removeBtn}
                    onClick={() => handleRemove(item.productId)}
                  >
                    Remove
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* RIGHT SIDE SUMMARY */}
      <div className={styles.right}>
        <div className={styles.summaryBox}>
          <h3 className={styles.summaryTitle}>Price Summary</h3>

          <div className={styles.lineItem}>
            <span>Total Items</span>
            <span>{cartItems.length}</span>
          </div>

          <div className={styles.lineItem}>
            <span>Subtotal</span>
            <span>₹{subtotal}</span>
          </div>

          <div className={styles.lineItem}>
            <span>Delivery</span>
            <span>Free</span>
          </div>

          <hr className={styles.divider} />

          <div className={styles.totalRow}>
            <span>Total Amount</span>
            <span className={styles.total}>₹{totalAmount}</span>
          </div>

          <button className={styles.checkoutBtn} onClick={handleCheckout}>
            Proceed to Checkout
          </button>
        </div>
      </div>
    </div>
  );
};

export default CartPage;












// import React, { useEffect, useState } from "react";
// import styles from "./CartProductDetails.module.css";
// import { useDispatch, useSelector } from "react-redux";
// import { getCart, removeCartItem } from "../redux/cartSlice";
// import { useNavigate } from "react-router-dom";

// const CartPage = () => {
//   const dispatch = useDispatch();
//   const navigate = useNavigate();

//   const { cart, loading } = useSelector((state) => state.cart);

//   // Maintain local quantity state
//   const [cartItems, setCartItems] = useState([]);

//   useEffect(() => {
//     dispatch(getCart());
//   }, [dispatch]);

//   // Sync redux cart → local cart items
//   useEffect(() => {
//     if (cart.length > 0) {
//       const formatted = cart.map((item) => ({
//         productId: item.product._id,
//         title: item.product.title,
//         price: item.product.price,
//         quantity: 1,
//       }));
//       setCartItems(formatted);
//     }
//   }, [cart]);

//   const increaseQty = (id) => {
//     setCartItems((prev) =>
//       prev.map((i) =>
//         i.productId === id ? { ...i, quantity: i.quantity + 1 } : i
//       )
//     );
//   };

//   const decreaseQty = (id) => {
//     setCartItems((prev) =>
//       prev.map((i) =>
//         i.productId === id && i.quantity > 1
//           ? { ...i, quantity: i.quantity - 1 }
//           : i
//       )
//     );
//   };

//   const handleRemove = (id) => {
//     dispatch(removeCartItem(id));
//     setCartItems((prev) => prev.filter((i) => i.productId !== id));
//   };

//   const subtotal = cartItems.reduce(
//     (sum, item) => sum + item.price * item.quantity,
//     0
//   );

//   const totalAmount = subtotal; // Delivery Free

//   const handleCheckout = () => {
//     if (cartItems.length === 0) {
//       alert("Your cart is empty!");
//       return;
//     }

//     if (totalAmount <= 0) {
//       alert("Invalid total amount!");
//       return;
//     }

//     const checkoutData = {
//       items: cartItems,
//       totalAmount,
//     };

//     console.log("📦 Sending Data to next page:", checkoutData);

//     navigate("/cart/address", {
//       state: checkoutData,
//     });
//   };

//   if (loading) return <div className={styles.loading}>Loading...</div>;

//   return (
//     <div className={styles.cartWrapper}>
//       {/* LEFT SIDE CART ITEMS */}
//       <div className={styles.left}>
//         <h2 className={styles.heading}>Shopping Cart</h2>

//         {cartItems.length === 0 ? (
//           <div className={styles.empty}>Your cart is empty 🛒</div>
//         ) : (
//           <div className={styles.grid}>
//             {cartItems.map((item) => (
//               <div className={styles.card} key={item.productId}>
//                 <img
//                   src={
//                     cart.find((c) => c.product._id === item.productId).product
//                       .images[0]
//                   }
//                   alt={item.title}
//                   className={styles.img}
//                 />

//                 <div className={styles.cardDetails}>
//                   <h3 className={styles.title}>{item.title}</h3>
//                   <p className={styles.price}>₹{item.price}</p>

//                   {/* QUANTITY CONTROLS */}
//                   <div className={styles.qtyBox}>
//                     <button
//                       className={styles.qtyBtn}
//                       onClick={() => decreaseQty(item.productId)}
//                     >
//                       -
//                     </button>

//                     <span className={styles.qty}>{item.quantity}</span>

//                     <button
//                       className={styles.qtyBtn}
//                       onClick={() => increaseQty(item.productId)}
//                     >
//                       +
//                     </button>
//                   </div>

//                   <p className={styles.subtotal}>
//                     Subtotal: ₹{item.price * item.quantity}
//                   </p>

//                   <button
//                     className={styles.removeBtn}
//                     onClick={() => handleRemove(item.productId)}
//                   >
//                     Remove
//                   </button>
//                 </div>
//               </div>
//             ))}
//           </div>
//         )}
//       </div>

//       {/* RIGHT SIDE SUMMARY */}
//       <div className={styles.right}>
//         <div className={styles.summaryBox}>
//           <h3 className={styles.summaryTitle}>Price Summary</h3>

//           <div className={styles.lineItem}>
//             <span>Total Items</span>
//             <span>{cartItems.length}</span>
//           </div>

//           <div className={styles.lineItem}>
//             <span>Subtotal</span>
//             <span>₹{subtotal}</span>
//           </div>

//           <div className={styles.lineItem}>
//             <span>Delivery</span>
//             <span>Free</span>
//           </div>

//           <hr className={styles.divider} />

//           <div className={styles.totalRow}>
//             <span>Total Amount</span>
//             <span className={styles.total}>₹{totalAmount}</span>
//           </div>

//           <button className={styles.checkoutBtn} onClick={handleCheckout}>
//             Proceed to Checkout
//           </button>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default CartPage;

