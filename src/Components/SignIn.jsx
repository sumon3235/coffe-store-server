import { useContext } from "react";
import { AuthContext } from "../Provider/AuthContext";

const SignIn = () => {

    const {signInUser} = useContext(AuthContext);

    const handleSignIN = (e) => {
        e.preventDefault();
        const form = e.target;
        const email = form.email.value;
        const password = form.password.value;
        signInUser(email, password)
        .then(res => {
            console.log(res.user)
            const lastSignTime = res?.user?.metadata?.lastSignInTime;
            const loginInfo = {email, lastSignTime};
            fetch(`http://localhost:5000/users`, {
                method: "PATCH",
                headers: {
                    'content-type': 'application/json'
                },
                body:JSON.stringify(loginInfo)
            })
        })
        .catch(error => {
            console.log(error.message)
        })
    }
    return (
        <div>
            <form onSubmit={handleSignIN} className="max-w-2xl mx-auto">
                <div className="card shadow-2xl">
                    <div className="">
                        <fieldset className="fieldset">
                            <label className="label">Email</label>
                            <input type="email" className="input w-full" name="email" placeholder="Email" />
                            <label className="label">Password</label>
                            <input type="password" className="input w-full" name="password" placeholder="Password" />
                            <button className="btn btn-neutral mt-4">Sign In</button>
                        </fieldset>
                    </div>
                </div>
            </form>
        </div>
    );
};

export default SignIn;