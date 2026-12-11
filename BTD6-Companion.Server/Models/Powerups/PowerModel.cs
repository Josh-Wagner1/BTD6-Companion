using BTD6_Companion.Server.Models.Attacks;
using System.Globalization;

namespace BTD6_Companion.Server.Models.Powerups
{
    public class PowerModel
    {
        public int Id { get; set; }
        public string Name { get; set; }

        public bool ProStatus {  get; set; }
        public bool PremiumStatus { get; set; }

        public string Description { get; set; }
        public int Cost { get; set; } // in Monkey Money
        public int NumPerPurchase { get; set; }
        public double Introduced { get; set; }

        public int? Income { get; set; }
        public int? Footprint { get; set; }
        public int? Range { get; set; }

        // Optional Addons
        public PowerModel? PowerPro { get; set; }
        public List<AttackModel>? Attacks { get; set; }
        public List<AbilityModel>? Abilities { get; set; }

        public PowerModel(int id,
                          string name,
                          bool proStatus,
                          bool premiumStatus,
                          string description,
                          int cost,
                          int numPerPurchase,
                          double introduced,
                          int? income = null,
                          int? footprint = null,
                          int? range = null,
                          PowerModel? powerPro = null,
                          List<AttackModel>? attacks = null,
                          List<AbilityModel>? abilities = null
                          )
        {
            Id = id;
            Name = name;
            ProStatus = proStatus;
            PremiumStatus = premiumStatus;
            Description = description;
            Cost = cost;
            NumPerPurchase = numPerPurchase;
            Introduced = introduced;
            Income = income;
            Footprint = footprint;
            PowerPro = powerPro;
            Attacks = attacks ?? new List<AttackModel>();
            Abilities = abilities ?? new List<AbilityModel>();
        }

    }
}
