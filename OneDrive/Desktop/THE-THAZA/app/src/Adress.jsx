import React, { useState } from "react";
import { startPayment } from "./Razorpay";
import Cartnavbar from "./Components/Cartnavbar";
// import Homefooter from './Components/Homefooter'
const Address = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    houseNo: "",
    street: "",
    city: "",
    district: "",
    state: "",
    pin: "",
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({
      ...formData,
      [name]: value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const res = await fetch("http://localhost:5000/api/address", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(formData),
      });

      const data = await res.json();

      if (data.success) {
        console.log("Address saved:", data.data);
        alert("Address saved successfully!");
      } else {
        alert("Failed to save address");
      }
    } catch (error) {
      console.error(error);
      alert("Server error");
    }
  };

  return (
    <>
    <Cartnavbar/>
    <div style={styles.container}>
      <h2>Address Form</h2>

      <form onSubmit={handleSubmit} style={styles.form}>
        <input name="name" placeholder="Name" value={formData.name} onChange={handleChange} required />
        <input name="email" type="email" placeholder="Email" value={formData.email} onChange={handleChange} required />
        <input name="phone" type="tel" placeholder="Phone Number" value={formData.phone} onChange={handleChange} required />

        <input name="houseNo" placeholder="House No" value={formData.houseNo} onChange={handleChange} />
        <input name="street" placeholder="Street" value={formData.street} onChange={handleChange} />
        <input name="city" placeholder="City" value={formData.city} onChange={handleChange} />
        <input name="district" placeholder="District" value={formData.district} onChange={handleChange} />
        <input name="state" placeholder="State" value={formData.state} onChange={handleChange} />
        <input name="pin" placeholder="PIN Code" value={formData.pin} onChange={handleChange} />

        <button type="submit" onClick={() => startPayment()}>
          Submit & pay
        </button>
      </form>
    </div>
    {/* <Homefooter/> */}
    </>
  );
};

const styles = {
  container: {
    maxWidth: "400px",
    margin: "40px auto",
    padding: "20px",
    border: "1px solid #ccc",
    borderRadius: "8px",
  },
  form: {
    display: "flex",
    flexDirection: "column",
    gap: "10px",
  },
};

export default Address;
