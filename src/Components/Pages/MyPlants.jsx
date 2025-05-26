import React, { useState } from 'react';
import { useLoaderData } from 'react-router';
import MyPlantsCard from '../MyPlantsCard';

const MyPlants = () => {
    const initialPlants = useLoaderData();
    const [plants, setPlants] = useState(initialPlants);
    
    return (
        <div className='px-5 mx-auto my-16'>
            <div className='text-center px-16 mb-10'>
                <h1 className='text-[25px] font-bold'>My Plants</h1>
                <p>New plants improve air quality, support wildlife, and prevent soil erosion. They provide food, medicine, and shade while enhancing natural beauty. Planting more helps fight climate change and maintain ecological balance, making the environment healthier and life more sustainable for future generations.</p>
            </div>
            <div className='grid grid-cols-2 md:grid-cols-3 gap-6'>
                {
                    plants.map(plant => <MyPlantsCard 
                        key={plant._id}
                        plants={plants}
                        setPlants={setPlants} 
                        plant={plant}></MyPlantsCard>)
                }
            </div>
        </div>
    );
};

export default MyPlants;