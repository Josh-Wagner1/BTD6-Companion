import { useState } from "react";
import { usePowers } from "../hooks/usePowers";

import Navbar from "../components/Navbar.jsx";
import Footer from "../components/Footer.jsx";
import ProfileCard from "../components/PowerProfileCard.jsx";
import Attack from "../components/AttackTable.jsx";
import AbilityTable from "../components/AbilityTable.jsx";

const powerImgs = import.meta.glob(
    "../assets/powers/*.{png,jpg,jpeg,svg}",
    {
        eager: true,
        import: "default"
    }
);

function Powers() {

    const { powers, loading, error } = usePowers();
    const [power, setPower] = useState(null);

    // TODO add proper loading and error handling pages
    if (loading) return <p>Loading...</p>;
    if (error) return <p>{error}</p>;

    const onPowerSelect = (power) => {
        setPower(power);
    }

    return (
        <div className="app">
            <div>
                <Navbar />
            </div>

            <div className="page-container">
                <h1 className="heading-underline">Powers</h1>
                <div className="panel panel--blank">
                    <p>Powers are consumable items with various strong albiet temporary effects that normal towers and upgrades cannot provide.</p>
                    <p>They can be aquired through quest/event rewards or purchasing them directly with monkey money or through an IAP bundle.</p>
                </div>

                <h2 className="heading-underline">All powers</h2>
                <div className="panel panel--blank">
                    <div className="panel-content panel-content--blank grid-layout">
                        {powers.map((power, index) => (
                            <button
                                className="grid-item grid-item--blank"
                                type="button"
                                onClick={() => onPowerSelect(power)}
                                key={index}
                            >
                                <img src={powerImgs[`../assets/powers/${power.name}.png`]} alt={power.name}></img>
                                <p>{power.name.replaceAll("_", " ")}</p>
                            </button>
                        ))}
                    </div>
                </div>

                <div className="panel panel--blank">
                    <div className="vert-align">
                        <ProfileCard power={power} />
                        {(power?.attacks ?? []).map(attack => (
                            <Attack key={attack.id} attack={attack} />
                        ))}
                        {(power?.abilities ?? []).map(ability => (
                            <AbilityTable
                                key={ability.id}
                                ability={ability}
                            />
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

export default Powers;