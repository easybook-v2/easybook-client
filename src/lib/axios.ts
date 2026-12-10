import axios from "axios";
import { clearAccessToken, getAccessToken } from "./auth";

const instance = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL,
  timeout: 60000,
});

// 로그인했다면 모든 요청에 토큰을 실어 보낸다
instance.interceptors.request.use((config) => {
  const token = getAccessToken();
  if (token) config.headers.set("Authorization", `Bearer ${token}`);
  return config;
});

// 토큰을 보냈는데 401 이면 만료되었거나 잘못된 토큰이다. 지워서 로그아웃 상태로 돌린다.
instance.interceptors.response.use(
  (response) => response,
  (error: unknown) => {
    if (
      axios.isAxiosError(error) &&
      error.response?.status === 401 &&
      error.config?.headers?.has("Authorization")
    ) {
      clearAccessToken();
    }
    return Promise.reject(error);
  },
);

export default instance;
