import React from 'react';
import { useLoaderData } from 'react-router';
import Swal from 'sweetalert2';

const Update = () => {

    const { _id, category, description, watering, wateredDate, nextWaterDate, health, email, photo, UserName, plantName, careLevel } = useLoaderData();

    const handleUpdatePlantForm = e => {
        e.preventDefault();
        const form = e.target;
        const formData = new FormData(form);
        const updatedPlant = Object.fromEntries(formData.entries());
        //console.log(updatedPlant);

        fetch(`http://localhost:3000/addplant/${_id}`, {
            method: 'PUT',
            headers: {
                'content-type': 'application/json'
            },
            body: JSON.stringify(updatedPlant)
        })
            .then(res => res.json())
            .then(data => {
                if (data.modifiedCount) {
                    Swal.fire({
                        position: "top-end",
                        icon: "success",
                        title: "Updated success",
                        showConfirmButton: false,
                        timer: 1500
                    });
                }
                console.log('data updated', data);
            })

    }
    return (
        <div className='p-25'>
            <div className='text-center px-16 mb-10'>
                <h1 className='text-[25px] font-bold'>Update Plant</h1>
                <p>New plants improve air quality, support wildlife, and prevent soil erosion. They provide food, medicine, and shade while enhancing natural beauty. Planting more helps fight climate change and maintain ecological balance, making the environment healthier and life more sustainable for future generations.</p>
            </div>
            {/* form */}
            <form onSubmit={handleUpdatePlantForm}>
                <div className='grid grid-cols-1 md:grid-cols-2 gap-6'>
                    {/* <fieldset className="fieldset bg-base-200 border-base-300 rounded-box border p-4">
                        <label className="label">Image</label>
                        <img className='w-full max-h-[350px]' src="https://i.ibb.co/4nQ9KpMp/pexels-dannaputra-32173675.jpg" alt="" />
                    </fieldset> */}
                    <fieldset className="fieldset bg-base-200 border-base-300 rounded-box border p-4">
                        <label className="label">Plant Name</label>
                        <input type="text" name='plantName' defaultValue={plantName} className="input w-full" placeholder="Enter plant name" />
                    </fieldset>
                    <fieldset className="fieldset bg-base-200 border-base-300 rounded-box border p-4">
                        <label className="label">Category</label>
                        <select className=' bg-base-100 border border-base-300 rounded p-2' name="category" defaultValue={category}>
                            <option value="Herbs">Herbs</option>
                            <option value="Herbs">Shrubs</option>
                            <option value="Herbs">Flowering</option>
                        </select>
                    </fieldset>
                    <fieldset className="fieldset bg-base-200 border-base-300 rounded-box border p-4">
                        <label className="label">Description</label>
                        <input type="text" name='description' defaultValue={description} className="input w-full" placeholder="Write description" />
                    </fieldset>
                    <fieldset className="fieldset bg-base-200 border-base-300 rounded-box border p-4">
                        <label className="label">Care Level</label>
                        <select className=' bg-base-100 border border-base-300 rounded p-2' name="careLevel" defaultValue={careLevel}>
                            <option value="easy">Easy</option>
                            <option value="moderate">Moderate</option>
                            <option value="difficult">Difficult</option>
                        </select>
                    </fieldset>
                    <fieldset className="fieldset bg-base-200 border-base-300 rounded-box border p-4">
                        <label className="label">Watering Frequency</label>
                        <input type="text" name='watering' defaultValue={watering} className="input w-full" placeholder="Enter Watering Frequency" />
                    </fieldset>
                    <fieldset className="fieldset bg-base-200 border-base-300 rounded-box border p-4">
                        <label className="label">Last Watered Date</label>
                        <input type="date" name='wateredDate' defaultValue={wateredDate} className="input w-full" placeholder="Enter Last Watered Date" />
                    </fieldset>
                    <fieldset className="fieldset bg-base-200 border-base-300 rounded-box border p-4">
                        <label className="label">Next Watering Date</label>
                        <input type="date" name='nextWaterDate' defaultValue={nextWaterDate} className="input w-full" placeholder="Enter Next Watering Date" />
                    </fieldset>
                    <fieldset className="fieldset bg-base-200 border-base-300 rounded-box border p-4">
                        <label className="label">Health Status</label>
                        <input type="text" name='health' defaultValue={health} className="input w-full" placeholder="Enter Health Status" />
                    </fieldset>
                    <fieldset className="fieldset bg-base-200 border-base-300 rounded-box border p-4">
                        <label className="label">User Email</label>
                        <input type="email" name='email' defaultValue={email} className="input w-full" placeholder="Enter your email" />
                    </fieldset>
                    <fieldset className="fieldset bg-base-200 border-base-300 rounded-box border p-4">
                        <label className="label">User Name</label>
                        <input type="text" name='userName' defaultValue={UserName} className="input w-full" placeholder="Enter your name" />
                    </fieldset>

                </div>
                <div>
                    <fieldset className="fieldset bg-base-200 border-base-300 rounded-box border p-4 my-6">
                        <label className="label">Photo</label>
                        <input type="text" name='photo' defaultValue={photo} className="input w-full" placeholder="Enter photo URL" />
                    </fieldset>
                    <button className='btn w-full bg-green-600 text-white'>Update Now</button>
                </div>

            </form>
        </div>
    );
};

export default Update;