import axios from "axios";
const API_url ="http://localhost:8080";
export const getAbout = () => {
    return axios.get(`${API_URL}/about`);
    };