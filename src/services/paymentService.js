import api from "../api/axios";

export const createPayment = async (paymentData) => {
  const res = await api.post("/payments", paymentData);
  return res.data;
};

export const getAllPayments = async () => {
  const res = await api.get("/payments");
  return res.data;
};