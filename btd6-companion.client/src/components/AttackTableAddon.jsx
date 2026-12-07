function AttackAddon({ addon, title }) {

    if (!addon) return null;

    return (
        <table className="card-table">
            <tbody>
                <tr>
                    <th colSpan="2">
                        <h3>{title}</h3>
                    </th>
                </tr>

                <tr>
                    <th>Count</th>
                    <td>{addon.count}</td>
                </tr>
                <tr>
                    <th>Angle</th>
                    <td>{addon.angle}°</td>
                </tr>
                <tr>
                    <th>Pierce</th>
                    <td>{addon.pierce}</td>
                </tr>
                <tr>
                    <th>Damage</th>
                    <td>{addon.damage}</td>
                </tr>
                <tr>
                    <th>Damage Type</th>
                    <td>{addon.damageType}</td>
                </tr>
                <tr>
                    <th>Speed</th>
                    <td>{addon.speed}</td>
                </tr>
                <tr>
                    <th>Lifespan</th>
                    <td>{addon.lifespan}</td>
                </tr>
                <tr>
                    <th>Radius</th>
                    <td>{addon.radius}</td>
                </tr>

                {addon.duration != null && (
                    <tr>
                        <th>Duration</th>
                        <td>{addon.duration}</td>
                    </tr>
                )}

                {addon.interval != null && (
                    <tr>
                        <th>Interval</th>
                        <td>{addon.interval}</td>
                    </tr>
                )}

                {addon.layers != null && (
                    <tr>
                        <th>Layers</th>
                        <td>{addon.layers}</td>
                    </tr>
                )}

                {addon.tags?.length > 0 && (
                    <tr>
                        <th>Tags</th>
                        <td>{addon.tags.join(", ")}</td>
                    </tr>
                )}
            </tbody>
        </table>
    );
}

export default AttackAddon;