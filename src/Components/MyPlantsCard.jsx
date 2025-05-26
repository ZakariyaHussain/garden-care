import React from 'react';
import { Link } from 'react-router';
import Swal from 'sweetalert2';

const MyPlantsCard = ({ plant, plants, setPlants }) => {
    const { _id, photo, plantName, description } = plant;
    //console.log(plant);

    //handle delete button
    const handleDelete = (_id) => {
        //console.log(_id);
        Swal.fire({
            title: "Are you sure?",
            text: "You won't be able to revert this!",
            icon: "warning",
            showCancelButton: true,
            confirmButtonColor: "#3085d6",
            cancelButtonColor: "#d33",
            confirmButtonText: "Yes, delete it!"
        }).then((result) => {
            //console.log(result.isConfirmed);
            if (result.isConfirmed) {
                //start deleting
                fetch(`http://localhost:3000/addplant/${_id}`, {
                    method: 'DELETE',
                })
                    .then(res => res.json())
                    .then(data => {
                        //console.log('after delete', data);
                        if (data.deletedCount) {
                            Swal.fire({
                                title: "Deleted!",
                                text: "Your plant has been deleted.",
                                icon: "success"
                            });

                            // remove delete plant from ui
                            const remainingPlants = plants.filter(deletePlant => deletePlant._id !== _id);
                            setPlants(remainingPlants);
                        }

                    })

            }
        });
    }
    return (
        <div className="card bg-base-100 shadow-sm border-2">
            <figure className="px-10 pt-10">
                <img
                    src={photo}
                    alt="Shoes"
                    className="rounded-xl" />
            </figure>
            <div className="card-body items-center text-center">
                <h2 className="card-title">{plantName}</h2>
                <p>{description}</p>
                <div className="card-actions">
                    <Link to={`/update/${_id}`}><button className="btn bg-green-500 text-white">Update</button></Link>
                    <button onClick={() => handleDelete(_id)} className="btn bg-green-500 text-white">Delete</button>

                </div>
            </div>
        </div>
    );
};

export default MyPlantsCard;