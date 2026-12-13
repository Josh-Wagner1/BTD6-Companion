import { useGifts } from "../hooks/useGifts";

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

    const { gifts, loading, error } = useGifts();

    // TODO add proper loading and error handling pages
    if (loading) return <p>Loading...</p>;
    if (error) return <p>{error}</p>;

    return (
        <div className="app">
            <div>
                <Navbar />
            </div>

            <div className="page-container">
                <h1 className="heading-underline">Gift Codes</h1>
                <div className="panel panel--blank">
                    <p>Gift codes are a feature in Bloons TD 6 that allows the player to earn in-game items by redeeming certain codes. Codes are distributed through official social media outlets. Each code can only be redeemed once, and most codes are discontinued and stop working after a certain point in time. Codes are not case-sensitive.</p>
                    <p>Certain characters, such as Hyphens, are ignored when entering the code. </p>
                </div>

                <h2 className="heading-underline">Available</h2>
                <div className="panel panel--blank left-align">
                    <table className="card-table card-table--wrap">
                        <tbody>
                            <tr>
                                <th>Code</th>
                                <th>Reward</th>
                                <th>Source</th>
                                <th>Available since</th>
                            </tr>

                            {gifts
                                .filter(gift => gift.expired === null)
                                .map(gift => (
                                    <tr>
                                        <td>
                                            <code>{gift.code}</code>
                                        </td>
                                        <td>
                                            {gift.monkeyMoney != null && gift.monkeyMoney > 0 && (
                                                <div className="image-text--small">
                                                    <img src={monkeyMoney}></img>
                                                    <p>{gift.monkeyMoney} Monkey Money</p>
                                                </div>
                                            )}
                                            {gift.powers.map((power, index) => (
                                                <div className="image-text--small" key={index}>
                                                    <img src={powerImgs[`../assets/powers/${power.name}.png`]} alt="Power"></img>
                                                    <p>{power.name.replaceAll("_", " ")}</p>
                                                </div>
                                            ))}
                                            {gift.instas.map((insta, index) => (
                                                <div className="image-text--small" key={index}>
                                                    <img src={instaImgs[`../assets/towerArt/instas/${insta.name}/${insta.pathCode}_${insta.name}_Insta.png`]} alt="Insta"></img>
                                                    <p>{insta.name.replaceAll("_", " ")}</p>
                                                </div>
                                            ))}
                                        </td>
                                        <td>
                                            <p>{gift.source}</p>
                                        </td>
                                        <td>
                                            <p>
                                                {new Date(gift.available).toLocaleDateString("en-AU", {
                                                    day: "2-digit",
                                                    month: "long",
                                                    year: "numeric"
                                                })}
                                            </p>
                                        </td>
                                    </tr>
                                ))}
                        </tbody>
                    </table>
                </div>

                <h2 className="heading-underline">Expired</h2>
                <div className="panel panel--blank left-align">
                    <table className="card-table card-table--wrap">
                        <tbody>
                            <tr>
                                <th>Code</th>
                                <th>Reward</th>
                                <th>Source</th>
                                <th>Availability</th>
                            </tr>

                            {gifts
                                .filter(gift => gift.expired !== null)
                                .map(gift => (
                                    <tr>
                                        <td>
                                            <code>{gift.code}</code>
                                        </td>
                                        <td>
                                            {gift.monkeyMoney != null && gift.monkeyMoney > 0 && (
                                                <div className="image-text--small">
                                                    <img src={monkeyMoney}></img>
                                                    <p>{gift.monkeyMoney} Monkey Money</p>
                                                </div>
                                            )}
                                            {gift.powers.map((power, index) => (
                                                <div className="image-text--small" key={index}>
                                                    <img src={powerImgs[`../assets/powers/${power.name}.png`]} alt="Power"></img>
                                                    <p>{power.name.replaceAll("_", " ")}</p>
                                                </div>
                                            ))}
                                            {gift.instas.map((insta, index) => (
                                                <div className="image-text--small" key={index}>
                                                    <img src={instaImgs[`../assets/towerArt/instas/${insta.name}/${insta.pathCode}_${insta.name}_Insta.png`]} alt="Insta"></img>
                                                    <p>{insta.name.replaceAll("_", " ")}</p>
                                                </div>
                                            ))}
                                        </td>
                                        <td>
                                            <p>{gift.source}</p>
                                        </td>
                                        <td>
                                            <p>
                                                {new Date(gift.available).toLocaleDateString("en-AU", {
                                                    day: "2-digit",
                                                    month: "long",
                                                    year: "numeric"
                                                })} -
                                                {new Date(gift.expired).toLocaleDateString("en-AU", {
                                                    day: "2-digit",
                                                    month: "long",
                                                    year: "numeric"
                                                })}
                                            </p>
                                        </td>
                                    </tr>
                                ))}
                        </tbody>
                    </table>
                </div>
            </div>

            <div>
                <Footer />
            </div>
        </div>
    )
}

export default GiftCodes;