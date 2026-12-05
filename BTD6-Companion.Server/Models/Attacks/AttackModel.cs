using BTD6_Companion.Server.Models.Attacks.Addons;

namespace BTD6_Companion.Server.Models.Attacks
{
    public class AttackModel
    {
        public int Id { get; set; } // PK
        public int UpgradeId { get; set; } // PK FK
        public string Source { get; set; } = "BASE"; // Source can be BASE, ABILITY or MISC

        public string Name { get; set; } = string.Empty;
        public double Cooldown { get; set; }
        public string Description { get; set; } = string.Empty;

        // Addon models
        public ProjectileModel? Projectile { get; set; }
        public ProjectileModel? MiniProjectile { get; set; }

        // TODO
        // Explosion model
        // DOT model
    }
}