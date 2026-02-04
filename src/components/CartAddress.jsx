import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useLocation, useNavigate } from "react-router-dom";
import {
  addAddress,
  getAddress,
  removeAddressItem,
} from "../redux/addressSlice";

import styles from "./CartAddress.module.css";


// Add this dummy data inside AddressComponent or import from a dummy data file
const dummyAddresses = [
  {
    _id: "addr1",
    buildingName: "Spice House",
    area: "MG Road",
    city: "Bangalore",
    state: "Karnataka",
    pincode: "560001"
  },
  {
    _id: "addr2",
    buildingName: "Curry Villa",
    area: "Sector 18",
    city: "Noida",
    state: "Uttar Pradesh",
    pincode: "201301"
  },
  {
    _id: "addr3",
    buildingName: "Masala Mansion",
    area: "Marine Drive",
    city: "Mumbai",
    state: "Maharashtra",
    pincode: "400020"
  }
];


const AddressComponent = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const location = useLocation();

  // Receiving Data from Previous Page
  const { items, totalAmount } = location.state || {};
  console.log("📥 Received Items:", items);
  console.log("📥 Received Amount:", totalAmount);

  const { loading, addresses } = useSelector((state) => state.address);

  const [selectedAddress, setSelectedAddress] = useState(null);

  const [form, setForm] = useState({
    buildingName: "",
    area: "",
    city: "",
    state: "",
    pincode: "",
  });

  const [showModal, setShowModal] = useState(false);

  useEffect(() => {
    dispatch(getAddress());
  }, [dispatch]);

  // ----------------------------
  // MODAL
  // ----------------------------
  const openModal = () => setShowModal(true);

  const closeModal = () => {
    setForm({
      buildingName: "",
      area: "",
      city: "",
      state: "",
      pincode: "",
    });
    setShowModal(false);
  };

  const handleChange = (e) =>
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));

  const handleSubmit = () => {
    dispatch(addAddress(form));
    closeModal();
  };

  const handleSelect = (id) => {
    setSelectedAddress(id);
    const selected = addresses.find((a) => a._id === id);
    console.log("Selected Address:", selected);
  };

  // ----------------------------
  // CONTINUE → PASS ADDRESS ID
  // ----------------------------
  const handleContinue = () => {
    // if (!selectedAddress) {
    //   alert("❗ Please select an address!");
    //   return;
    // }

    // const selected = addresses.find((a) => a._id === selectedAddress);

    // const checkoutData = {
    //   addressId: selected._id,
    //   address: selected,   
    //   items,
    //   totalAmount,
    // };

    // console.log("📤 Sending Data to Payment Page:", checkoutData);

    navigate("/cart/payment", {
      // state: checkoutData,
    });
  };

  const addressesToShow = dummyAddresses;

  return (
    <div className={styles.container}>
      <div className={styles.headerRow}>
        <h2 className={styles.heading}>Select Delivery Address</h2>
        
        <button onClick={openModal} className={styles.btnAdd}>
          + Add New
        </button>
      </div>


      <div className={styles.listContainer}>
        {addressesToShow?.map((addr) => (
          <label key={addr._id} className={styles.addressCard}>
            <input
              type="radio"
              name="selectedAddress"
              className={styles.radio}
              checked={selectedAddress === addr._id}
              onChange={() => handleSelect(addr._id)}
            />

            <div className={styles.addressContent}>
              <p className={styles.addressTitle}>{addr.buildingName}</p>
              <p className={styles.addressSub}>
                {addr.area}, {addr.city}, {addr.state} - {addr.pincode}
              </p>
            </div>

            <div className={styles.cardButtons}>
              <button
                onClick={() => dispatch(removeAddressItem(addr._id))}
                className={styles.btnDelete}
              >
                Delete
              </button>
            </div>
          </label>
        ))}
      </div>

        <button onClick={handleContinue} className={styles.btnContinue}>
          Continue
        </button>
      {/* {addresses?.length > 0 && (
        <button onClick={handleContinue} className={styles.btnContinue}>
          Continue
        </button>
      )} */}

      {/* --------------------------------------
          ADD ADDRESS MODAL
      ---------------------------------------- */}
      {showModal && (
        <>
          <div className={styles.overlay} onClick={closeModal} />

          <div className={styles.modal}>
            <h3 className={styles.modalTitle}>Add Address</h3>

            {["buildingName", "area", "city", "state", "pincode"].map((field) => (
              <input
                key={field}
                type="text"
                name={field}
                placeholder={field.replace(/^\w/, (c) => c.toUpperCase())}
                className={styles.input}
                value={form[field]}
                onChange={handleChange}
              />
            ))}

            <button onClick={handleSubmit} className={styles.btnSubmit}>
              Save Address
            </button>

            <button onClick={closeModal} className={styles.btnCancel}>
              Cancel
            </button>
          </div>
        </>
      )}
    </div>
  );
};

export default AddressComponent;









// import React, { useEffect, useState } from "react";
// import { useDispatch, useSelector } from "react-redux";
// import { useLocation, useNavigate } from "react-router-dom";
// import {
//   addAddress,
//   getAddress,
//   removeAddressItem,
// } from "../redux/addressSlice";

// import styles from "./CartAddress.module.css";

// const AddressComponent = () => {
//   const dispatch = useDispatch();
//   const navigate = useNavigate();
//   const location = useLocation();

//   // Receiving Data from Previous Page
//   const { items, totalAmount } = location.state || {};
//   console.log("📥 Received Items:", items);
//   console.log("📥 Received Amount:", totalAmount);

//   const { loading, addresses } = useSelector((state) => state.address);

//   const [selectedAddress, setSelectedAddress] = useState(null);

//   const [form, setForm] = useState({
//     buildingName: "",
//     area: "",
//     city: "",
//     state: "",
//     pincode: "",
//   });

//   const [showModal, setShowModal] = useState(false);

//   useEffect(() => {
//     dispatch(getAddress());
//   }, []);

//   // ----------------------------
//   // MODAL
//   // ----------------------------
//   const openModal = () => setShowModal(true);

//   const closeModal = () => {
//     setForm({
//       buildingName: "",
//       area: "",
//       city: "",
//       state: "",
//       pincode: "",
//     });
//     setShowModal(false);
//   };

//   const handleChange = (e) =>
//     setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));

//   const handleSubmit = () => {
//     dispatch(addAddress(form));
//     closeModal();
//   };

//   const handleSelect = (id) => {
//     setSelectedAddress(id);
//     const selected = addresses.find((a) => a._id === id);
//     console.log("Selected Address:", selected);
//   };

//   // ----------------------------
//   // CONTINUE → PASS ADDRESS ID
//   // ----------------------------
//   const handleContinue = () => {
//   if (!selectedAddress) {
//     alert("❗ Please select an address!");
//     return;
//   }

//   const selected = addresses.find((a) => a._id === selectedAddress);

//   const checkoutData = {
//     addressId: selected._id,
//     address: selected,   // 🌟 FULL ADDRESS OBJECT
//     items,
//     totalAmount,
//   };

//   console.log("📤 Sending Data to Payment Page:", checkoutData);

//   navigate("/cart/payment", {
//     state: checkoutData,
//   });
// };


//   return (
//     <div className={styles.container}>
//       <div className={styles.headerRow}>
//         <h2 className={styles.heading}>Select Delivery Address</h2>
//         <button onClick={openModal} className={styles.btnAdd}>
//           + Add New
//         </button>
//       </div>

//       <div className={styles.listContainer}>
//         {addresses?.map((addr) => (
//           <label key={addr._id} className={styles.addressCard}>
//             <input
//               type="radio"
//               name="selectedAddress"
//               className={styles.radio}
//               checked={selectedAddress === addr._id}
//               onChange={() => handleSelect(addr._id)}
//             />

//             <div className={styles.addressContent}>
//               <p className={styles.addressTitle}>{addr.buildingName}</p>
//               <p className={styles.addressSub}>
//                 {addr.area}, {addr.city}, {addr.state} - {addr.pincode}
//               </p>
//             </div>

//             <div className={styles.cardButtons}>
//               <button
//                 onClick={() => dispatch(removeAddressItem(addr._id))}
//                 className={styles.btnDelete}
//               >
//                 Delete
//               </button>
//             </div>
//           </label>
//         ))}
//       </div>

//       {addresses?.length > 0 && (
//         <button onClick={handleContinue} className={styles.btnContinue}>
//           Continue
//         </button>
//       )}

//       {/* --------------------------------------
//           ADD ADDRESS MODAL
//       ---------------------------------------- */}
//       {showModal && (
//         <>
//           <div className={styles.overlay} onClick={closeModal} />

//           <div className={styles.modal}>
//             <h3 className={styles.modalTitle}>Add Address</h3>

//             {["buildingName", "area", "city", "state", "pincode"].map((field) => (
//               <input
//                 key={field}
//                 type="text"
//                 name={field}
//                 placeholder={field.replace(/^\w/, (c) => c.toUpperCase())}
//                 className={styles.input}
//                 value={form[field]}
//                 onChange={handleChange}
//               />
//             ))}

//             <button onClick={handleSubmit} className={styles.btnSubmit}>
//               Save Address
//             </button>

//             <button onClick={closeModal} className={styles.btnCancel}>
//               Cancel
//             </button>
//           </div>
//         </>
//       )}
//     </div>
//   );
// };

// export default AddressComponent;

