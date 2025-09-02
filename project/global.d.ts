export {};

declare global {
  interface Window {
    Razorpay: any; // 👈 tells TS about Razorpay on window
  }
}