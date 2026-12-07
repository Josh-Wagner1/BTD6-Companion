import { useState, useEffect } from "react";
import { useParams } from "react-router";

import Navbar from "../components/Navbar.jsx";
import Footer from "../components/Footer.jsx";
import ProfileCard from "../components/ProfileCard.jsx";
import MonkeyUpgrades from "../components/MonkeyUpgrades.jsx";
import Attack from "../components/AttackTable.jsx";
import AbilityTable from "../components/AbilityTable.jsx";
import idHelper from "../scripts/monkeyIdHelper"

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
    const [upgrade, setUpgrade] = useState({
        top: 0,
        middle: 0,
        bottom: 0
    });

    const [error, setError] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const controller = new AbortController();

        async function fetchMonkey() {
            try {
                setLoading(true);
                setError(null);
                setMonkey(null);

                const response = await fetch(`/api/monkey/${name}`, {
                    signal: controller.signal
                });

                if (!response.ok) {
                    throw new Error(
                        response.status === 404
                            ? "Monkey not found."
                            : `Failed to load monkey (${response.status}).`
                    );
                }

                const data = await response.json();

                if (!data) {
                    throw new Error("No monkey data was returned.");
                }

                setMonkey(data);

            } catch (err) {
                if (err.name !== "AbortError") {
                    setError(err.message);
                    console.error("Failed to fetch monkey:", err);
                }
            } finally {
                if (!controller.signal.aborted) {
                    setLoading(false);
                }
            }
        }

        fetchMonkey();

        return () => controller.abort();

    }, [name]);
    
    
    const handleUpgradeSelect = (top, middle, bottom) => {
        setUpgrade(current => {
            // Clicking the currently selected upgrade resets to base.
            if (
                current.top === top &&
                current.middle === middle &&
                current.bottom === bottom
            ) {
                return { top: 0, middle: 0, bottom: 0 };
            }

            return { top, middle, bottom };
        });
    };

    // Handle loading and errors before accessing monkey properties
    if (loading) {
        return <p>Loading monkey profile...</p>;
    }

    if (error) {
        return <p>Unable to load monkey profile: {error}</p>;
    }

    if (!monkey) {
        return <p>Monkey profile unavailable.</p>;
    }

    const selectedUpgrade =
        upgrade.top === 0 && upgrade.middle === 0 && upgrade.bottom === 0
            ? monkey.base
            : monkey.upgrades.find(u =>
                u.top === upgrade.top &&
                u.middle === upgrade.middle &&
                u.bottom === upgrade.bottom
            ) ?? monkey.base;

    return (
        <div className="app">
            <div>
                <Navbar />
            </div>

            <div className="page-container">

                <h1 className="panel-heading panel-heading--blank">{monkey.name.replaceAll("_", " ") }</h1>

                <div className="vert-align">
                    <MonkeyUpgrades monkey={monkey} onUpgradeSelect={handleUpgradeSelect} />
                    <ProfileCard
                        monkey={monkey}
                        upgrade={selectedUpgrade}
                        imagePath={upgrade
                            ? idHelper.getImgId(upgrade.top, upgrade.middle, upgrade.bottom)
                            : "000"}
                        prices={selectedUpgrade.costs ?? monkey.base?.costs ?? [0, 0, 0, 0]}
                    />
                </div>

                <div className="panel">
                    <div className="vert-align">
                        {(selectedUpgrade?.attacks ?? []).map(attack => (
                            <Attack key={attack.id} attack={attack}/>
                        ))}
                        {(selectedUpgrade?.abilities ?? []).map(ability => (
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
    );
}

export default MonkeyProfile