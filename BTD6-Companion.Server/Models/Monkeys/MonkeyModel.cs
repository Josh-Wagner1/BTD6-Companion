using BTD6_Companion.Server.Models.Monkeys;

namespace BTD6_Companion.Server.Models.Base
{
    public class MonkeyModel
    {
        public int Id { get; set; } // PK

        public string Name { get; set; } = string.Empty;  // Loose PK
        public string Category { get; set; } = string.Empty;
        public double Debut { get; set; }
        public char? Hotkey { get; set; }

        public List<UpgradeModel>? Upgrades { get; set; }
        public List<UpgradeEffectModel>? UpgradeEffects { get; set; }

        public MonkeyModel(int id,
                           string name,
                           string category,
                           double debut,
                           char? hotkey,
                           List<UpgradeModel>? upgrades = null,
                           List<UpgradeEffectModel>? upgradeEffects = null)
        {
            Id = id;
            Name = name;
            Category = category;
            Debut = debut;
            Hotkey = hotkey;
            Upgrades = upgrades ?? new List<UpgradeModel>();
            UpgradeEffects = upgradeEffects ?? new List<UpgradeEffectModel>();
        }
    }
}

