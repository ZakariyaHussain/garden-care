import React from 'react';

const Banner = () => {
    return (
        <div className="carousel w-full">
            {/* slider 1 */}
            <div id="slide1" className="flex justify-center items-center carousel-item relative w-full min-h-[450px] bg-[url(https://img.freepik.com/free-photo/worker-take-care-flowerpoots-girl-white-shirt-woman-gloves_1157-42003.jpg?ga=GA1.1.658207141.1745280328&semt=ais_hybrid&w=740)] bg-cover bg-center ">
                
                <div>
                    <h1 className='text-center text-7xl text-white font-bold'>Welcome to <span className='text-green-400'>Garden Care</span></h1>
                    <p className='text-center text-white text-xl px-10 mt-6'>Garden care involves regular maintenance to keep plants healthy and thriving. It includes watering, weeding, pruning, fertilizing, and protecting plants from pests or disease. Proper care enhances plant growth, boosts flower and fruit production, and creates a beautiful, vibrant outdoor space for relaxation, enjoyment, and connection with nature.</p>
                </div>
                <div className="absolute left-5 right-5 top-1/2 flex -translate-y-1/2 transform justify-between">
                    <a href="#slide4" className="btn btn-circle">❮</a>
                    <a href="#slide2" className="btn btn-circle">❯</a>
                </div>
            </div>
            {/* slider 2 */}
            <div id="slide2" className="flex justify-center items-center carousel-item relative w-full bg-[url(https://img.freepik.com/free-photo/gardeners-aprons-growing-plants-greenhouse-using-hose-watering-man-apron-with-splashes-water-gardening-job-concept_74855-12808.jpg?ga=GA1.1.658207141.1745280328&semt=ais_hybrid&w=740)] bg-cover bg-center">

                <div className=''>
                    <h1 className='text-center text-7xl text-white font-bold'>Welcome to <span className='text-green-400'>Garden Care</span></h1>
                    <p className='text-center text-white text-xl px-10 mt-6'>Garden care involves regular maintenance to keep plants healthy and thriving. It includes watering, weeding, pruning, fertilizing, and protecting plants from pests or disease. Proper care enhances plant growth, boosts flower and fruit production, and creates a beautiful, vibrant outdoor space for relaxation, enjoyment, and connection with nature.</p>
                    
                </div>
                
                <div className="absolute left-5 right-5 top-1/2 flex -translate-y-1/2 transform justify-between">
                    <a href="#slide1" className="btn btn-circle">❮</a>
                    <a href="#slide3" className="btn btn-circle">❯</a>
                </div>
            </div>
            {/* slider 3 */}
            <div id="slide3" className="flex justify-center items-center carousel-item relative w-full bg-[url(https://img.freepik.com/free-photo/young-beautiful-florist-watering-flowers_176420-2060.jpg?ga=GA1.1.658207141.1745280328&semt=ais_hybrid&w=740)] bg-cover bg-center">
                
                <div className=''>
                    <h1 className='text-center text-7xl text-white font-bold'>Welcome to <span className='text-green-400'>Garden Care</span></h1>
                    <p className='text-center text-white text-xl px-10 mt-6'>Garden care involves regular maintenance to keep plants healthy and thriving. It includes watering, weeding, pruning, fertilizing, and protecting plants from pests or disease. Proper care enhances plant growth, boosts flower and fruit production, and creates a beautiful, vibrant outdoor space for relaxation, enjoyment, and connection with nature.</p>
                </div>
                <div className="absolute left-5 right-5 top-1/2 flex -translate-y-1/2 transform justify-between">
                    <a href="#slide2" className="btn btn-circle">❮</a>
                    <a href="#slide4" className="btn btn-circle">❯</a>
                </div>
            </div>
            {/* slider 4 */}
            <div id="slide4" className="flex justify-center items-center carousel-item relative w-full bg-[url(https://img.freepik.com/free-photo/male-female-gardener-pruning-plants-domestic-garden_23-2148165283.jpg?ga=GA1.1.658207141.1745280328&semt=ais_hybrid&w=740)] bg-cover bg-center">
                
                <div className=''>
                    <h1 className='text-center text-7xl text-white font-bold'>Welcome to <span className='text-green-400'>Garden Care</span></h1>
                    <p className='text-center text-white text-xl px-10 mt-6'>Garden care involves regular maintenance to keep plants healthy and thriving. It includes watering, weeding, pruning, fertilizing, and protecting plants from pests or disease. Proper care enhances plant growth, boosts flower and fruit production, and creates a beautiful, vibrant outdoor space for relaxation, enjoyment, and connection with nature.</p>
                </div>
                <div className="absolute left-5 right-5 top-1/2 flex -translate-y-1/2 transform justify-between">
                    <a href="#slide3" className="btn btn-circle">❮</a>
                    <a href="#slide1" className="btn btn-circle">❯</a>
                </div>
            </div>
        </div>
    );
};

export default Banner;