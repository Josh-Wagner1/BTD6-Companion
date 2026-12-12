import { useState, useEffect } from "react";
import { Link } from "react-router";
import Navbar from "../components/Navbar.jsx";
import Footer from "../components/Footer.jsx";

const images = import.meta.glob(
    "../assets/towerArt/icon/*.{png,jpg,jpeg,svg}",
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
                <h1 className="heading-underline">Monkeys</h1>

                <div className="panel panel--blank">
                    <h2 className="panel-heading panel-heading--blank">Primary</h2>

                    <div className="panel-content panel-content--blank grid-layout">
                        {monkeys
                            .filter(monkey => monkey.category === "Primary")
                            .map(monkey => (
                                <Link
                                    to={`/monkeys/${encodeURIComponent(monkey.name)}`}
                                >
                                    <div className="grid-item grid-item--blank">
                                        <img src={images[`../assets/towerArt/icon/${monkey.name}.png`]} alt={monkey.name}></img>
                                        <p>{monkey.name.replaceAll("_", " ")}</p>
                                    </div>
                                </Link>
                        ))}
                    </div>
                </div>
                <div className="panel panel--blank">
                    <h2 className="panel-heading panel-heading--blank">Millitary</h2>

                    <div className="panel-content panel-content--blank grid-layout">
                        {monkeys
                            .filter(monkey => monkey.category === "Military")
                            .map(monkey => (
                                <Link
                                    to={`/monkeys/${encodeURIComponent(monkey.name)}`}
                                >
                                    <div className="grid-item grid-item--blank">
                                        <img src={images[`../assets/towerArt/icon/${monkey.name}.png`]} alt={monkey.name}></img>
                                        <p>{monkey.name.replaceAll("_", " ")}</p>
                                    </div>
                                </Link>
                            ))}
                    </div>
                </div>
                <div className="panel panel--blank">
                    <h2 className="panel-heading panel-heading--blank">Magic</h2>

                    <div className="panel-content panel-content--blank grid-layout">
                        {monkeys
                            .filter(monkey => monkey.category === "Magic")
                            .map(monkey => (
                                <Link
                                    to={`/monkeys/${encodeURIComponent(monkey.name)}`}
                                >
                                    <div className="grid-item grid-item--blank">
                                        <img src={images[`../assets/towerArt/icon/${monkey.name}.png`]} alt={monkey.name}></img>
                                        <p>{monkey.name.replaceAll("_", " ")}</p>
                                    </div>
                                </Link>
                            ))}
                    </div>
                </div>
                <div className="panel panel--blank">
                    <h2 className="panel-heading panel-heading--blank">Support</h2>

                    <div className="panel-content panel-content--blank grid-layout">
                        {monkeys
                            .filter(monkey => monkey.category === "Support")
                            .map(monkey => (
                                <Link
                                    to={`/monkeys/${encodeURIComponent(monkey.name)}`}
                                >
                                    <div className="grid-item grid-item--blank">
                                        <img src={images[`../assets/towerArt/icon/${monkey.name}.png`]} alt={monkey.name}></img>
                                        <p>{monkey.name.replaceAll("_", " ")}</p>
                                    </div>
                                </Link>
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