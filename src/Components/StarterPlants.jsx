import React from 'react';

const StarterPlants = () => {
    return (
        <div className='mb-30'>
            <div className='text-center px-16 my-20'>
                <h1 className='text-[25px] font-bold'>Starter Plants</h1>
                <p>Starter plants are ideal for beginners learning to care for greenery. These low-maintenance plants require minimal watering, thrive in various lighting conditions, and are resilient to common mistakes. Perfect for building confidence, starter plants bring beauty and life to any space without overwhelming new plant parents. Great for homes and offices!</p>
            </div>
            <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-20 md:gap-6'>
                {/* card 1 */}
                <div className='relative'>
                    <img src="https://i.ibb.co/QFVJw7T4/pexels-anntarazevich-7299975.jpg" alt="" />
                    <div className='w-[80%] h-[200px] absolute -bottom-[20%] left-[10%] bg-amber-50 text-black px-4 py-6 space-y-2'>
                        <h3 className='text-center text-2xl font-bold'>Low Maintenance</h3>
                        <p>They need minimal watering, pruning, and attention—perfect for beginners.</p>
                    </div>
                </div>
                {/* card 2 */}
                <div className='relative'>
                    <img src="https://i.ibb.co/GQZYHfsg/front-view-happy-couple-with-wheelbarrow.jpg" alt="" />
                    <div className='w-[80%] h-[200px] absolute -bottom-[20%] left-[10%] bg-amber-50 text-black px-4 py-6 space-y-2'>
                        <h3 className='text-center text-2xl font-bold'>Cost-Effective</h3>
                        <p>Generally affordable and easy to find in garden centers or online.</p>
                    </div>
                </div>
                {/* card 3 */}
                <div className='relative'>
                    <img src="https://i.ibb.co/VWSj5Pbv/positive-male-florist-holding-pot-with-flowering-plant-walking-greenhouse-front-view-gardening-job-b.jpg" alt="" />
                    <div className='w-[80%] h-[200px] absolute -bottom-[20%] left-[10%] bg-amber-50 text-black px-4 py-6 space-y-2'>
                        <h3 className='text-center text-2xl font-bold'>Fast Growing</h3>
                        <p>Encourages new plant parents with quick results and visible growth.</p>
                    </div>
                </div>

            </div>
        </div>
    );
};

export default StarterPlants;