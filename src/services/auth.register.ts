import axios from "axios";
import { USER_REGISTER_API } from "@/constants/api";

export const registerUser = async (data: any) => {
  return axios.post(USER_REGISTER_API, data);
};
