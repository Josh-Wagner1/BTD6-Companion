namespace BTD6_Companion.Server.Models
{
    public class MonkeyModel
    {
        // Universal Attributes - See UpgradeModel for specific attributes
        public int Id { get; set; }
        public string Name { get; set; }
        public string Category { get; set; }
        public double Debut { get; set; }
        public char? Hotkey { get; set; }
        public List<UpgradeModel>? Upgrades { get; set; }

        public MonkeyModel(int id, string name, string category, double debut, char? hotkey, List<UpgradeModel>? upgrades)
        {
            Id = id;
            Name = name;
            Category = category;
            Debut = debut;
            Hotkey = hotkey;
            Upgrades = upgrades;
        }
    }
}

