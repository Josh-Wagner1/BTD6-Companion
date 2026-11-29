import { useState, useEffect } from "react";
import Navbar from "../components/Navbar.jsx";
import Footer from "../components/Footer.jsx";

const images = import.meta.glob(
    "../assets/pageIcons/*.{png,jpg,jpeg,svg}",
    {
        eager: true,
        import: "default"
    }
);

function Monkeys() {

    const [monkeys, setMonkeys] = useState([]);

    useEffect(() => {
        fetch("/api/monkey")
            .then(response => {
                if (!response.ok)
                    throw new Error("Failed to retrieve monkeys");

                return response.json();
            })
            .then(data => setMonkeys(data))
            .catch(error => console.error(error));

    }, []);

    return (
        <div className="app">
            <div>
                <Navbar />
            </div>

            <div className="page-container">
                <div className="panel">
                    <h1>Monkeys</h1>

                    <div className="panel-content grid-layout">
                        {monkeys.map(monkey => (
                            <div className="grid-item">
                                <img src={images["../assets/pageIcons/Monkeys.png"]} alt="Monkeys"></img>
                                <p>{monkey.name}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </div>

            <div>
                <Footer />
            </div>
        </div>
    )
}

export default Monkeys