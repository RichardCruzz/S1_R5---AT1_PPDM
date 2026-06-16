import axios from "axios";

const api = axios.create({
    baseURL:'http://10.87.169.130:8081'
});

export default api;