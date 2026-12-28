import axios from "axios"

const API_URL = "https://women-safety-backend-9fin.onrender.com/"

export const checkStatus = async()=>
    {
    const result = await axios.get(API_URL);
    return result;
}

export const addResourcesToDB = (newTask) => {
    return axios.post(API_URL+"/resources", newTask);
}

export const fetchAllResources = async()=> {
    return axios.get(API_URL+"/resources");

}

export const deleteResourcesToDB = async (id) => {
    return axios.delete(API_URL + "/resources/" + id);
}

export const updateResourcesToDB = async(id, updatedTask)=> {
    return axios.patch(API_URL+"/resources/" + id, updatedTask);

}
export const findbyidResources = async(id)=> {
    return axios.get(API_URL+"/resources/" + id);

}
///resourcebyTitle
export const fetchResourcesByTitle = async (title) => {
    return axios.get(API_URL + "/resourcebyTitle" , { params: { title } });
}
