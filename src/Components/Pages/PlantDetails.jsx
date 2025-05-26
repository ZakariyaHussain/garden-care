import React from 'react';
import { useLoaderData } from 'react-router';

const PlantDetails = () => {
    const { _id, photo, plantName, description, category, watering, wateredDate, nextWaterDate, health, careLevel, } = useLoaderData();
    //console.log(plants);
    return (
        <div className='px-5 my-20 mx-auto'>
            <h1 className='text-center text-5xl font-bold mb-16'>Plant Details</h1>
            <div className='flex gap-6'>
                <div className='w-[70%]'>
                    <div className='flex justify-center items-center'>
                        <img className='max-w-[450px] rounded-2xl' src={photo} alt="" />
                    </div>
                    <div className='mt-16'>
                        <h2 className='text-3xl font-bold text-center mb-4'>{plantName}</h2>
                        <p>{description}</p>
                    </div>
                </div>
                <div className='w-[30%]'>
                    <h2 className='text-3xl font-bold mb-6'>Plant Information</h2>
                    <div className='space-y-2'>
                        <h3 className='text-2xl font-medium'><span className='font-bold text-green-500'>Plant Name:</span> {plantName}</h3>
                        <h3 className='text-2xl font-medium'><span className='font-bold text-green-500'>Category:</span> {category}</h3>
                        <h3 className='text-2xl font-medium'><span className='font-bold text-green-500'>Watering Frequency:</span> {watering}</h3>
                        <h3 className='text-2xl font-medium'><span className='font-bold text-green-500'>Last Watered Date: </span>{wateredDate}</h3>
                        <h3 className='text-2xl font-medium'><span className='font-bold text-green-500'>Next Water Date: </span>{nextWaterDate}</h3>
                        <h3 className='text-2xl font-medium'><span className='font-bold text-green-500'>Health: </span>{health}</h3>
                        <h3 className='text-2xl font-medium'><span className='font-bold text-green-500'>Care Level: </span>{careLevel}</h3>
                    </div>
                </div>
            </div>
        </div>
        //         {
        //     "_id": "683175067f781b9708216e4c",
        //     "category": "herbs",
        //     "description": "Green Care offers smart solutions for nurturing plants, ensuring healthy growth, timely care, and a greener, more vibrant garden.",
        //     "watering": "3 days",
        //     "wateredDate": "2025-05-20",
        //     "nextWaterDate": "2025-05-30",
        //     "health": "good",
        //     "email": "zak@zak.com",
        //     "photo": "https://i.ibb.co/cXQcK8VT/pexels-helenalopes-27176055.jpg",
        //     "UserName": "Abu Hurayra",
        //     "plantName": "Green Care",
        //     " careLevel": "easy"
        //   },
    );
};

export default PlantDetails;