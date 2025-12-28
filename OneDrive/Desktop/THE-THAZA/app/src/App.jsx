import React from 'react'
import Home from './Components/Home';
import { BrowserRouter,Routes,Route } from 'react-router-dom';
import Signin from './Components/signin';
import Signup from './Components/Signup';
import Subategories from './Components/Subcategories';
import Cart from './Components/Cart';
import Orders from './Components/Orders';
const App = () => {
  return (
    <BrowserRouter>
    <Routes>
      <Route path='/' element={<Home/>}/>
      <Route path='/Signin' element={<Signin/>}/>
      <Route path='/Signup' element={<Signup/>}/>
      <Route path='/Subcategories' element={<Subategories/>}/>
      <Route path='/Cart' element={<Cart/>}/>
      <Route path='/Orders' element={<Orders/>}/>

    </Routes>
    </BrowserRouter>
  )
}

export default App;
