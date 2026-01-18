import { useLoaderData } from "react-router-dom";
import Swal from "sweetalert2";

const UpdateCoffe = () => {

    const updateCoffe = useLoaderData();

    const handleUpdateCoffe = event => {
        event.preventDefault();
        const form = event.target;
        const name = form.name.value;
        const chef = form.chef.value;
        const suplier = form.suplier.value;
        const taste = form.taste.value;
        const category = form.category.value;
        const details = form.details.value;
        const photo = form.photo.value;
        const updateCoffeData = { name, chef, suplier, taste, category, details, photo };
        fetch(`http://localhost:5000/coffe/${updateCoffe._id}`, {
            method: "PUT",
            headers: {
                'content-type': 'application/json'
            },
            body: JSON.stringify(updateCoffeData)
        })
        .then(res => res.json())
        .then(data => {
            console.log(data);
            if(data.modifiedCount > 0){
            Swal.fire("Success!", "Coffee Updated", "success");
        }
        })
    }
    return (
        <div>
            <form onSubmit={handleUpdateCoffe}>
                <h1 className='text-6xl font-semibold pt-40'>Coffe Shop </h1>
                <div className="grid grid-cols-2 gap-3 mt-10">
                    <div>
                        <h2 className="font-semibold">Name</h2>
                        <input type="text" placeholder="Coffe Name" className="input w-full text-center" defaultValue={updateCoffe?.name} name="name" />
                    </div>
                    <div>
                        <h2 className="font-semibold">Chef</h2>
                        <input type="text" placeholder="Chef Name" className="input w-full text-center" defaultValue={updateCoffe?.chef} name="chef" />
                    </div>
                    <div>
                        <h2 className="font-semibold">Suplier</h2>
                        <input type="text" placeholder="suplier Name" className="input w-full text-center" defaultValue={updateCoffe?.suplier} name="suplier" />
                    </div>
                    <div>
                        <h2 className="font-semibold">Taste</h2>
                        <input type="text" placeholder="Taste" className="input w-full text-center" defaultValue={updateCoffe?.taste} name="taste" />
                    </div>
                    <div>
                        <h2 className="font-semibold">Categoy</h2>
                        <input type="text" placeholder="Coffe Category" className="input w-full text-center" defaultValue={updateCoffe?.category} name="category" />
                    </div>
                    <div>
                        <h2 className="font-semibold">Details</h2>
                        <input type="text" placeholder="Details" className="input w-full text-center" defaultValue={updateCoffe?.details} name="details" />
                    </div>
                </div>
                <div>
                    <div className="my-2">
                        <h2 className="font-semibold text-center">Photo URL</h2>
                        <input type="text" placeholder="Photo url" className="input w-full text-center" defaultValue={updateCoffe?.photo} name="photo" />
                    </div>
                    <div className="my-2">
                        <input className="w-full bg-orange-900 text-white h-10" type="submit" value="Update Coffe" />
                    </div>
                </div>
            </form>
        </div>
    );
};

export default UpdateCoffe;