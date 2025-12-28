import React from 'react'
import './Footer.css';

const Homefooter = () => {
    return (
       <footer className='footer'>
            <div className='footersection'>
                <div className='image'>
                    {/* <img src='/Group.svg' alt='© 2025 Swiggy Limited'/> */}
                    
                </div>
            <div className='footerpart1'>
                <h1>Information</h1>
                <p>About Us</p>
                {/* <p>Swiggy Corporate</p> */}
                {/* <p>Careers</p> */}
                <p>Team</p>
                {/* <p>Swiggy One</p> */}
                {/* <p>Swiggy Instamart</p> */}
                {/* <p>Swiggy Dineout</p> */}
                <p>Minis</p>
                <p>Pyng</p>
            </div>
            <div className='footerpart2'>
                <h1>Contact us</h1>
                <p>Help & Support</p>
                <p>Partner with us</p>
                <p>Ride with us</p>
                <h1 style={{paddingTop: '30px'}}>Legal</h1>
                <p>Terms & Conditions</p>
                <p>Cookie Policy</p>
                <p>Privacy Policy</p>
            </div>
            
            <div className='footerpart1'>
                <h1>Available in:</h1>
                <p>bangalore</p>
                <p>gurgaon</p>
                <p>hyderabad</p>
                <p>delhi</p>
                <p>mumbai</p>
                <p>pune</p>
            </div>
            <div className='footerpart1'>
              
                <h1 style={{paddingTop:'30px'}}>Social Links</h1>
                {/* <img src='https://tse2.mm.bing.net/th/id/OIP.YVIKhNNWuDtMn6zDLcRxawHaHa?cb=ucfimg2&ucfimg=1&w=512&h=512&rs=1&pid=ImgDetMain&o=7&rm=3'/> */}
                <img src='https://th.bing.com/th/id/OIP.DVUdyIrS68E-Zm91ojoB5QHaEK?w=300&h=180&c=7&r=0&o=7&cb=ucfimg2&dpr=1.3&pid=1.7&rm=3&ucfimg=1'/>
                <img src='https://th.bing.com/th/id/OIP.n2q2ijDcHpoj_Ogw4IBTdgHaHa?w=175&h=180&c=7&r=0&o=7&cb=ucfimg2&dpr=1.3&pid=1.7&rm=3&ucfimg=1'/>
                <img src='https://th.bing.com/th?q=Facebook+New+Logo&w=120&h=120&c=1&rs=1&qlt=70&o=7&cb=1&dpr=1.3&pid=InlineBlock&rm=3&ucfimg=1&mkt=en-IN&cc=IN&setlang=en&adlt=moderate&t=1&mw=247'/>
            </div>
            </div>
            < hr className='headline'/>
            <div className='footersection2'>
                <h1>@All rights reserved</h1>
                {/* <img src='/icon-AppStore_lg30tv.avif'/> */}
                {/* <img src='/icon-GooglePlay_1_zixjxl.avif'/> */}
            </div>
        </footer>
    )
}

export default Homefooter;
