import React from 'react';

const Banner = () => {
    return (
        <div className="carousel w-full">
            <div id="slide1" className="carousel-item relative w-full max-h-[450px]">
                <img
                    src="https://img.freepik.com/free-photo/worker-take-care-flowerpoots-girl-white-shirt-woman-gloves_1157-42003.jpg?ga=GA1.1.658207141.1745280328&semt=ais_hybrid&w=740"
                    className="w-full" />
                <div className="absolute left-5 right-5 top-1/2 flex -translate-y-1/2 transform justify-between">
                    <a href="#slide4" className="btn btn-circle">❮</a>
                    <a href="#slide2" className="btn btn-circle">❯</a>
                </div>
            </div>
            <div id="slide2" className="carousel-item relative w-full max-h-[450px]">
                <img
                    src="https://img.freepik.com/free-photo/gardeners-aprons-growing-plants-greenhouse-using-hose-watering-man-apron-with-splashes-water-gardening-job-concept_74855-12808.jpg?ga=GA1.1.658207141.1745280328&semt=ais_hybrid&w=740"
                    className="w-full" />
                
                <div className="absolute left-5 right-5 top-1/2 flex -translate-y-1/2 transform justify-between">
                    <a href="#slide1" className="btn btn-circle">❮</a>
                    <a href="#slide3" className="btn btn-circle">❯</a>
                </div>
            </div>
            <div id="slide3" className="carousel-item relative w-full max-h-[450px]">
                <img
                    src="https://img.freepik.com/free-photo/young-beautiful-florist-watering-flowers_176420-2060.jpg?ga=GA1.1.658207141.1745280328&semt=ais_hybrid&w=740"
                    className="w-full" />
                <div className="absolute left-5 right-5 top-1/2 flex -translate-y-1/2 transform justify-between">
                    <a href="#slide2" className="btn btn-circle">❮</a>
                    <a href="#slide4" className="btn btn-circle">❯</a>
                </div>
            </div>
            <div id="slide4" className="carousel-item relative w-full max-h-[450px]">
                <img
                    src="https://img.freepik.com/free-photo/male-female-gardener-pruning-plants-domestic-garden_23-2148165283.jpg?ga=GA1.1.658207141.1745280328&semt=ais_hybrid&w=740"
                    className="w-full" />
                <div className="absolute left-5 right-5 top-1/2 flex -translate-y-1/2 transform justify-between">
                    <a href="#slide3" className="btn btn-circle">❮</a>
                    <a href="#slide1" className="btn btn-circle">❯</a>
                </div>
            </div>
        </div>
    );
};

export default Banner;