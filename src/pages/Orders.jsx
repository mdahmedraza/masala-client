import React, { useEffect, useState } from "react";
import styles from "./Orders.module.css";
import { useDispatch, useSelector } from "react-redux";
import { getMyOrders } from "../redux/orderSlice";
import Topbar from "../components/Topbar";

// Dummy spices orders data
const dummyOrders = [
  {
    _id: "ORD001",
    status: "Delivered",
    date: "2025-12-01",
    totalAmount: 748,
    paymentStatus: "Paid",
    items: [
      {
        _id: "1",
        product: {
          _id: "1",
          name: "Organic Turmeric Powder 250g",
          productImage: "https://tse3.mm.bing.net/th/id/OIP.ND_okirE4qP4kGF6SvDX4QHaHa?pid=Api&P=0&h=180",
          origin: "Kerala",
          grindType: "Fine Powder"
        },
        quantity: 2
      },
      {
        _id: "2",
        product: {
          _id: "2",
          name: "Kashmiri Red Chili Powder 100g",
          productImage: "https://tse3.mm.bing.net/th/id/OIP.ND_okirE4qP4kGF6SvDX4QHaHa?pid=Api&P=0&h=180",
          origin: "Kashmir",
          heatLevel: "Hot 🔥🔥"
        },
        quantity: 1
      }
    ]
  },
  {
    _id: "ORD002",
    status: "Processing",
    date: "2025-12-03",
    totalAmount: 299,
    paymentStatus: "Paid",
    items: [
      {
        _id: "3",
        product: {
          _id: "3",
          name: "Whole Black Pepper 100g",
          productImage: "https://tse3.mm.bing.net/th/id/OIP.ND_okirE4qP4kGF6SvDX4QHaHa?pid=Api&P=0&h=180",
          origin: "Kerala",
          grindType: "Whole"
        },
        quantity: 1
      }
    ]
  }
];

const OrderHistory = () => {
  const dispatch = useDispatch();
  const { loading, orders } = useSelector((state) => state.order);

  useEffect(() => {
    dispatch(getMyOrders());
  }, [dispatch]);

  // Use dummy data if no real orders
  const orderData = orders.length > 0 ? orders : dummyOrders;

  const getStatusColor = (status) => {
    const colors = {
      'Delivered': '#10b981',
      'Processing': '#f59e0b',
      'Shipped': '#3b82f6',
      'Cancelled': '#ef4444'
    };
    return colors[status] || '#6b7280';
  };

  const formatDate = (dateStr) => {
    return new Date(dateStr).toLocaleDateString('en-IN', {
      day: 'numeric',
      month: 'short',
      year: 'numeric'
    });
  };

  const formatPrice = (amount) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR'
    }).format(amount);
  };

  if (loading) {
    return (
      <div className={styles.loading}>
        <div className={styles.spinner}>📦</div>
        <p>Loading your spice orders...</p>
      </div>
    );
  }

  return (
    <div className={styles.historyContainer}>
      
      <Topbar title="Orders" />
      <div className={styles.heroHeader}>
        <h2 className={styles.heading}>📦 My Spice Orders</h2>
        <span className={styles.orderCount}>{orderData.length} orders</span>
      </div>

      {orderData.length === 0 ? (
        <div className={styles.emptyState}>
          <div className={styles.emptyIcon}>🌶️</div>
          <h3>No orders yet</h3>
          <p>Your spice orders will appear here once you make a purchase!</p>
          <button className={styles.shopBtn}>Shop Fresh Spices</button>
        </div>
      ) : (
        <div className={styles.ordersList}>
          {orderData.map((order) => (
            <div className={styles.orderCard} key={order._id}>
              <div className={styles.orderHeader}>
                <div className={styles.orderInfo}>
                  <span className={styles.orderId}>#{order._id}</span>
                  <span className={styles.orderDate}>
                    {formatDate(order.date || '2025-12-01')}
                  </span>
                </div>
                <div className={styles.statusContainer}>
                  <span className={styles.statusLabel}>Status:</span>
                  <span 
                    className={styles.status} 
                    style={{ '--status-color': getStatusColor(order.status) }}
                  >
                    {order.status}
                  </span>
                </div>
              </div>

              <div className={styles.orderItems}>
                {order.items.map((item) => (
                  <div className={styles.item} key={item._id}>
                    <div className={styles.productImageWrapper}>
                      <img
                        src={item.product.productImage || item.product.images?.[0]}
                        alt={item.product.name}
                        className={styles.productImg}
                      />
                      {item.product.origin && (
                        <span className={styles.originBadge}>
                          {item.product.origin}
                        </span>
                      )}
                    </div>

                    <div className={styles.productDetails}>
                      <p className={styles.productName}>{item.product.name}</p>
                      {item.product.grindType && (
                        <span className={styles.grindTag}>{item.product.grindType}</span>
                      )}
                      {item.product.heatLevel && (
                        <span className={styles.heatTag}>{item.product.heatLevel}</span>
                      )}
                      <p className={styles.qty}>Qty: {item.quantity}</p>
                    </div>
                  </div>
                ))}
              </div>

              <div className={styles.bottomRow}>
                <div className={styles.total}>
                  <strong>Total:</strong> {formatPrice(order.totalAmount)}
                </div>
                <div className={styles.payment}>
                  <strong>Payment:</strong> 
                  <span className={styles.paymentStatus}>
                    {order.paymentStatus}
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default OrderHistory;








// import React, { useEffect } from "react";
// import styles from "./Orders.module.css";
// import { useDispatch, useSelector } from "react-redux";
// import { getMyOrders } from "../redux/orderSlice";

// const OrderHistory = () => {
//   const dispatch = useDispatch();
//   const { loading, orders } = useSelector((state) => state.order);

//   useEffect(() => {
//     dispatch(getMyOrders());
//   }, [dispatch]);

//   if (loading) {
//     return <p className={styles.loading}>Loading orders...</p>;
//   }

//   if (orders.length === 0) {
//     return <p className={styles.noOrder}>No orders found.</p>;
//   }

//   return (
//     <div className={styles.historyContainer}>
//       <h2 className={styles.heading}>My Orders</h2>

//       {orders.map((order) => (
//         <div className={styles.orderCard} key={order._id}>
//           <div className={styles.orderHeader}>
//             <p>
//               <strong>Order ID:</strong> {order._id}
//             </p>
//             <p className={styles.status}>
//               Status: <span>{order.status}</span>
//             </p>
//           </div>

//           <div className={styles.orderItems}>
//             {order.items.map((item) => (
//               <div className={styles.item} key={item._id}>
//                 <img
//                   src={item.product.productImage}
//                   alt="product"
//                   className={styles.productImg}
//                 />

//                 <div>
//                   <p className={styles.productName}>{item.product.name}</p>
//                   <p className={styles.qty}>Qty: {item.quantity}</p>
//                 </div>
//               </div>
//             ))}
//           </div>

//           <div className={styles.bottomRow}>
//             <p>
//               <strong>Amount:</strong> ₹{order.totalAmount}
//             </p>
//             <p>
//               <strong>Payment:</strong> {order.paymentStatus}
//             </p>
//           </div>
//         </div>
//       ))}
//     </div>
//   );
// };

// export default OrderHistory;
