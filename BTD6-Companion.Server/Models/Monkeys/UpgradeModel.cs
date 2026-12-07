using BTD6_Companion.Server.Models.Attacks;
using System.Diagnostics;
using System.Globalization;
using System.Timers;

namespace BTD6_Companion.Server.Models.Monkeys
{
    public class UpgradeModel
    {
        public int Id { get; set; } // PK
        public int MonkeyId { get; set; } // PK FK

        public string Name { get; set; } = string.Empty;
        public string Description { get; set; } = string.Empty;

        // Tiers
        public int Top { get; set; }
        public int Middle { get; set; }
        public int Bottom { get; set; }

        public List<double> Costs { get; set; } = [0, 0, 0, 0];

        public double FootprintRadius { get; set; }
        public double Range { get; set; }

        public List<AttackModel>? Attacks { get; set; }
        public List<AbilityModel>? Abilities { get; set; }

        public UpgradeModel(int id,
                            int monkeyId,
                            string name,
                            string description,
                            int top,
                            int middle,
                            int bottom,
                            List<double> costs,
                            double footprintRadius,
                            List<AttackModel>? attacks,
                            List<AbilityModel>? abilities)
        {
            Id = id;
            MonkeyId = monkeyId;
            
            Name = name;
            Description = description;

            Top = top;
            Middle = middle;
            Bottom = bottom;
            Costs = costs;

            FootprintRadius = footprintRadius;
            
            Attacks = attacks ?? new List<AttackModel>();
            Abilities = abilities ?? new List<AbilityModel>();
        }
    }
}
