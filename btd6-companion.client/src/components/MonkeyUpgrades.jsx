import idHelper from "../scripts/monkeyIdHelper"

const images = import.meta.glob(
    "../assets/towerArt/upgrades/**/*.{png,jpg,jpeg,svg}",
    {
        eager: true,
        import: "default"
    }
);

const uiImages = import.meta.glob(
    "../assets/UI/upgrades/*.{png,jpg,jpeg,svg}",
    {
        eager: true,
        import: "default"
    }
);

function MonkeyUpgrades({ monkey, upgrd, onUpgradeSelect }) {

    return (
        <div className="panel">
            <h2 className="panel-heading">Upgrades</h2>

            <div className="panel-content grid-layout grid-layout--5">
                {monkey.upgrades.map((upgrade, index) => (
                    <button
                        className="grid-item"
                        type="button"
                        onClick={() => onUpgradeSelect(upgrade.top, upgrade.middle, upgrade.bottom)}
                        key={index}
                    >
                        <div className="image-container">
                            <img src={uiImages[`../assets/UI/upgrades/${idHelper.getUnderlayImage(index, [upgrd.top, upgrd.middle, upgrd.bottom])}.png`]} className="base-image" alt="?" />
                            <img
                                src={images[`../assets/towerArt/upgrades/${monkey.name}/${idHelper.getImgId(upgrade.top, upgrade.middle, upgrade.bottom)}_${monkey.name}_Icon.png`]}
                                className="overlay-image"
                                alt="Upgrade_Icon"
                            />
                        </div>
                        <p>{upgrade.name}</p>
                    </button>
                ))}
            </div>
        </div>
    )
}

export default MonkeyUpgrades