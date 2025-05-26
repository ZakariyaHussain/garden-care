import React from 'react';
import { Link, useLoaderData } from 'react-router';

const AllPlants = () => {
    const plants = useLoaderData();
    //const { plantName, category, watering } = plants;
    //console.log(plants);
    return (
        <div className="overflow-x-auto rounded-box border border-base-content/5 bg-base-100 px-5 my-20">
            <table className="table">
                {/* head */}
                <thead>
                    <tr>
                        <th>Plant Image</th>
                        <th>Plant Name</th>
                        <th>Category</th>
                        <th>Watering Frequency</th>
                        <th>Know About Plant</th>
                    </tr>
                </thead>
                <tbody>
                    {/* row  */}
                    {
                        plants.map(plant => <tr key={plant._id} plant={plant}>
                            <td><img className='max-w-[150px]' src={plant.photo} alt="" /></td>
                            <td>{plant.plantName}</td>
                            <td>{plant.category}</td>
                            <td>{plant.watering}</td>
                            <td><Link to={`/plantdetails/${plant._id}`}><button className="btn bg-green-500 text-white">View Details</button></Link></td>
                        </tr>)
                    }
                   
                </tbody>
            </table>
            
        </div>
    );
};

export default AllPlants;