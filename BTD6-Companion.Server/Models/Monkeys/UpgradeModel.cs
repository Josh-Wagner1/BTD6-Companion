using BTD6_Companion.Server.Models.Attacks;
using System.Diagnostics;
using System.Globalization;

namespace BTD6_Companion.Server.Models.Monkeys
{
    public class UpgradeModel
    {
        public int Id { get; set; } // PK
        public int MonkeyId { get; set; } // PK FK

        public string Name { get; set; } = string.Empty;
        public string Description { get; set; } = string.Empty;

        public int Path { get; set; }
        public int Tier { get; set; }
        public List<double> Costs { get; set; } = [0, 0, 0, 0];

        public double FootprintRadius { get; set; }
        public double Range { get; set; }

        public List<AttackModel>? Attacks { get; set; }
        public List<AbilityModel>? Abilities { get; set; }

        public UpgradeModel(int id,
                            int monkeyId,
                            string name,
                            string description,
                            int path,
                            int tier,
                            List<double> costs,
                            double footprintRadius,
                            List<AttackModel>? attacks,
                            List<AbilityModel>? abilities)
        {
            Id = id;
            MonkeyId = monkeyId;
            
            Name = name;
            Description = description;

            Path = path;
            Tier = tier;
            Costs = costs;

            FootprintRadius = footprintRadius;
            
            Attacks = attacks;
            Abilities = abilities;
        }
    }
}
