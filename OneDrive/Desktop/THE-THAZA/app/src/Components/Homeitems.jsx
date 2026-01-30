import React, { forwardRef } from 'react';
import { useNavigate } from 'react-router-dom';
import './Homeitems.css';
const Homeitems = forwardRef((props,ref) => {
    const navigate=useNavigate();
    const handleCategory=(category)=>{
        navigate(`/Subcategories/${category}`);
    }

    return (
        <div className='home-items'ref={ref}>
            <h2>Whats on Your Mind...?</h2>
            <div className='cart-container'>
                
                <div className='cart-items' onClick={()=>handleCategory("fish")}>
                    <img src='https://freshcurrycuts.com/wp-content/uploads/2024/03/Rohu_3_800500.jpg' alt='Fish'/>
                    {/* <h2>Fish</h2> */}
                </div>
                <div className='cart-items'onClick={()=>handleCategory("prawn")}>
                    <img src='https://admin.globaltradeplaza.com/public/images/1619094893c088c09b3aff1c861c2bdc3004f7.jpeg' alt='Fish'/>
                    {/* <h2>Prawns</h2> */}
                </div>
                <div className='cart-items'onClick={()=>handleCategory("crab")}>
                    <img src='https://cdn11.bigcommerce.com/s-wiiyq6c4u4/images/stencil/1280x1280/t/malecrabs__66690.original.jpg' alt='Fish'/>
                    {/* <h2>Crabs</h2> */}
                </div>
                <div className='cart-items'onClick={()=>handleCategory("dry-prawn")}>
                    <img src='https://th.bing.com/th/id/R.8cb827a5507a6cce71c728ded7deba75?rik=rIBaSgyC5FfS%2bw&riu=http%3a%2f%2fimg.21food.com%2f20110609%2fproduct%2f1305721847656.jpg&ehk=YfVy2Q4w5w%2fQVvy2qWnfUrmrJchVzv9DPmUi6QBxlLU%3d&risl=&pid=ImgRaw&r=0' alt='Fish'/>
                    {/* <h2>Dry-Prawns</h2> */}
                </div>
                <div className='cart-items'onClick={()=>handleCategory("dry-fish")}>
                    <img src='https://capfish.com/wp-content/uploads/2021/10/SUNDRIED-SALTED-ANCHOVIES-final.jpg'/>
                    {/* <h2>Dry-fish</h2> */}
                </div>
                {/* <div><h2>Dry-fish</h2></div> */}
                <div className='cart-items'onClick={()=>handleCategory("country-eggs")}>
                    <img src='https://assets.tendercuts.in/product/c/h/chk_cntry_egg-base.jpg' alt='country-eggs'/>
                    {/* <h2>country-eggs</h2> */}
                </div>
            </div>
            
        </div>
    )
});

export default Homeitems;
