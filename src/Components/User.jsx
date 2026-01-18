import React, { useState } from 'react';
import { Link, useLoaderData } from 'react-router-dom';
import Swal from 'sweetalert2';

const User = () => {

    const lodedUsers = useLoaderData();
    const [users, setUsers] = useState(lodedUsers);

    const handleDeleteUser = id => {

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
                fetch(`http://localhost:5000/users/${id}`, {
                    method: "DeLETE"
                })
                    .then(res => res.json())
                    .then(data => {
                        console.log(data)
                        Swal.fire({
                            title: "Deleted!",
                            text: "User Deleted Sucessfully.",
                            icon: "success"
                        });
                        const remaining = users.filter(user => user._id !== id);
                        setUsers(remaining);
                    })
            }
        });
    }

    return (
        <div>
            <h2 className='text-4xl font-bold'>User: {users.length}</h2>
            <div>
                <table className="table">
                    {/* head */}
                    <thead>
                        <tr>
                            <th></th>
                            <th>Name</th>
                            <th>Email</th>
                            <th>Last SignIN</th>
                            <th>Action</th>
                        </tr>
                    </thead>
                    <tbody>
                        {
                            users.map((user, index) => (
                                <tr key={user._id}>
                                    <th>{index + 1}</th>
                                    <td>{user.name}</td>
                                    <td>{user.email}</td>
                                    <td>{user.lastSignTime}</td>
                                    <td className='flex items-center gap-2'>
                                        <button className='btn'>E</button>
                                        <button onClick={() => handleDeleteUser(user._id)} className='btn'>X</button>
                                    </td>
                                </tr>
                            ))
                        }
                    </tbody>
                </table>
            </div>
        </div>
    );
};

export default User;