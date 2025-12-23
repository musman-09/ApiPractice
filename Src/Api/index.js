import axios from 'axios';
import endpoints from './endpoints';


const api = axios.create({
    baseURL: 'https://abl-backend-dummy.vercel.app/api/',
    timeout: 4000,
});



const get = (endpoints , params) => {    

    return api.get(endpoints , {params : params || undefined})
};



export { get };
