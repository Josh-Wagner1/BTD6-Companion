import { useState, useEffect } from "react";
import { useParams } from "react-router";

import Navbar from "../components/Navbar.jsx";
import Footer from "../components/Footer.jsx";
import ProfileCard from "../components/ProfileCard.jsx";
import MonkeyUpgrades from "../components/MonkeyUpgrades.jsx";

import UpgradeContainer from "../assets/UI/UpgradeContainer.png";
import UpgradeContainerT5 from "../assets/UI/UpgradeContainerT5.png";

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

    var upgrade = monkey.upgrades.find(upgrade => upgrade.path === 0 && upgrade.tier === 0);
    var top, middle, bottom = 0;

    return (
        <div className="app">
            <div>
                <Navbar />
            </div>

            <div className="page-container">
                <div className="vert-align">
                    <MonkeyUpgrades monkey={monkey} top={top} middle={middle} bottom={bottom} />
                    <ProfileCard monkey={monkey} imagePath={"000"} prices={upgrade.costs} />
                </div>
            </div>

            <div>
                <Footer />
            </div>
        </div>
    );
}

export default MonkeyProfile