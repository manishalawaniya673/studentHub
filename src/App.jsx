import React from 'react';

import {ToastContainer, toast} from 'react-toastify';
import Home from './components/Home';
import Course from './components/Student';
import AllStudent from './components/AllStudent';
import AddStudent from './components/AddStudent';
import { Container,Row,Col } from 'reactstrap';
import Header from './components/Header';
import Menus from './components/Menus';
import{BrowserRouter as Router ,Routes,Route} from 'react-router-dom'

function App() {
  const btnHandle=()=>{
    toast.success("hello",{
      position:'top-center'
    })
  }

  return(
    <div>
    <Router>
       <ToastContainer/>
    
      <Container>

        <Header/>
        <Row>
          <Col md={4}><Menus/></Col>
          <Col md={8}>
          <Routes>
          <Route path="/" Component={Home} exact/>
          <Route path="/add-student" Component={AddStudent}/>
          <Route path="/view-student" Component={AllStudent}/>
          <Route path="/add-course/:id" element={<AddStudent />} />


        

          </Routes>
          </Col>
        </Row>
      </Container>
    </Router>
    </div>

  );
};
   
export default App;
