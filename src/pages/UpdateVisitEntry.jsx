import React, { useState, useMemo, useEffect } from 'react'
import { MaterialReactTable, useMaterialReactTable } from 'material-react-table'
// import { MaterialReactTable } from 'material-react-table';

import Header from '../components/layouts/Header'
import { useNavigate } from 'react-router-dom'
import { Auth } from '../services/authService'
import { fetchVisitEntries } from '../services/formService'
import axios from 'axios'
import Button from '../components/Button/Button'
import { MdEdit } from "react-icons/md";


function UpdateVisitEntry() {
    const navigate = useNavigate();
    const [ visitEntries, setVisitEntries ] = useState([]);
    const [ pagination, setPagination ] = useState({
        pageIndex: 0,
        pageSize: 5,
    })
    const [ globalFilter, setGlobalFilter ] = useState('');
    const [ columnFilter, setColumnFilters ] = useState([]);
    const [ rowCount, setRowCount ] = useState(0);
    useEffect(()=>{
        console.log("first");
        const isAuth = Auth();
        isAuth.then((res)=>{
            if(!res.isAuthenticated){
                navigate('/login')
            }
        }).catch((err)=>{
            console.log("Error in update visit entry component:",err);
            navigate('/login')
        })
    },[])
    useEffect(()=>{
        console.log("second");
        console.log("columnFilter:",columnFilter);
        const columnObject = getColumnFilterObj();
        const getVisitEntriesData = fetchVisitEntries(pagination, globalFilter, columnObject);
        getVisitEntriesData.then((res)=>{
            console.log("daa:",res);
            setVisitEntries(res.data);
            setRowCount(res.totalRecords);
        }).catch((err)=>{
            console.log("Error occured when fetch visit entry data based on pagination:",err);
        })
    },[pagination, globalFilter, columnFilter])
    function getColumnFilterObj(){
        const obj = {};
        columnFilter.forEach(item=>{
            obj[item.id] = item.value
        });
        return obj;
    }
    console.log("visitEntries:",visitEntries);
    const columns = useMemo(()=>[
        { accessorKey: 'transactionNumber', header: "Transaction Number"},
        { accessorKey: 'empName', header: "Employee Name"},
        { accessorKey: 'visitType', header: "Visit Type"},
        { accessorKey: 'visitContactType', header: "Visit Contact Type"},
        { accessorKey: 'customerName', header: "Customer Name"},
        { accessorKey: 'country', header: "Country"},
        { accessorKey: 'customerVisitDate', header: "Current Visit Date"},
        
    ],[]) 
    // const table = useMaterialReactTable({
    //     columns,
    //     data: visitEntries
    // })
    function navigateToVisitEntry(){
        navigate('/visit_entry');
    }
    function handleAction(rowDate){
        console.log("rowDate:",rowDate);
        navigate('/visit_entry', {
            state: { visitEntryData: rowDate }
        })
    }
    return (
        <div className='w-full font-poppins flex flex-col justify-center items-center'>
            <div className='w-10/12 '>
                <Header heading="Review all visit entry records" value="Add New Visit Entry" handleFunction={navigateToVisitEntry}/>
            </div>
            <div className='w-10/12'>
                <MaterialReactTable 
                    columns={columns} 
                    data={visitEntries}
                    manualPagination
                    manualFiltering
                    enableGlobalFilter
                    rowCount={rowCount}
                    state={{
                        pagination,
                        globalFilter,
                        columnFilter
                    }}
                    initialState={{
                        showColumnFilters: true
                    }}
                    onPaginationChange={setPagination}
                    onGlobalFilterChange={setGlobalFilter}
                    onColumnFiltersChange={setColumnFilters}
                    enableColumnFilters
                    enableRowActions
                    renderRowActions={({ row })=>(
                        <button 
                            size="small"
                            onClick={()=>handleAction(row.original)}
                            className='cursor-pointer text-primary'
                        >
                        <span><MdEdit /></span>
                        </button>
                    )}
                />
            </div>
        </div>
    )
}

export default UpdateVisitEntry

