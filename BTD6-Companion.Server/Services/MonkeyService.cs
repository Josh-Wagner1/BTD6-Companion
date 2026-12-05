using BTD6_Companion.Server.Models;
using BTD6_Companion.Server.Models.Attacks;
using BTD6_Companion.Server.Models.Base;
using BTD6_Companion.Server.Models.Monkeys;

namespace BTD6_Companion.Server.Services
{
    public class MonkeyService
    {
        private static readonly List<UpgradeModel> upgrades = new List<UpgradeModel>()
        {
            new UpgradeModel(0, 1, "Dart Monkey", "Throws a single dart at nearby Bloons. Short range and low pierce but cheap.", 0, 0, [170, 200, 215, 240], 6, [], []),
            new UpgradeModel(1, 1, "Sharp Shots", "Can pop 1 extra Bloon per shot.", 1, 1, [120, 140, 150, 165], 6, [], []),
            new UpgradeModel(2, 1, "Razor Sharp Shots", "Can pop 2 more Bloons per shot.", 1, 2, [170, 200, 215, 240], 6, [], []),
            new UpgradeModel(3, 1, "Spike-o-pult", "Converts the Dart Monkey into a slower attacking Spike-o-pult that hurls large spiked balls. Each ball can pop lots of Bloons and rebounds off obstacles.", 1, 3, [275, 320, 345, 385], 6, [], []),
            new UpgradeModel(4, 1, "Juggernaut", "Hurls a giant spiked ball that pops Lead and excels at crushing Ceramic and Fortified Bloons.", 1, 4, [1530, 1800, 1945, 2160], 6, [], []),
            new UpgradeModel(5, 1, "Ultra-Juggernaut", "Gigantic spiked ball splits twice into 6 Juggernaut balls for even more destructive power against Ceramic, Fortified and Lead Bloons.", 1, 5, [12750, 15000, 16200, 18000], 6, [], []),
        };
        private static readonly List<AttackModel> attacks = new List<AttackModel>();
        private static readonly List<AbilityModel> abilities = new List<AbilityModel>();
        private static readonly List<UpgradeEffectModel> upgradeEffects = new List<UpgradeEffectModel>()
        {
            new UpgradeEffectModel(1, 1, "Projectile", "Pierce", "ADD", 1, conditions1xx),
            new UpgradeEffectModel(2, 2, "Projectile", "Pierce", "ADD", 2, conditions2xx),
            new UpgradeEffectModel(3, 6, "Projectile", "Cooldown", "MULTIPLY", 1.176, null),
            new UpgradeEffectModel(4, 7, "Projectile", "Cooldown", "MULTIPLY", 1.4925, null),
            new UpgradeEffectModel(5, 11, "Projectile", "Range", "ADD", 8, null),
            new UpgradeEffectModel(6, 12, "Projectile", "Range", "ADD", 8, null),
            new UpgradeEffectModel(6, 12, "Projectile", "Knockback", "Multiply", 8, conditionsxx2),
        };
        private static readonly List<UpgradeConditionModel> conditions1xx = new List<UpgradeConditionModel>()
        {
            new UpgradeConditionModel(1, 1, 1, 1, 0, 0),
            new UpgradeConditionModel(1, 1, 3, 1, 4, 0),
            new UpgradeConditionModel(2, 1, 3, 1, 0, 3),
            new UpgradeConditionModel(3, 1, 8, 1, 0, 5),
        };

        private static readonly List<UpgradeConditionModel> conditions2xx = new List<UpgradeConditionModel>()
        {
            new UpgradeConditionModel(2, 1, 3, 2, 0, 0),
            new UpgradeConditionModel(2, 1, 8, 2, 0, 3),
            new UpgradeConditionModel(3, 1, 16, 2, 0, 5),
        };

        private static readonly List<UpgradeConditionModel> conditionsxx2 = new List<UpgradeConditionModel>()
        {
            new UpgradeConditionModel(3, 1, 1.5, 4, 0, 2),
        };

        private readonly List<MonkeyModel> monkeys = new List<MonkeyModel>()
        {
            // Primary Monkeys
            new MonkeyModel(1, "Dart_Monkey", "Primary", 1.0, 'q', upgrades),
            new MonkeyModel(2, "Boomerang_Monkey", "Primary", 1.0, 'w', []),
            new MonkeyModel(3, "Bomb_Shooter", "Primary", 1.0, 'e', []),
            new MonkeyModel(4, "Tack_Shooter", "Primary", 1.0, 'r', []),
            new MonkeyModel(5, "Ice_Monkey", "Primary", 1.0, 't', []),
            new MonkeyModel(6, "Glue_Gunner", "Primary", 1.0, 'y', []),
            new MonkeyModel(7, "Desperado", "Primary", 49.0, null, []),
            // Military monkeys
            new MonkeyModel(8, "Sniper_Monkey", "Military", 1.0, 'z', []),
            new MonkeyModel(9, "Monkey_Sub", "Military", 1.0, 'x', []),
            new MonkeyModel(10, "Monkey_Buccaneer", "Military", 1.0, 'c', []),
            new MonkeyModel(11, "Monkey_Ace", "Military", 1.0, 'v', []),
            new MonkeyModel(12, "Heli_Pilot", "Military", 1.0, 'b', []),
            new MonkeyModel(13, "Mortar_Monkey", "Military", 6.0, 'n', []),
            new MonkeyModel(14, "Dartling_Gunner", "Military", 22.0, 'm', []),
            // Magic monkeys
            new MonkeyModel(15, "Wizard_Monkey", "Magic", 1.0, 'a', []),
            new MonkeyModel(16, "Super_Monkey", "Magic", 1.0, 's', []),
            new MonkeyModel(17, "Ninja_Monkey", "Magic", 1.0, 'd', []),
            new MonkeyModel(18, "Alchemist", "Magic", 1.0, 'f', []),
            new MonkeyModel(19, "Druid", "Magic", 1.0, 'g', []),
            new MonkeyModel(20, "Mermonkey", "Magic", 44.0, null, []),
            new MonkeyModel(21, "Skywarden", "Magic", 56.0, null, []),
            // Support monkeys
            new MonkeyModel(22, "Banana_Farm", "Support", 1.0, 'd', []),
            new MonkeyModel(23, "Spike_Factory", "Support", 1.0, 'f', []),
            new MonkeyModel(24, "Monkey_Village", "Support", 1.0, 'g', []),
            new MonkeyModel(25, "Engineer_Monkey", "Support", 44.0, null, []),
            new MonkeyModel(26, "Beast_Handler", "Support", 56.0, null, []),
        };

        

        // READ All
        public List<MonkeyModel> GetAll()
        {
            return monkeys;
        }

        // READ 1 by id
        public MonkeyModel? GetById(int id)
        {
            return monkeys.FirstOrDefault(m => m.Id == id);
        }

        // READ 1 by name
        public MonkeyModel? GetByName(string name)
        {
            return monkeys.FirstOrDefault(
                m => m.Name.Equals(
                    name,
                    StringComparison.OrdinalIgnoreCase
                )
            );
        }

        // CREATE
        public MonkeyModel Create(MonkeyModel monkey)
        {
            int newId = monkeys.Count == 0
                ? 1
                : monkeys.Max(m => m.Id) + 1;

            var newMonkey = new MonkeyModel(
                newId,
                monkey.Name,
                monkey.Category,
                monkey.Debut,
                monkey.Hotkey,
                monkey.Upgrades
            );

            monkeys.Add(newMonkey);

            return newMonkey;
        }

        // UPDATE
        public bool Update(int id, MonkeyModel updatedMonkey)
        {
            var monkey = GetById(id);

            if (monkey == null)
                return false;

            monkey.Name = updatedMonkey.Name;
            monkey.Category = updatedMonkey.Category;
            monkey.Debut = updatedMonkey.Debut;
            monkey.Hotkey = updatedMonkey.Hotkey;
            monkey.Upgrades = updatedMonkey.Upgrades;

            return true;
        }

        // DELETE
        public bool Delete(int id)
        {
            var monkey = GetById(id);

            if (monkey == null)
                return false;

            monkeys.Remove(monkey);

            return true;
        }
    }
}