import React from 'react';

const Category = (props) =>{
    const {id, name, image} = props.data;
    return(
        <div className="col-3">
            <div className="card">
                <img src={image} alt="" className="card-img-top"/>
                <div className="card-body">
                    <h5 className="card-title">{name}</h5>
                </div>
            </div>
        </div>
    )
}

export default Category;