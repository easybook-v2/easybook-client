import axios from "axios";
import { clearAccessToken, getAccessToken } from "./auth";

// 무료 서버가 잠들어 있으면 깨어나는 데 1분 이상 걸릴 수 있어, 그동안 요청을 끊지 않도록 넉넉하게 둔다.
const REQUEST_TIMEOUT_MS = 180000;

const instance = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL,
  timeout: REQUEST_TIMEOUT_MS,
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
