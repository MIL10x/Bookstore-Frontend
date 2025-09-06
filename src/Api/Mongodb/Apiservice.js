import { Axiosinstance } from "./Axiosapi";

export async function apiService(pathname="/",content={}){

    try{
        const config = {
            method: content?.method || "get",   
            url: pathname || "/", 
            data:content?.data          
        };
        const response = await Axiosinstance(config)
        if(response.status >= 200 && response.status < 300){
            return response
        }else {
      throw new Error(`Unexpected status code: ${response.status}`);
    }
    } catch (error) {
    console.error("API Service Error:", {
      url: pathname,
      method: content?.method,
      message: error.message,
      stack: error.stack,
      response: error.response?.data || null,
    });

    return {
      success: false,
      message: error.response?.data?.message || error.message || "Unknown error",
      status: error.response?.status || 500,
    };
  }
}