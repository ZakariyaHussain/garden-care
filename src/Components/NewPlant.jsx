import React from 'react';
import { Link } from 'react-router';

const NewPlant = ({plantData}) => {
    const {_id, photo, plantName, description} = plantData;
    return (
        <div className="card bg-transparent shadow-sm border-2">
            <figure className="px-10 pt-10">
                <img
                    src={photo}
                    alt="Shoes"
                    className="rounded-xl" />
            </figure>
            <div className="card-body items-center text-center">
                <h2 className="card-title">{plantName}</h2>
                <p>{description}</p>
                <div className="card-actions">
                    <Link to={`/plantdetails/${_id}`}><button className="btn bg-green-500 text-white">View Details</button></Link>
                </div>
            </div>
        </div>
    );
};

export default NewPlant;