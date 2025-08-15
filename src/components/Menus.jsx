import React from 'react'
import { ListGroup,} from 'reactstrap';
import { Link } from 'react-router-dom';

const Menus= ()=>{
return(
    <div>
        <ListGroup>
            <Link className="list-group-item list-group-item-action"
            tag='a'  to='/' action > Home</Link>
             <Link className="list-group-item list-group-item-action"
            tag='a'  to='/add-student' action > Add Student</Link>
              <Link className="list-group-item list-group-item-action"
            tag='a'  to='/view-student' action > View Student Data</Link>
               <Link className="list-group-item list-group-item-action"
            tag='a'  to='#|' action > About</Link>
                <Link className="list-group-item list-group-item-action"
            tag='a'  to='#|' action > Contact Us</Link>
        </ListGroup>
    </div>
);
}
export default Menus