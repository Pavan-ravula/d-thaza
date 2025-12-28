import React from 'react'
import Categoriesnavbar from './Categoriesnavbar';
import Homefooter from './Homefooter';
import './Categories.css';
import Categoriesitems from './Categoriesitems';

const Subcategories = () => {
    return (
        <div className='categories-page'>
            <Categoriesnavbar/>
            <Categoriesitems/>
            <Homefooter/>
        </div>
    )
}

export default Subcategories;
