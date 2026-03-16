import React from 'react';
import { Link } from 'react-router-dom';

const Product = (props) =>{
    const {id,title, price, name, images} = props.data;
    return(
        <div className="col-3">
            <div className="card">
                <img src={images} alt="" className="card-img-top"/>
                <div className="card-body">
                    <h5 className="card-title">{title}</h5>
                    <p className='card-text'>${price}</p>
                    <p className='card-text'>{name}</p>
                    <Link className='btn btn-primary' to={`/products/${id}`}>Buy Now</Link>
                    
                </div>
            </div>
        </div>
    )
}

export default Product;