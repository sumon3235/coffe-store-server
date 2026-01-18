import { useContext } from "react";
import { AuthContext } from "../Provider/AuthContext";

const SignUp = () => {

    const {createUser} = useContext(AuthContext);

    const handleCoffeData = e => { 
        e.preventDefault();
        const form = e.target;
        const name = form.name.value;
        const email = form.email.value;
        const password = form.password.value;
        createUser(email, password)
        .then(res => {
            console.log(res.user)
            const newUser = {email, password, name};
            fetch('http://localhost:5000/users', {
                method: "POST",
                headers: {
                    'content-type': 'application/json'
                },
                body: JSON.stringify(newUser)
            })
            .then(res => res.json())
            .then(data => {
                console.log(data)
            })
        })
        .catch(error => {
            console.log(error.message)
        })
    }
    return (
        <div>
            <form onSubmit={handleCoffeData} className="max-w-2xl mx-auto">
                <div className="card shadow-2xl">
                    <div className="">
                        <fieldset className="fieldset">
                            <label className="label">Name</label>
                            <input type="name" className="input w-full" name="name" placeholder="Your Name" />
                            <label className="label">Email</label>
                            <input type="email" className="input w-full" name="email" placeholder="Email" />
                            <label className="label">Password</label>
                            <input type="password" className="input w-full" name="password" placeholder="Password" />
                            <button className="btn btn-neutral mt-4">Sign Up</button>
                        </fieldset>
                    </div>
                </div>
            </form>
        </div>
    );
};

export default SignUp;