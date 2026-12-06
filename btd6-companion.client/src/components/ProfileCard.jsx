const images = import.meta.glob(
    "../assets/towerArt/upgrades/**/*.{png,jpg,jpeg,svg}",
    {
        eager: true,
        import: "default"
    }
);

function ProfileCard({ monkey, imagePath, prices }) {

    return (
        <div className="card">
            <table className="card-table">
                <tbody>
                    <tr>
                        <th colSpan="4"><h2>{monkey.name.replaceAll("_", " ")}</h2></th>
                    </tr>
                    <tr>
                        <td colSpan="4">
                            <div className="image-icon">
                                <img src={images[`../assets/towerArt/upgrades/${monkey.name}/${imagePath}_${monkey.name}.png`]} alt={monkey.name}></img>
                            </div>
                        </td>
                    </tr>
                    <tr>
                        <td colSpan="4">
                            <div className="image-text">
                                <img src={images[`../assets/towerArt/upgrades/${monkey.name}/${imagePath}_${monkey.name}_Icon.png`]} alt="{monkey.name}_icon"></img>
                                <span>Throws a single dart at nearby Bloons. Short range and low pierce but cheap.</span>
                            </div>
                        </td>
                    </tr>
                    <tr>
                        <th>Category</th>
                        <td>{monkey.category}</td>
                    </tr>
                    <tr>
                        <th>Cost</th>
                        <td>${prices[0]} - Easy<br />${prices[1]} - Medium<br />${prices[2]} - Hard<br />${prices[3]} - Impoppable<br /></td>
                    </tr>
                    <tr>
                        <th>Hotkey</th>
                        <td>{monkey.hotkey}</td>
                    </tr>
                    <tr>
                        <th>Introduced</th>
                        <td>{monkey.debut}.0</td>
                    </tr>
                </tbody>
            </table>
            

            
            
        </div>
    )
}

export default ProfileCard