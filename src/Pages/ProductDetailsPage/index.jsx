import React, {useState,useEffect} from 'react';
import axios from 'axios';
import { useParams } from 'react-router-dom';
import Navbar from '../../Components/Navbar';

const ProductDetailsPage = ()=>{
    const [product,setProduct] = useState({})
    const {id} = useParams();
    const getProduct = ()=>{
        axios.get(`https://api.escuelajs.co/api/v1/products/${id}`)
        .then(response => setProduct(response.data))
        .catch(err => console.log(err))
    }

    useEffect(()=>{
        getProduct();
    },[id])

    return(
        <>
        <Navbar/>
        <div className='container'>
            <h2 className='text-center'>Product Details</h2>
            <div className='row'>
                <div className='col-md-6'>
                    <img src={product.image} alt={product.title} className='img-fluid'/>
                </div>
                <div className='col-md-6'>
                    <h3>{product.title}</h3>
                    <p>{product.description}</p>
                    <p>Price: ${product.price}</p>
                    <button className='btn btn-primary'>Add to Cart</button>
                </div>
            </div>
        </div></>
    )
}

export default ProductDetailsPage;