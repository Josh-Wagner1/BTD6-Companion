namespace BTD6_Companion.Server.Models.Attacks
{
    public class AbilityModel
    {
        public int Id { get; set; }
        public int UpgradeId { get; set; }

        public string Name { get; set; } = string.Empty;
        public string Type { get; set; } = "ACTIVE"; // ACTIVE or PASSIVE
        public double Duration { get; set; }
        public double Income { get; set; }
        public double Cooldown { get; set; }
        public int maxUsesPerRound { get; set; }

        public List<AttackModel>? Attacks { get; set; }
    }
}
