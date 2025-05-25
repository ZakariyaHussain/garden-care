import React from 'react';
import { Link } from 'react-router';

const MyPlantsCard = ({plant}) => {
    const {_id, photo, plantName, description} = plant;
    console.log(plant);
    return (
        <div className="card bg-base-100 shadow-sm border-2">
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
                    <Link to='/plantdetails'><button className="btn bg-green-500 text-white">Update</button></Link>
                    <Link to='/plantdetails'><button className="btn bg-green-500 text-white">Delete</button></Link>
                </div>
            </div>
        </div>
    );
};

export default MyPlantsCard;