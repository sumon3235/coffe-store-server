import { Link } from "react-router-dom";
import Swal from "sweetalert2";


const Coffe = ({ coffe, cof, setCof }) => {

    const { name, chef, suplier} = coffe;
    const handleDeletACoffe = id => {
        Swal.fire({
            title: "Are you sure?",
            text: "You won't be able to revert this!",
            icon: "warning",
            showCancelButton: true,
            confirmButtonColor: "#3085d6",
            cancelButtonColor: "#d33",
            confirmButtonText: "Yes, delete it!"
        }).then((result) => {
            if (result.isConfirmed) {
                fetch(`http://localhost:5000/coffe/${id}`, {
                    method: "DELETE"
                })
                    .then(res => res.json())
                    .then(data => {
                        console.log(data)
                        if (data.deletedCount > 0) {
                            Swal.fire({
                                title: "Deleted!",
                                text: "Your file has been deleted.",
                                icon: "success"
                            })
                            const remainingCoffe = cof.filter(c => c._id !== coffe._id);
                            setCof(remainingCoffe);
                        }
                    });
            }
        });
    }

    return (
        <div>
            <div className="card card-side bg-base-100 shadow-xl border p-4 flex items-center gap-10">
                {/* ১. বাম পাশে ফটো */}
                <figure className="w-1/4">
                  <img className="bg-white" src={"https://w7.pngwing.com/pngs/234/1013/png-transparent-coffe-starbucks-thumbnail.png"} alt="" />
                </figure>

                {/* ২. মাঝখানে কফি ডাটা (Name, Chef, Supplier) */}
                <div className="text-center">
                    <h2 className="card-title text-2xl font-bold mb-1">{name}</h2>
                    <p className="text-gray-600"><strong>Chef:</strong> {chef}</p>
                    <p className="text-gray-600"><strong>Supplier:</strong> {suplier}</p>
                </div>

                {/* ৩. ডান পাশে ৩টি বাটন (Vertical Group) */}
                <div className="flex flex-col gap-2">
                    <button className="btn btn-square btn-outline btn-info">
                        View
                    </button>
                    <Link to={`/updatecoffe/${coffe._id}`} className="btn btn-square btn-outline btn-success">
                        Edit
                    </Link>
                    <button onClick={() => handleDeletACoffe(coffe._id)} className="btn btn-square btn-outline btn-error">
                        Delet
                    </button>
                </div>
            </div>
        </div>
    );
};

export default Coffe;