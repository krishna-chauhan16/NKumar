import { BACKEND_API_URL } from "./constant";

export const apiUrls = {
  login: `${BACKEND_API_URL}/user/login`,
  signup: `${BACKEND_API_URL}/user/signup`,
  sendOtp: `${BACKEND_API_URL}/user/forgot-password/send-otp`,
  resetPassword: `${BACKEND_API_URL}/user/forgot-password/reset`,
  posBranches: `${BACKEND_API_URL}/api/pos/branches`,
  posStocks: `${BACKEND_API_URL}/api/pos/stocks`,
  posTransfer: `${BACKEND_API_URL}/api/pos/transfer`,
  posOrders: `${BACKEND_API_URL}/api/pos/orders`,
  posLookup: `${BACKEND_API_URL}/api/pos/lookup`,
};
