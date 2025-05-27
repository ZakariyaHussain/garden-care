
import Navbar from '../Header/Navbar';
import Banner from '../Header/Banner';
import { useLoaderData } from 'react-router';
import NewPlant from '../NewPlant';
import PlantMistakes from '../PlantMistakes';
import StarterPlants from '../StarterPlants';



const Home = () => {
    const plantsData = useLoaderData();
    // const [plantsData, setPlantsData] = useState(initialPlantsData);
    //console.log(plantsData);
    // const [isDarkMode, setIsDarkMode] = useState(false);

    // const toggleTheme = () => {
    //     setIsDarkMode(!isDarkMode);
    // };

    return (
        <div className='px-5 mx-auto'>
            <Banner></Banner>
            {/* New Plant */}
            <div>
                <div className='text-center px-16 my-20'>
                    <h1 className='text-[25px] font-bold'>New Plant</h1>
                    <p>New plants improve air quality, support wildlife, and prevent soil erosion. They provide food, medicine, and shade while enhancing natural beauty. Planting more helps fight climate change and maintain ecological balance, making the environment healthier and life more sustainable for future generations.</p>
                </div>
                <div className='grid grid-cols-2 md:grid-cols-3 gap-6'>
                    {
                        plantsData.map(plantData => <NewPlant 
                            key={plantData._id}
                            // plantsData={plantsData}
                            // setPlantsData={setPlantsData} 
                            plantData={plantData}></NewPlant>)
                    }
                </div>
            </div>
            {/* Plant Mistakes */}
            <PlantMistakes></PlantMistakes>
            <StarterPlants></StarterPlants>
        </div>
    );
};

export default Home;