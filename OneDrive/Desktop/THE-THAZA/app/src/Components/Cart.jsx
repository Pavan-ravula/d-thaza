import React from 'react'
import Categoriesnavbar from './Categoriesnavbar'
import Homefooter from './Homefooter'
import Cartitems from './Cartitems';
import Cartnavbar from './Cartnavbar';

const Cart = () => {
    return (
        <div>
            <Cartnavbar/>
            <Cartitems/>
            <Homefooter/>
        </div>
    )
}

export default Cart;
