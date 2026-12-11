using BTD6_Companion.Server.Models.Powerups;
using BTD6_Companion.Server.Models.Attacks;

namespace BTD6_Companion.Server.Services
{
    public class PowerService
    {
        private static readonly PowerModel sms = new PowerModel(0, "Super_Monkey_Storm", false, false, "It's a bird. It's a plane. It's a squadron of flying super-powered laser-beamin' monkeys who destroy every single Bloon on screen and do big damage to MOAB-Class Bloons.", 100, 1, 0);
        private static readonly PowerModel mb = new PowerModel(1, "Monkey_Boost", false, false, "Let's turn it up to 11! All towers attack twice as fast for 15 seconds.", 100, 1, 0);

        private static readonly AddonModel bcProjectile = new AddonModel(10, 99, 1, 0, 20, 2, "Sharp", 300, 0.25, 12);
        private static readonly List<AttackModel> bcAtk = new List<AttackModel>()
        {
            new AttackModel(1, 0, "POWER", "Attack", 1.0, bcProjectile)
        };
        private static readonly PowerModel bc = new PowerModel(2, "Battle_Cat", false, true, "", 500, 1, 46.0, null, 7, 26, null, bcAtk);

        private static readonly List<PowerModel> powers = new List<PowerModel>()
        {
            sms, mb, bc
        };

        // GET Default Value
        public PowerModel GetDefault()
        {
            return sms;
        }

        // GET List with 1 value
        public List<PowerModel> GetDefault1()
        {
            return new List<PowerModel>() { sms };
        }

        // GET List with all values
        public List<PowerModel> GetAll()
        {
            return powers;
        }

        // FETCH 1 by name
        public PowerModel? GetByName(string name)
        {
            return powers.FirstOrDefault(
                m => m.Name.Equals(name, StringComparison.OrdinalIgnoreCase)
            );
        }
    }
}
