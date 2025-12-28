import React, { useRef } from 'react'
import Navbar from './Navbar'
import './Home.css';
import Homeitems from './Homeitems';
import Homefooter from './Homefooter'
import Homecontent from './Homecontent';
const Home = () => {
    const categoriesRef=useRef(null);
    const scrollToCategories=()=>{
        categoriesRef.current.scrollIntoView({behaviour:"smooth"});
    };
    return (
        <>
        <Navbar oncategoriesclick={scrollToCategories}/>
        <div className='home-nav'>
            
            <Homecontent/>
            <Homeitems ref={categoriesRef}/>
            <Homefooter/>
        </div>
        </>
        
    )
}

export default Home
