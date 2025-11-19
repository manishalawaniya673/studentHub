import React from 'react'
import { useEffect, useState } from "react"
import { ToastContainer, toast } from 'react-toastify';
import Student from './Student'
import base_url from '../api/bootapi'

import axios from'axios'


const AllStudent = ()=>{

    useEffect(()=>{
        document.title="All Student";
    },[]);

    //function to call server
    const getAllStudentsFromServer= ()=>{
        console.log("fetching courses")
        axios.get(`${base_url}/students`).then(
            (response)=>{
                //sucess
                //console.log(response);
                console.log(response.data);
                toast.success("courses has been loaded",{
                    position:'bottom-center',
                })
                setDetails(response.data);

            })
            .catch ((error)=>{
                console.log(error);
                toast.error("something went wrong",{
                    position:'bottom-center'
                })
            })
        
    }
    //loading data from server
     useEffect(()=>{
        getAllStudentsFromServer();
    },[]);

    const [details,setDetails]=useState([])

    const removeStudentById = (id)=>{
        setDetails(details.filter((c)=>c.id != id));
    }
    return(
        <div>
            <h1>All Student Detail</h1>
            <p>List of all student</p>
            {
                details.length>0 ? details.map((item)=>
                    <Student student={item} update={removeStudentById}/>
                ) : "no student"
            }
         
        
         </div>
   );
}
export default AllStudent;