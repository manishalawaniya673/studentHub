import React from "react";

import{
    Card,
    CardBody,
    CardSubtitle,
    CardTitle,
    CardText,
    Button,Container

}from 'reactstrap'
import { toast } from "react-toastify";
import axios from "axios";
import base_url from "../api/bootapi";

const Student = ({student,update}) => {

const deleteStudent = (id)=>{
    axios.delete(`${base_url}/students/${id}`).then(
        (response)=>{
            toast.success("student data deleted");
            update(id);
        })
        .catch((error)=>{
            toast.error("student data not deleted");
        })

}

    return(
        <div>
            <Card className="text-center">
                <CardBody >
                    <CardSubtitle className="fw-bold">{student.name}</CardSubtitle>
                    <CardText>{student.location}</CardText>
                    <Container className="text-center">
                     
                        <Button color="warning" onClick={()=>{
                            updateStudent(student.id);
                        }}>Update</Button>
                        <Button color="danger ms-3" onClick={()=>{
                            deleteStudent(student.id);
                        }}>Delete</Button>
              
                    </Container>
                </CardBody>
            </Card>
        </div>

    );
}
export default Student;