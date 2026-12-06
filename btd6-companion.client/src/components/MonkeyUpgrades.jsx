const images = import.meta.glob(
    "../assets/towerArt/upgrades/**/*.{png,jpg,jpeg,svg}",
    {
        eager: true,
        import: "default"
    }
);

function MonkeyUpgrades({ monkey, top, middle, bottom }) {

    return (
        <div className="panel">
            <h2 className="panel-heading">Browse</h2>

            <div className="panel-content grid-layout">
                <div className="grid-item">
                    <img src={images[`../assets/towerArt/upgrades/${monkey.name}/100_${monkey.name}_Icon.png`]} alt="Monkeys"></img>
                    <p>100</p>
                </div>
            </div>
        </div>
    )
}

export default MonkeyUpgrades