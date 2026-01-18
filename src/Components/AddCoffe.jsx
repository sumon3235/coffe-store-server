import Swal from 'sweetalert2'

const AddCoffe = () => {

    const handleCoffeDAta = event => {
        event.preventDefault();
        const form = event.target;
        const name = form.name.value;
        const chef = form.chef.value;
        const suplier = form.suplier.value;
        const taste = form.taste.value;
        const category = form.category.value;
        const details = form.details.value;
        const photo = form.photo.value;
        const newCoffe = { name, chef, suplier, taste, category, details, photo }
        console.log(newCoffe);
        fetch('http://localhost:5000/coffe', {
            method: "POST",
            headers: {
                'content-type': 'application/json'
            },
            body: JSON.stringify(newCoffe)
        })
            .then(res => res.json())
            .then(data => {
                console.log(data)
                if (data.insertedId) {
                    Swal.fire({
                        title: 'Success!',
                        text: 'Coffee added succesfully',
                        icon: 'success',
                        confirmButtonText: 'Close'
                    })
                }
                form.rest();
            })
    }

    return (
        <div>
            <form onSubmit={handleCoffeDAta}>
                <h1 className='text-6xl font-semibold pt-40'>Coffe Shop </h1>
                <div className="grid grid-cols-2 gap-3 mt-10">
                    <div>
                        <h2 className="font-semibold">Name</h2>
                        <input type="text" placeholder="Coffe Name" className="input w-full text-center" name="name" />
                    </div>
                    <div>
                        <h2 className="font-semibold">Chef</h2>
                        <input type="text" placeholder="Chef Name" className="input w-full text-center" name="chef" />
                    </div>
                    <div>
                        <h2 className="font-semibold">Suplier</h2>
                        <input type="text" placeholder="suplier Name" className="input w-full text-center" name="suplier" />
                    </div>
                    <div>
                        <h2 className="font-semibold">Taste</h2>
                        <input type="text" placeholder="Taste" className="input w-full text-center" name="taste" />
                    </div>
                    <div>
                        <h2 className="font-semibold">Categoy</h2>
                        <input type="text" placeholder="Coffe Category" className="input w-full text-center" name="category" />
                    </div>
                    <div>
                        <h2 className="font-semibold">Details</h2>
                        <input type="text" placeholder="Details" className="input w-full text-center" name="details" />
                    </div>
                </div>
                <div>
                    <div className="my-2">
                        <h2 className="font-semibold text-center">Photo URL</h2>
                        <input type="text" placeholder="Photo url" className="input w-full text-center" name="photo" />
                    </div>
                    <div className="my-2">
                        <input className="w-full bg-orange-900 text-white h-10" type="submit" value="ADD Coffe" />
                    </div>
                </div>
            </form>
        </div>
    );
};

export default AddCoffe;