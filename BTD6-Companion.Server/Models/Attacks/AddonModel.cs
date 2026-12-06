namespace BTD6_Companion.Server.Models.Attacks
{
    public class AddonModel
    {
        public int Id { get; set; } // PK
        public int UpgradeId { get; set; } // PK FK

        public int Count { get; set; }
        public int Angle { get; set; }

        public int Pierce { get; set; }
        public int Damage { get; set; }
        public string DamageType { get; set; }

        public double Speed { get; set; }
        public double Lifespan { get; set; }
        public double Radius { get; set; }

        // DOT effects
        public double? Duration { get; set; }
        public double? Interval { get; set; }
        public int? Layers { get; set; }

        public List<string>? Tags { get; set; }

        public AddonModel(
        int id,
        int upgradeId,
        int count,
        int angle,
        int pierce,
        int damage,
        string damageType,
        double speed,
        double lifespan,
        double radius,
        double? duration = null,
        double? interval = null,
        int? layers = null,
        List<string>? tags = null)
        {
            Id = id;
            UpgradeId = upgradeId;
            Count = count;
            Angle = angle;
            Pierce = pierce;
            Damage = damage;
            DamageType = damageType;
            Speed = speed;
            Lifespan = lifespan;
            Radius = radius;
            Duration = duration;
            Interval = interval;
            Layers = layers;
            Tags = tags ?? new List<string>();
        }
    }
}
