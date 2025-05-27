import React from 'react';

const PlantMistakes = () => {
    return (
        <div className='mb-30'>
            <div className='text-center px-16 my-20'>
                <h1 className='text-[25px] font-bold'>Plant Mistakes</h1>
                <p>Plant mistakes are common and can harm your greenery. Overwatering, poor lighting, wrong soil, and neglecting pests are just a few issues that can stunt growth or kill plants. Learning to avoid these errors helps your plants thrive, keeping them healthy, vibrant, and beautiful year-round with proper care and attention.</p>
            </div>
            <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6'>
                {/* card 1 */}
                <div className='relative'>
                    <img src="https://i.ibb.co/Tqq5RGYw/pexels-karolina-grabowska-4750260.jpg" alt="" />
                    <div className='w-[80%] h-[200px] absolute -bottom-16 left-[10%] bg-amber-50 text-black px-4 py-6 space-y-2'>
                        <h3 className='text-center text-2xl font-bold'>Overwatering</h3>
                        <p>Giving plants too much water drowns the roots and leads to root rot.</p>
                    </div>
                </div>
                {/* card 2 */}
                <div className='relative'>
                    <img src="https://i.ibb.co/vxP0Zjs4/young-beautiful-florist-watering-flowers.jpg" alt="" />
                    <div className='w-[80%] h-[200px] absolute -bottom-16 left-[10%] bg-amber-50 text-black px-4 py-6 space-y-2'>
                        <h3 className='text-center text-2xl font-bold'>Underwatering</h3>
                        <p>Neglecting to water plants causes leaves to wilt, dry, and drop off.</p>
                    </div>
                </div>
                {/* card 3 */}
                <div className='relative'>
                    <img src="https://i.ibb.co/rfRP6J0x/pexels-shvetsa-5230953.jpg" alt="" />
                    <div className='w-[80%] h-[200px] absolute -bottom-16 left-[10%] bg-amber-50 text-black px-4 py-6 space-y-2'>
                        <h3 className='text-center text-2xl font-bold'>Neglecting Fertilizer</h3>
                        <p>Plants need nutrients—skipping fertilizer can lead to weak or yellowing leaves.</p>
                    </div>
                </div>
                {/* card 4 */}
                <div className='relative'>
                    <img src="https://i.ibb.co/cXQcK8VT/pexels-helenalopes-27176055.jpg" alt="" />
                    <div className='w-[80%] h-[200px] absolute -bottom-16 left-[10%] bg-amber-50 text-black px-4 py-6 space-y-2'>
                        <h3 className='text-center text-2xl font-bold'>Using the Wrong Soil</h3>
                        <p>Cactus, orchids, and other plants need specific soil types to thrive.</p>
                    </div>
                </div>

            </div>
        </div>
    );
};

export default PlantMistakes;