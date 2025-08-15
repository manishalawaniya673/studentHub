
import React from "react";
import {Container, Button} from 'reactstrap';

const Home= ()=>{
    return(
    
    
        <div className="p-5 mb-4 bg-light rounded-3">
        <div className="container-fluid py-5 text-center">
          <h1 className="display-5 fw-bold ">Welcome to Student Hub</h1>
          <p className="col-md-8 fs-4 mx-auto" >
            Used to store and manage the data of student
          </p>
          <Container>
          <Button color="primary" outline>select</Button>
          </Container>
        </div>
      </div>
    );
};

export default Home;