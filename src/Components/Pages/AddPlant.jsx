import React from 'react';
import Swal from 'sweetalert2';

const AddPlant = () => {

    const handlePlantForm = e => {
        e.preventDefault();
        const form = e.target;
        const formData = new FormData(form);
        const plantData = Object.fromEntries(formData.entries());
        //console.log(formData.entries());
        //console.log(plantData);

        //send plant data to the db
        //
        fetch('http://localhost:3000/addplant', {
            method: 'POST',
            headers: {
                'content-type': 'application/json'
            },
            body: JSON.stringify(plantData),
        })
            .then(res => res.json())
            .then(data => {
                console.log('after adding plant data to the db', data);
                Swal.fire({
                    position: "top-end",
                    icon: "success",
                    title: "New plant added successfully",
                    showConfirmButton: false,
                    timer: 1500
                });
            })

    }

    return (
        <div className='p-25'>
            <div className='text-center px-16 mb-10'>
                <h1 className='text-[25px] font-bold'>Add New Plant</h1>
                <p>New plants improve air quality, support wildlife, and prevent soil erosion. They provide food, medicine, and shade while enhancing natural beauty. Planting more helps fight climate change and maintain ecological balance, making the environment healthier and life more sustainable for future generations.</p>
            </div>
            {/* form */}
            <form onSubmit={handlePlantForm}>
                <div className='grid grid-cols-1 md:grid-cols-2 gap-6'>
                    {/* <fieldset className="fieldset bg-base-200 border-base-300 rounded-box border p-4">
                        <label className="label">Image</label>
                        <img className='w-full max-h-[350px]' src="https://i.ibb.co/4nQ9KpMp/pexels-dannaputra-32173675.jpg" alt="" />
                    </fieldset> */}
                    <fieldset className="fieldset bg-base-200 border-base-300 rounded-box border p-4">
                        <label className="label">Plant Name</label>
                        <input type="text" name='plantName' className="input w-full" placeholder="Enter plant name" />
                    </fieldset>
                    <fieldset className="fieldset bg-base-200 border-base-300 rounded-box border p-4">
                        <label className="label">Category</label>
                        <select className=' bg-base-100 border border-base-300 rounded p-2' name="category">
                            <option value="Herbs">Herbs</option>
                            <option value="Herbs">Shrubs</option>
                            <option value="Herbs">Flowering</option>
                        </select>
                    </fieldset>
                    <fieldset className="fieldset bg-base-200 border-base-300 rounded-box border p-4">
                        <label className="label">Description</label>
                        <input type="text" name='description' className="input w-full" placeholder="Write description" />
                    </fieldset>
                    <fieldset className="fieldset bg-base-200 border-base-300 rounded-box border p-4">
                        <label className="label">Care Level</label>
                        <select className=' bg-base-100 border border-base-300 rounded p-2' name="careLevel">
                            <option value="easy">Easy</option>
                            <option value="moderate">Moderate</option>
                            <option value="difficult">Difficult</option>
                        </select>
                    </fieldset>
                    <fieldset className="fieldset bg-base-200 border-base-300 rounded-box border p-4">
                        <label className="label">Watering Frequency</label>
                        <input type="text" name='watering' className="input w-full" placeholder="Enter Watering Frequency" />
                    </fieldset>
                    <fieldset className="fieldset bg-base-200 border-base-300 rounded-box border p-4">
                        <label className="label">Last Watered Date</label>
                        <input type="date" name='wateredDate' className="input w-full" placeholder="Enter Last Watered Date" />
                    </fieldset>
                    <fieldset className="fieldset bg-base-200 border-base-300 rounded-box border p-4">
                        <label className="label">Next Watering Date</label>
                        <input type="date" name='nextWaterDate' className="input w-full" placeholder="Enter Next Watering Date" />
                    </fieldset>
                    <fieldset className="fieldset bg-base-200 border-base-300 rounded-box border p-4">
                        <label className="label">Health Status</label>
                        <input type="text" name='health' className="input w-full" placeholder="Enter Health Status" />
                    </fieldset>
                    <fieldset className="fieldset bg-base-200 border-base-300 rounded-box border p-4">
                        <label className="label">User Email</label>
                        <input type="email" name='email' className="input w-full" placeholder="Enter your email" />
                    </fieldset>
                    <fieldset className="fieldset bg-base-200 border-base-300 rounded-box border p-4">
                        <label className="label">User Name</label>
                        <input type="text" name='userName' className="input w-full" placeholder="Enter your name" />
                    </fieldset>

                </div>
                <div>
                    <fieldset className="fieldset bg-base-200 border-base-300 rounded-box border p-4 my-6">
                        <label className="label">Photo</label>
                        <input type="text" name='photo' className="input w-full" placeholder="Enter photo URL" />
                    </fieldset>
                    <button className='btn w-full bg-[#D2B48C] text-[#331A15]'>Add Plant</button>
                </div>

            </form>
        </div>
    );
};

export default AddPlant;