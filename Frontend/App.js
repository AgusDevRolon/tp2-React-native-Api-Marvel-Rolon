import React from "react";
import { useEffect, useState } from "react";

function App(){
    const [personajes, setPersonajes] = useState([]);
    useEffect(() => {
        fetch("http://localhost:3000/api/personajes")
        .then(res=>res.json())
        .then(data=>setPersonajes(data))
        .catch(err=>console.error(err))
    }, []);
    return (
        <div>
            <h1>API de Marvel By Agus Rolón</h1>
            <h2>Personajes:</h2>
            {personajes.map(p=>(
                <div key={p.id}>
                    <h3>{p.nombre}</h3>
                    <p>{p.alias}</p>
                </div>
            ))}
        </div>
    );
}



export default App;