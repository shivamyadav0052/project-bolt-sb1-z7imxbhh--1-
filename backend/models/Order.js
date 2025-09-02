import mongoose from "mongoose";

const orderSchema = new mongoose.Schema(
  {
    shippingInfo: {
      name: String,
      email: String,
      phone: String,
      address: String,
      city: String,
      state: String,
      pincode: String,
    },

    paymentMethod: { type: String, required: true }, // razorpay | cod

    // Only needed if you later add manual card payments (not Razorpay)
    cardInfo: {
      number: String,
      expiry: String,
      cvv: String,
      name: String,
    },

    orderItems: [
      {
        id: String, // product ID
        name: String,
        image: String,
        price: Number,
        quantity: Number,
      },
    ],

    subtotal: Number,
    shipping: Number,
    tax: Number,
    total: Number,

    paymentId: { type: String }, // Razorpay payment ID
    status: { type: String, default: "Processing" }, // Processing | Paid | Shipped | Delivered | Cancelled
  },
  { timestamps: true }
);

export default mongoose.model("Order", orderSchema);
