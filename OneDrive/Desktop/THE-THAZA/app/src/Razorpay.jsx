// import { useNavigate } from "react-router-dom";
export const startPayment = async (amount,navigate) => {
  // const navigate=useNavigate;

  const res = await fetch("http://localhost:5300/api/payment/create-order", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ amount })
  });

  const order = await res.json();

  const options = {
    key: "rzp_test_S9baBvzh8LkRPZ",
    amount: order.amount,
    currency: "INR",
    name: "D-THAZA",
    description: "Cart Payment",
    order_id: order.id,

    handler: function (response) {
      
      fetch("http://localhost:5000/api/payment/verify-payment", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(response)
      }).then(res=>res.json()).then(data=>{
        if(data.success){
          navigate("/Orders");
        }else{
          alert("payment failed")
        }
      });
    }
  };

  const rzp = new window.Razorpay(options);
  rzp.open();
};
