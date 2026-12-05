import { useState, useEffect } from "react";
import { useParams } from "react-router";

import Navbar from "../components/Navbar.jsx";
import Footer from "../components/Footer.jsx";
import ProfileCard from "../components/ProfileCard.jsx";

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
        fetch(`/api/monkey/${name}`)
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
        <div className="app">
            <div>
                <Navbar />
            </div>

            <div className="page-container">

                <ProfileCard monkey = { monkey } />
               
            </div>

            <div>
                <Footer />
            </div>
        </div>
    );
}

export default MonkeyProfile