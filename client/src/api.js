import axios from "axios";
const API=axios.create({
    baseURL:'http://localhost:4000'
})
//to attach jwt token
API.interceptors.request.use((configure)=>{
     const token =localStorage.getItem('token');
     if(token) configure.headers.Authorization =`Bear ${token}`
     return configure;
})
export default API;