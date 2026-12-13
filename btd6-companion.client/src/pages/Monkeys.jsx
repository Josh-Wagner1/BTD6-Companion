import { Link } from "react-router";
import { useMonkeys } from "../hooks/useMonkeys";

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
    const { monkeys, loading, error } = useMonkeys();

    // TODO add proper loading and error handling pages
    if (loading) return <p>Loading...</p>;
    if (error) return <p>{error}</p>;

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