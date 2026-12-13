const images = import.meta.glob(
    "../assets/powers/*.{png,jpg,jpeg,svg}",
    {
        eager: true,
        import: "default"
    }
);

import monkeyMoney from "../assets/UI/currency/Bloonjamins.png"

function PowerProfileCard({ power }) {
    if (!power) return null;

    return (
        <div className="card">
            <table className="card-table">
                <tbody>
                    <tr>
                        <th colSpan="4">
                            <h2>{power.name.replaceAll("_", " ")}</h2>
                        </th>
                    </tr>

                    <tr>
                        <td colSpan="4">
                            <div className="image-icon">
                                <img
                                    src={images[`../assets/powers/${power.name}.png`]}
                                    alt={power.name}
                                />
                            </div>
                        </td>
                    </tr>

                    <tr>
                        <td colSpan="4">
                            <div className="image-text">
                                <span>{power.description}</span>
                            </div>
                        </td>
                    </tr>

                    <tr>
                        <th>Cost</th>
                        <td>
                            <div className="image-text--small">
                                <img src={monkeyMoney} alt="monkey_icon"></img>
                                ${power.cost}
                            </div>
                            {power.premiumStatus ? "(BTD6+ and BTD6 Netflix Only)" : ""}
                        </td>
                    </tr>

                    <tr>
                        <th>Quantity</th>
                        <td>{power.numPerPurchase} per purchase</td>
                    </tr>

                    <tr>
                        <th>Pro Power</th>
                        <td>{power.proStatus ? "Yes" : "No"}</td>
                    </tr>

                    {power.income != null && (
                        <tr>
                            <th>Income</th>
                            <td>${power.income}</td>
                        </tr>
                    )}

                    {power.footprint != null && (
                        <tr>
                            <th>Footprint</th>
                            <td>{power.footprint}</td>
                        </tr>
                    )}

                    {power.range != null && (
                        <tr>
                            <th>Range</th>
                            <td>{power.range}</td>
                        </tr>
                    )}

                    {power.powerPro && (
                        <tr>
                            <th>Pro Version</th>
                            <td>{power.powerPro.name.replaceAll("_", " ")}</td>
                        </tr>
                    )}

                    <tr>
                        <th>Introduced</th>
                        <td>{power.introduced}.0</td>
                    </tr>
                </tbody>
            </table>
        </div>
    );
}

export default PowerProfileCard;