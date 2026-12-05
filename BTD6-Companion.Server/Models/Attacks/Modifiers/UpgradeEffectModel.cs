namespace BTD6_Companion.Server.Models
{
    public class UpgradeEffectModel
    {
        public int Id { get; set; } // PK
        public int UpgradeId { get; set; } // PK FK

        public string Addon { get; set; } = "Projectile";
        public string Stat { get; set; } = string.Empty;
        public string Operation { get; set; } = "ADD";
        public double Value { get; set; }

        public List<UpgradeConditionModel>? Conditions { get; set; } = new List<UpgradeConditionModel>();

        public UpgradeEffectModel(int id, int upgradeId, string addon, string stat, string operation, double value, List<UpgradeConditionModel> conditions) {
            Id = id;
            UpgradeId = upgradeId;
            Addon = addon;
            Stat = stat;
            Value = value;
            Conditions = conditions;
        }
    }
}