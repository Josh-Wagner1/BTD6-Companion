import AttackAddon from "./AttackTableAddon.jsx";

function Attack({ attack }) {

    if (!attack) return null;

    return (
        <div className="attack-container">

            <table className="card-table">
                <tbody>
                    <tr>
                        <th colSpan="2">
                            <h2>{attack.name.replaceAll("_", " ")}</h2>
                        </th>
                    </tr>

                    <tr>
                        <th>Source</th>
                        <td>{attack.source}</td>
                    </tr>

                    <tr>
                        <th>Cooldown</th>
                        <td>{attack.cooldown}s</td>
                    </tr>
                </tbody>
            </table>

            <div className="vert-align vert-align--full">
                <AttackAddon
                    addon={attack.projectile}
                    title="Projectile"
                />

                <AttackAddon
                    addon={attack.miniProjectile}
                    title="Mini Projectile"
                />

                <AttackAddon
                    addon={attack.explosion}
                    title="Explosion"
                />
            </div>

        </div>
    );
}

export default Attack;