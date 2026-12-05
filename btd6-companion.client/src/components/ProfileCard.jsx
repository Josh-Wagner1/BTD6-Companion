const images = import.meta.glob(
    "../assets/towerArt/upgrades/**/*.{png,jpg,jpeg,svg}",
    {
        eager: true,
        import: "default"
    }
);

function ProfileCard({ monkey }) {

    const monkeyImages = Object.entries(images)
        .filter(([path]) => path.includes(`/upgrades/${monkey.name}/`))
        .map(([path, src]) => src);

    return (
        <div className="panel">
            <h1>{monkey.name.replaceAll("_", " ")}</h1>

            {monkeyImages.map((image, index) => (
                <img key={index} src={image} alt="Monkey upgrade" />
            ))}

            <p>Category: {monkey.category}</p>

            <p>Debut: {monkey.debut}</p>

            <p>Hotkey: {monkey.hotkey}</p>
        </div>
    )
}

export default ProfileCard