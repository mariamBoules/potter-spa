import axios from "axios";

const baseURL = axios.create({
  baseURL: "https://potterapi-fedeperin.vercel.app/en",
});

export default baseURL;
