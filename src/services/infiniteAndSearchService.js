import api from '../api/axios';

export const fetchCustomerCode = async(search, page, limit, empCode)=>{
    try {
        console.log("fetchCustomerCode api is called");
        const result = await api.get(`/api/getcustomer`,{
            params: {
                q: search,
                page: page,
                limit: limit,
                empCode: empCode
            }
        })
        return result.data;
    } catch (error) {
        console.log("Error occured when get customer data:",error);
    }
}

export const fetchContactPerson = async(custCode, q)=>{
    console.log("custCode:",custCode);
    console.log("q:", q);
    
    try {
        const result = await api.get('/api/get_customer_person',{
            params: {
                custCode: custCode,
                q: q
            }
        })
        return result.data;
    } catch (error) {
        console.log("Error occured when fetch contact person:",error);
    }
} 

export const checkExactCustomerName = async(empCode, value)=>{
    try {
        const result = await api.get(`/api/check_exact_customer_name`,{
            params: {
                empCode: empCode,
                q: value
            }
        })
        return result.data;
    } catch (error) {
        console.log("Error occured when check exact customer name:",error);     
    }
}

export const checkExactCustomerPerson = async(value)=>{
    try {
        const result = await api.get(`/api/check_exact_customer_person`,{
            params: {
                q: value
            }
        })
        return result.data;
    } catch (error) {
        console.log("Error occured when check exact customer person:",error);     
    }
}
 
