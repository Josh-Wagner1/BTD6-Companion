namespace BTD6_Companion.Server.Models.Attacks
{
    public class AttackModel
    {
        public int Id { get; set; } // PK
        public int UpgradeId { get; set; } // PK FK
        public string Source { get; set; } = "BASE"; // Source can be BASE, ABILITY, POWER or MISC

        public string Name { get; set; } = string.Empty;
        public double Cooldown { get; set; }

        // Addon models
        public AddonModel? Projectile { get; set; }
        public AddonModel? MiniProjectile { get; set; }
        public AddonModel? Explosion { get; set; }

        public AttackModel(int id,
                           int upgradeId,
                           string source,
                           string name,
                           double cooldown,
                           AddonModel? projectile,
                           AddonModel? miniProjectile = null) {
            Id = id;
            UpgradeId = upgradeId;
            Source = source;
            Name = name;
            Cooldown = cooldown;
            Projectile = projectile;
            MiniProjectile = miniProjectile;
        }
    }
}