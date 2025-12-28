import React from 'react'
import './Homecontent.css';
// import Navbar from './Navbar';

const Homecontent = () => {
    return (
        <div className='home-content'>
            
            <h2>we are serving best aqua food delivery<br></br>with reasonable prices...!!</h2>
             <div className="aqua-items">
        <span className="aqua-item fish">🐟 Fish</span>
        <span className="aqua-item prawn">🦐 Prawn</span>
        <span className="aqua-item crab">🦀 Crab</span>
      </div>
            
        </div>
    )
}

export default Homecontent
