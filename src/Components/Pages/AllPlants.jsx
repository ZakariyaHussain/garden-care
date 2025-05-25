import React from 'react';
import { useLoaderData } from 'react-router';

const AllPlants = () => {
    const plants = useLoaderData();
    //const { plantName, category, watering } = plants;
    console.log(plants);
    return (
        <div className="overflow-x-auto rounded-box border border-base-content/5 bg-base-100 px-10 my-20">
            <table className="table">
                {/* head */}
                <thead>
                    <tr>
                        <th>Plant Name</th>
                        <th>Category</th>
                        <th>Watering Frequency</th>
                        <th>Know About Plant</th>
                    </tr>
                </thead>
                <tbody>
                    {/* row 1 */}
                    {
                        plants.map(plant => <tr key={plant._id} plant={plant}>
                            <td>{plant.plantName}</td>
                            <td>{plant.category}</td>
                            <td>{plant.watering}</td>
                            <td><button className="btn bg-green-500 text-white">View Details</button></td>
                        </tr>)
                    }
                    {/* row 2 */}
                    {/* <tr>
                        <th>2</th>
                        <td>Hart Hagerty</td>
                        <td>Desktop Support Technician</td>
                        <td>Purple</td>
                    </tr> */}
                    {/* row 3 */}
                    {/* <tr>
                        <th>3</th>
                        <td>Brice Swyre</td>
                        <td>Tax Accountant</td>
                        <td>Red</td>
                    </tr> */}
                </tbody>
            </table>
            {/* <button className='btn w-full bg-green-300 text-green-950 mt-10'>View Details</button> */}
        </div>
    );
};

export default AllPlants;