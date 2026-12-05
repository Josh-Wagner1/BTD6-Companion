namespace BTD6_Companion.Server.Models.Attacks.Addons
{
    public class ProjectileModel
    {
        public int Id { get; set; } // PK
        public int UpgradeId { get; set; } // PK FK

        public int Count { get; set; }
        public int Angle { get; set; }

        public int Pierce { get; set; }
        public int Damage { get; set; }
        public string DamageType { get; set; } = string.Empty;

        public double Speed { get; set; }
        public double Lifespan { get; set; }
        public double Radius { get; set; }
        public List<string> Tags { get; set; } = new List<string>();
    }
}
