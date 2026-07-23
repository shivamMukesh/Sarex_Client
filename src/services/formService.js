import api from '../api/axios'

const submitVisitEntry = async(visitEntry)=>{
    console.log("visitEntry:",visitEntry);
    try {
        const result = await api.post(`/api/visit_entry_form`, visitEntry);
        return result;
    } catch (error) {
        console.log("Error occured when submit visit entry:",error);
    }
}

const fetchVisitEntries = async(pagination, globalFilter, columnObject)=>{
    console.log("columnObject:",columnObject);
    
    try {
        const result = await api.get('/api/visit_entry_form', {
            params: {
                q: globalFilter, 
                transactionNumber: columnObject.transactionNumber,
                empName: columnObject.empName, 
                currentDateAndTime: columnObject.customerVisitDate, 
                visitType: columnObject.visitType,
                visitContactType: columnObject.visitContactType,
                customerName: columnObject.customerName,
                country: columnObject.country,
                page: pagination.pageIndex + 1, 
                limit: pagination.pageSize
            }
        })
        return result.data;
    } catch (error) {
        console.log("Error occured when get the visit entries data from server",error);
    }
}

const getSingleVEByIdToUpdate = async(id)=>{
    try {
        const result = await api.get(`/api/get_visit_entry_data_to_update/${id}`);
        return result;
    } catch (error) {
        console.log("Error fetching visit entry data to update:", error);
    }
}

const updateVisitEntryById = async(id, updateVisitEntryData)=>{
    console.log(`${id} : ${updateVisitEntryData}`);
    
    try {
        const result = await api.put(`/api/visit_entry_form/${id}`, updateVisitEntryData);
        return result; 
    } catch (error) {
        console.log("Error when update visit entry by id:",error);
    }
}

const generateTransactionNumber = async()=>{
    try{
        const result = await api.get('/api/generate_transaction_number');
        return result;
    }catch(err){
        console.log("error when generate transaction number:",err);
    }
}

export { 
    submitVisitEntry, 
    fetchVisitEntries, 
    getSingleVEByIdToUpdate, 
    updateVisitEntryById,
    generateTransactionNumber 
}
