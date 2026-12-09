import { useState, useEffect } from "react";
import { useParams } from "react-router";

import Navbar from "../components/Navbar.jsx";
import Footer from "../components/Footer.jsx";
import ProfileCard from "../components/ProfileCard.jsx";
import MonkeyUpgrades from "../components/MonkeyUpgrades.jsx";
import Attack from "../components/AttackTable.jsx";
import AbilityTable from "../components/AbilityTable.jsx";
import idHelper from "../scripts/monkeyIdHelper"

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
    
    
    const handleUpgradeSelect = (Top, Middle, Bottom) => {
        setUpgrade(current => {
            const currentUpgrade = current ?? {
                top: 0,
                middle: 0,
                bottom: 0
            };

            // Identify the selected path
            const path = Top > 0 ? "top" :
                Middle > 0 ? "middle" :
                    Bottom > 0 ? "bottom" : null;

            if (!path) return currentUpgrade;

            const selectedTier = Math.max(Top, Middle, Bottom);

            // Clicking the same tier deselects that path
            const newUpgrade = {
                ...currentUpgrade,
                [path]: currentUpgrade[path] === selectedTier
                    ? 0
                    : selectedTier
            };

            const upgrades = Object.values(newUpgrade);

            // Validate tier limits
            if (upgrades.some(tier => tier < 0 || tier > 5)) {
                return currentUpgrade;
            }

            // Maximum two paths
            if (upgrades.filter(tier => tier > 0).length > 2) {
                return currentUpgrade;
            }

            // Only one path can exceed tier 2
            if (upgrades.filter(tier => tier > 2).length > 1) {
                return currentUpgrade;
            }

            return newUpgrade;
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

    const selectedPath = upgrade ?? {
        top: 0,
        middle: 0,
        bottom: 0
    };

    const highestTier = Math.max(
        selectedPath.top,
        selectedPath.middle,
        selectedPath.bottom
    );

    const selectedUpgrade =
        highestTier === 0
            ? monkey.base
            : monkey.upgrades?.find(u =>
                (
                    selectedPath.top === highestTier &&
                    u.top === highestTier &&
                    u.middle === 0 &&
                    u.bottom === 0
                ) ||
                (
                    selectedPath.middle === highestTier &&
                    u.top === 0 &&
                    u.middle === highestTier &&
                    u.bottom === 0
                ) ||
                (
                    selectedPath.bottom === highestTier &&
                    u.top === 0 &&
                    u.middle === 0 &&
                    u.bottom === highestTier
                )
            ) ?? monkey.base;

    return (
        <div className="app">
            <div>
                <Navbar />
            </div>

            <div className="page-container">

                <h1 className="panel-heading panel-heading--blank">{monkey.name.replaceAll("_", " ") }</h1>

                <div className="vert-align">
                    <MonkeyUpgrades monkey={monkey} upgrd={upgrade} onUpgradeSelect={handleUpgradeSelect} />
                    <ProfileCard
                        monkey={monkey}
                        upgrade={selectedUpgrade}
                        imagePath={upgrade
                            ? idHelper.getImgId(selectedUpgrade.top, selectedUpgrade.middle, selectedUpgrade.bottom)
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