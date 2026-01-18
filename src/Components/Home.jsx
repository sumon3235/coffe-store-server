import { useState } from 'react';
import { useLoaderData } from 'react-router-dom'
import Coffe from './Coffe';
const Home = () => {

    const coffess = useLoaderData();
    const [cof, setCof] = useState(coffess);

    return (
        <div>
            <div className='grid md:grid-cols-2 gap-3'>
                {
                    cof.map(coffe => <Coffe key={coffe._id} coffe={coffe} cof={cof} setCof={setCof}></Coffe>)
                }
            </div>
        </div>
    );
};

export default Home;