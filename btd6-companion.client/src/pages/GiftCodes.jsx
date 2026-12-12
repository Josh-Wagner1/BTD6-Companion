import { useState, useEffect } from "react";

import Navbar from "../components/Navbar.jsx";
import Footer from "../components/Footer.jsx";

import monkeyMoney from "../assets/UI/currency/Bloonjamins.png"

const instaImgs = import.meta.glob(
    "../assets/towerArt/instas/**/*.{png,jpg,jpeg,svg}",
    {
        eager: true,
        import: "default"
    }
);

const powerImgs = import.meta.glob(
    "../assets/powers/*.{png,jpg,jpeg,svg}",
    {
        eager: true,
        import: "default"
    }
);

function GiftCodes() {

    const [giftCodes, setGiftCodes] = useState(null);

    const [error, setError] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const controller = new AbortController();

        async function fetchGiftCodes() {
            try {
                setLoading(true);
                setError(null);
                setGiftCodes(null);

                const response = await fetch(`/api/gift/all`, {
                    signal: controller.signal
                });

                if (!response.ok) {
                    throw new Error(
                        response.status === 404
                            ? "Gift codes not found."
                            : `Failed to load Gift Codes (${response.status}).`
                    );
                }

                const data = await response.json();

                if (!data) {
                    throw new Error("No gift code data was returned.");
                }

                setGiftCodes(data);

            } catch (err) {
                if (err.name !== "AbortError") {
                    setError(err.message);
                    console.error("Failed to fetch gift codes:", err);
                }
            } finally {
                if (!controller.signal.aborted) {
                    setLoading(false);
                }
            }
        }

        fetchGiftCodes();

        return () => controller.abort();

    }, []);

    // Handle loading and errors before accessing monkey properties
    if (loading) {
        return <p>Loading gift codes...</p>;
    }

    if (error) {
        return <p>Unable to load gift codes: {error}</p>;
    }

    if (!giftCodes) {
        return <p>Gift Codes are unavailable.</p>;
    }

    return (
        <div className="app">
            <div>
                <Navbar />
            </div>

            <div className="page-container">
                <h1 className="heading-underline">Gift Codes</h1>
                <p>Gift codes are a feature in Bloons TD 6, Bloons TD Battles 2, Bloons Card Storm, and Bloons Blitz that allows the player to earn in-game items by redeeming certain codes. Codes are distributed through official social media outlets. Each code can only be redeemed once, and most codes are discontinued and stop working after a certain point in time. Codes are not case-sensitive.</p>
                <p>Certain characters, such as Hyphens, are ignored when entering the code. </p>

                <h2 className="heading-underline">Available</h2>
                <table className="card-table">
                    <tbody>
                        <tr>
                            <th>Code</th>
                            <th>Reward</th>
                            <th>Source</th>
                            <th>Available since</th>
                        </tr>

                        {giftCodes
                            .filter(giftCode => giftCode.expired === null)
                            .map(giftCode => (
                                <tr>
                                    <td>
                                        <code>{giftCode.code}</code>
                                    </td>
                                    <td>
                                        <div className="image-text--small vert-align">
                                            <img src={monkeyMoney}></img>
                                            <p>{giftCode.monkeyMoney} Monkey Money</p>
                                        </div>
                                        {giftCode.powers.map((power, index) => (
                                            <div className="image-text--small vert-align" key={index}>
                                                <img src={powerImgs[`../assets/powers/${power.name}.png`]} alt="Power"></img>
                                                <p>{power.name.replaceAll("_", " ")}</p>
                                            </div>
                                        ))}
                                        {giftCode.instas.map((insta, index) => (
                                            <div className="image-text--small vert-align" key={index}>
                                                <img src={instaImgs[`../assets/towerArt/instas/${insta.name}/${insta.pathCode}_${insta.name}_Insta.png`]} alt="Insta"></img>
                                                <p>{insta.name.replaceAll("_", " ")}</p>
                                            </div>
                                        ))}
                                    </td>
                                    <td>
                                        <p>{giftCode.source}</p>
                                    </td>
                                    <td>
                                        <p>{giftCode.available}</p>
                                    </td>
                                </tr>
                            ))}
                    </tbody>
                </table>

            </div>

            <div>
                <Footer />
            </div>
        </div>
    )
}

export default GiftCodes;