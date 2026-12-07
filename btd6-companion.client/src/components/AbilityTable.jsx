import Attack from "./AttackTable.jsx";

function AbilityTable({ ability }) {

    if (!ability) return null;

    return (
        <div className="ability-container">

            <table className="card-table">
                <tbody>
                    <tr>
                        <th colSpan="2">
                            <h2>{ability.name.replaceAll("_", " ")}</h2>
                        </th>
                    </tr>

                    <tr>
                        <th>Type</th>
                        <td>{ability.type}</td>
                    </tr>

                    <tr>
                        <th>Duration</th>
                        <td>{ability.duration}s</td>
                    </tr>

                    {ability.income != null && (
                        <tr>
                            <th>Income</th>
                            <td>${ability.income}</td>
                        </tr>
                    )}

                    <tr>
                        <th>Cooldown</th>
                        <td>{ability.cooldown}s</td>
                    </tr>

                    {ability.maxUsesPerRound != null && (
                        <tr>
                            <th>Max Uses Per Round</th>
                            <td>{ability.maxUsesPerRound}</td>
                        </tr>
                    )}

                    {ability.cooldownOverride != null && (
                        <tr>
                            <th>Cooldown Override</th>
                            <td>{ability.cooldownOverride}s</td>
                        </tr>
                    )}

                    {ability.pierceOverride != null && (
                        <tr>
                            <th>Pierce Override</th>
                            <td>{ability.pierceOverride}</td>
                        </tr>
                    )}

                    {ability.damageOverride != null && (
                        <tr>
                            <th>Damage Override</th>
                            <td>{ability.damageOverride}</td>
                        </tr>
                    )}

                    {ability.damageTypeOverride != null && (
                        <tr>
                            <th>Damage Type Override</th>
                            <td>{ability.damageTypeOverride}</td>
                        </tr>
                    )}
                </tbody>
            </table>

            {(ability.attacks ?? []).length > 0 && (
                <div className="ability-attacks">
                    {ability.attacks.map(attack => (
                        <Attack
                            key={attack.id}
                            attack={attack}
                        />
                    ))}
                </div>
            )}

        </div>
    );
}

export default AbilityTable;