import React from 'react';

const AllPlants = () => {
    return (
        <div className="overflow-x-auto rounded-box border border-base-content/5 bg-base-100 px-10 my-20">
            <table className="table">
                {/* head */}
                <thead>
                    <tr>
                        <th>SL</th>
                        <th>Plant Name</th>
                        <th>Category</th>
                        <th>Watering Frequency</th>
                    </tr>
                </thead>
                <tbody>
                    {/* row 1 */}
                    <tr>
                        <th>1</th>
                        <td>Cy Ganderton</td>
                        <td>Quality Control Specialist</td>
                        <td>Blue</td>
                    </tr>
                    {/* row 2 */}
                    <tr>
                        <th>2</th>
                        <td>Hart Hagerty</td>
                        <td>Desktop Support Technician</td>
                        <td>Purple</td>
                    </tr>
                    {/* row 3 */}
                    <tr>
                        <th>3</th>
                        <td>Brice Swyre</td>
                        <td>Tax Accountant</td>
                        <td>Red</td>
                    </tr>
                </tbody>
            </table>
            <button className='btn w-full bg-green-300 text-green-950 mt-10'>View Details</button>
        </div>
    );
};

export default AllPlants;