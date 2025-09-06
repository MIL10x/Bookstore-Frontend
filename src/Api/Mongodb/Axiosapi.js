import axios from "axios";

export const Axiosinstance = axios.create({
    baseURL:'http://localhost:2029/users',
    headers:{
        "Content-Type":'application/json'
    }
})