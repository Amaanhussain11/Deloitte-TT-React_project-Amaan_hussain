import React from 'react';
import Navbar from '../../Components/Navbar';
import Header from '../../Components/Header';
import { BrowserRouter as 
    Router,
    Routes,
    Route
 } from 'react-router-dom';
// import Products from '../../Components/Products';
import Categories from '../../Components/Categories';
import ProductDetailsPage from '../ProductDetailsPage';
// import Products from '../../Components/Products';


const HomePage = ()=>{
    return(
        <>
            <Navbar/>
            <Header/>
            <Categories/>

            {/* <Products/> */}
            {/* <ProductDetailsPage/> */}
            
        </>
    )
}

export default HomePage;