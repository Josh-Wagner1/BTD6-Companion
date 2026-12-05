namespace BTD6_Companion.Server.Models
{
    public class UpgradeConditionModel
    {
        public int Id { get; set; } // PK
        public int UpgradeEffectId { get; set; } // PK FK

        public double Override { get; set; }

        public int RequiredTopPath { get; set; }
        public int RequiredMiddlePath { get; set; }
        public int RequiredBottomPath { get; set; }

        public UpgradeConditionModel(int id, int upgradeEffectId, double value, int requiredTopPath, int requiredMiddlePath, int requiredBottomPath)
        {
            Id = id;
            UpgradeEffectId = upgradeEffectId;
            Override = value;
            RequiredTopPath = requiredTopPath;
            RequiredMiddlePath = requiredMiddlePath;
            RequiredBottomPath = requiredBottomPath;
        }
    }
}