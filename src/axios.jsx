import axios from "axios";

const API = axios.create({
  baseURL: "https://ecom-project-backend-production.up.railway.app/api",
});
delete API.defaults.headers.common["Authorization"];
export default API;
