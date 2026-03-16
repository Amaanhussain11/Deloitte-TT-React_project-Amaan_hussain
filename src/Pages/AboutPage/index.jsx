import React from 'react';
import Navbar from '../../Components/Navbar';

const AboutPage = ()=>{
    return(
        <>
        <Navbar/>
        <div className="container">
            <h2 className="text-center">About Us</h2>
            <p>Welcome to our e-commerce store! We are dedicated to providing you with the best shopping experience. Our mission is to offer a wide range of high-quality products at competitive prices, along with exceptional customer service. Whether you're looking for the latest fashion trends, electronics, home goods, or more, we have something for everyone. Thank you for choosing us for your shopping needs!</p>
        </div></>
    )
}

export default AboutPage;