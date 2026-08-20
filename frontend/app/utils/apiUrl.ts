import { BACKEND_API_URL } from "./constant";

export const apiUrls = {
  login: `${BACKEND_API_URL}/user/login`,
  signup: `${BACKEND_API_URL}/user/signup`,
  sendOtp: `${BACKEND_API_URL}/user/forgot-password/send-otp`,
  resetPassword: `${BACKEND_API_URL}/user/forgot-password/reset`,
};
