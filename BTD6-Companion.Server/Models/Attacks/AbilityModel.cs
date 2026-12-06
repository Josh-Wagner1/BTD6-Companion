using System.Timers;

namespace BTD6_Companion.Server.Models.Attacks
{
    public class AbilityModel
    {
        public int Id { get; set; }
        public int UpgradeId { get; set; }

        public string Name { get; set; } = string.Empty;
        public string Type { get; set; } = "ACTIVE"; // ACTIVE or PASSIVE
        public double Duration { get; set; }
        public double? Income { get; set; }
        public double Cooldown { get; set; }
        public int? MaxUsesPerRound { get; set; }

        public List<AttackModel>? Attacks { get; set; }

        // Optional features
        public double? CooldownOverride { get; set; }
        public int? PierceOverride { get; set; }
        public int? DamageOverride { get; set; }
        public string? DamageTypeOverride { get; set; }

        public AbilityModel(int id,
                            int upgradeId,
                            string name,
                            string type,
                            double duration,
                            double income,
                            double cooldown,
                            int? maxUsesPerRound,
                            List<AttackModel>? attacks)
        {
            Id = id;
            UpgradeId = upgradeId;

            Name = name;
            Type = type;

            Duration = duration;
            Income = income;
            Cooldown = cooldown;
            MaxUsesPerRound = maxUsesPerRound;

            Attacks = attacks;
        }
    }
}
