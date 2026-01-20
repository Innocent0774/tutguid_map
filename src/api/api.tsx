import axios from "axios";

const API = axios.create({
  baseURL: "https://ismabasamirenda123.loca.lt/api",
  //baseURL: "https://sihleslxm123.loca.lt",
  //baseURL: "http://localhost:2010/api",
  headers: {
    "Content-Type": "application/json",
  },
});

export default API;
