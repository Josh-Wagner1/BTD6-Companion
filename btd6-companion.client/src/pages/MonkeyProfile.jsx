import { useState, useEffect } from "react";
import { useParams } from "react-router";

import Navbar from "../components/Navbar.jsx";
import Footer from "../components/Footer.jsx";

const images = import.meta.glob(
    "../assets/towerArt/upgrades/*.{png,jpg,jpeg,svg}",
    {
        eager: true,
        import: "default"
    }
);

function MonkeyProfile() {

    const { name } = useParams();
    const [monkey, setMonkey] = useState(null);

    useEffect(() => {
        fetch(`/api/monkey/${encodeURIComponent(name)}`)
            .then(response => {
                if (!response.ok)
                    throw new Error("Monkey not found");

                return response.json();
            })
            .then(data => setMonkey(data))
            .catch(error => console.error(error));

    }, [name]);

    if (!monkey) return <p>Loading...</p>;

    return (
        <div>

            <h1>{monkey.name}</h1>

            <p>Category: {monkey.category}</p>

            <p>Debut: {monkey.debut}</p>

            <p>Hotkey: {monkey.hotkey}</p>

        </div>
    );
}

export default MonkeyProfile