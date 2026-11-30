using BTD6_Companion.Server.Models;

namespace BTD6_Companion.Server.Services
{
    public class MonkeyService
    {
        private readonly List<MonkeyModel> monkeys = new()
        {
            // Primary Monkeys
            new MonkeyModel(1, "Dart Monkey", "Primary", 1.0, 'q', []),
            new MonkeyModel(2, "Boomerang Monkey", "Primary", 1.0, 'w', []),
            new MonkeyModel(3, "Bomb Shooter", "Primary", 1.0, 'e', []),
            new MonkeyModel(4, "Tack Shooter", "Primary", 1.0, 'r', []),
            new MonkeyModel(5, "Ice Monkey", "Primary", 1.0, 't', []),
            new MonkeyModel(6, "Glue Gunner", "Primary", 1.0, 'y', []),
            new MonkeyModel(7, "Desperado", "Primary", 49.0, null, []),
            // Military monkeys
            new MonkeyModel(8, "Sniper Monkey", "Military", 1.0, 'z', []),
            new MonkeyModel(9, "Monkey Sub", "Military", 1.0, 'x', []),
            new MonkeyModel(10, "Monkey Buccaneer", "Military", 1.0, 'c', []),
            new MonkeyModel(11, "Monkey Ace", "Military", 1.0, 'v', []),
            new MonkeyModel(12, "Heli Pilot", "Military", 1.0, 'b', []),
            new MonkeyModel(13, "Mortar Monkey", "Military", 6.0, 'n', []),
            new MonkeyModel(14, "Dartling Gunner", "Military", 22.0, 'm', []),
            // Magic monkeys
            new MonkeyModel(15, "Wizard Monkey", "Magic", 1.0, 'a', []),
            new MonkeyModel(16, "Super Monkey", "Magic", 1.0, 's', []),
            new MonkeyModel(17, "Ninja Monkey", "Magic", 1.0, 'd', []),
            new MonkeyModel(18, "Alchemist", "Magic", 1.0, 'f', []),
            new MonkeyModel(19, "Druid", "Magic", 1.0, 'g', []),
            new MonkeyModel(20, "Mermonkey", "Magic", 44.0, null, []),
            new MonkeyModel(21, "Skywarden", "Magic", 56.0, null, []),
            // Support monkeys
            new MonkeyModel(22, "Banana Farm", "Support", 1.0, 'd', []),
            new MonkeyModel(23, "Spike Factory", "Support", 1.0, 'f', []),
            new MonkeyModel(24, "Monkey Village", "Support", 1.0, 'g', []),
            new MonkeyModel(25, "Engineer Monkey", "Support", 44.0, null, []),
            new MonkeyModel(26, "Beast Handler", "Support", 56.0, null, []),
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