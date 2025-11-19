import axios from "axios";
import { Fragment, useEffect, useState } from "react"
import React  from 'react'
import { Form,FormGroup, Input , Label,Container,Button} from "reactstrap"
import base_url from "../api/bootapi";
import { ToastContainer, toast } from 'react-toastify';
import { useLocation } from "react-router-dom";
import { useParams } from "react-router-dom";


const AddStudent = ()=>{
    useEffect(()=>{
            document.title="Add Student details";
        },[]);

        const { id } = useParams();
        

        const [detail,setDetail]=useState({
          id:"",
          name:"",
          phone:"",
          location:""
        })

         // Fetch & Auto-fill data if ID exists
  useEffect(() => {
    if (id) {
      axios.get(`${base_url}/students/${id}`).then((res) => {
        setDetail(res.data); // Auto-fill entire form
      });
    }
  }, [id]);

        const handleForm= (e)=>{
            console.log(detail);
            
            if (id) {
    // UPDATE Course
    axios.put(`${base_url}/students`, detail)
      .then(() => {
        alert("Course Updated Successfully");
      })
      .catch(err => console.log(err));
  } 
  else {
   postDatatoServer(detail); //add mode

  }
            e.preventDefault();
    
  }
 
 


// creating function to post data to server
const postDatatoServer = (data)=>{
  axios.post(`${base_url}/students`,data).then(
    (response)=>{
            //sucess
            console.log(response);
            console.log("success");
            toast.success("Student is added");
    
          })
          .catch ((error)=>{
              console.log(error);
            console.log("error");
            toast.error("student is not added");
                })

}

return(

<Fragment>
<h1 className="text-center my-3">Fill Students Detail</h1>
<Form onSubmit={handleForm}>
    <FormGroup>
         <Label for="userId">Student Id</Label>
          <Input type="text" name="UserId" id="userId" placeholder="Enter ID"
          value={detail.id}
          onChange={(e)=>
          {setDetail({...detail,id:e.target.value});
        }} />
    </FormGroup>

    <FormGroup>
         <Label for="name">Student Name </Label>
          <Input type="text" name="name" id="name" placeholder="Enter Name"
          value={detail.name}
          onChange={(e)=>
          {setDetail({...detail,name:e.target.value});
        }}
          />
    </FormGroup>

    <FormGroup>
         <Label for="phone">Phone number</Label>
          <Input type="number" name="phone" id="phone" 
          placeholder="Enter  phone number "
          value={detail.phone}
          onChange={(e)=>
          {setDetail({...detail,phone:e.target.value});
        }} 
          />
    </FormGroup>
     <FormGroup>
         <Label for="location">Location </Label>
          <Input type="text" name="location" id="location" placeholder="Enter location"
          value={detail.location}
          onChange={(e)=>
          {setDetail({...detail,location:e.target.value});
        }}
          />
    </FormGroup>


    <Container className="text-center">
        <Button  type="submit"  color="success me-3">{id ? "Update Detail" : "Add Detail"}</Button>
        <Button  type="reset" color="warning"
         >Clear</Button>
    </Container>
</Form>

</Fragment>


);
}

export default AddStudent;