import axios from "axios";

const displineServices = axios.create({
  baseURL: "http://localhost:8031/cbc/v1/disciplines",
});
  
const vehicleServices = axios.create({
  baseURL: "http://localhost:8032/cbc/v1/vehicles",
});
  
export {displineServices, vehicleServices}