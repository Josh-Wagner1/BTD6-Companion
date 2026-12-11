using BTD6_Companion.Server.Models.Attacks;
using BTD6_Companion.Server.Models.Powerups;

namespace BTD6_Companion.Server.Services
{
    public class GiftService
    {
        // Sample instas from the dart monkey
        private static readonly InstaModel d000 = new InstaModel(0, "Dart_Monkey", "0_0_0");
        private static readonly InstaModel d500 = new InstaModel(5, "Dart_Monkey", "5_0_0");
        private static readonly InstaModel d050 = new InstaModel(10, "Dart_Monkey", "0_5_0");
        private static readonly InstaModel d005 = new InstaModel(15, "Dart_Monkey", "0_0_5");

        // Sample powers
        private static readonly PowerModel sms = new PowerModel(0, "Super_Monkey_Storm", false, false, "It's a bird. It's a plane. It's a squadron of flying super-powered laser-beamin' monkeys who destroy every single Bloon on screen and do big damage to MOAB-Class Bloons.", 100, 1, 0);
        private static readonly PowerModel mb = new PowerModel(1, "Monkey_Boost", false, false, "Let's turn it up to 11! All towers attack twice as fast for 15 seconds.", 100, 1, 0);

        private static readonly AddonModel bcProjectile = new AddonModel(10, 99, 1, 0, 20, 2, "Sharp", 300, 0.25, 12);
        private static readonly List<AttackModel> bcAtk = new List<AttackModel>()
        {
            new AttackModel(1, 0, "POWER", "Attack", 1.0, bcProjectile)
        };
        private static readonly PowerModel bc = new PowerModel(2, "Battle_Cat", false, true, "", 500, 1, 46.0, null, 7, 26, null, bcAtk);

        // Sample GiftCode entries
        private static readonly GiftCodeModel blooons = new GiftCodeModel(0, "BLOOOONS", "r/btd6 FAQ", new DateOnly(2024, 5, 29), null, 200);
        private static readonly GiftCodeModel tripleDart = new GiftCodeModel(0, "TRIPLEDART", "I made it the fuck up", new DateOnly(2026, 4, 1), null, 200, null, new List<InstaModel>() {d500, d050, d005});
        private static readonly GiftCodeModel doublePower = new GiftCodeModel(0, "DOUBLEPOWER", "I also made it the fuck up", new DateOnly(2026, 4, 1), null, null, new List<PowerModel>() { sms, mb, bc });
        private static readonly GiftCodeModel theLot = new GiftCodeModel(0, "THELOT", "Totally Legit", new DateOnly(2026, 12, 11), new DateOnly(2026, 12, 12), 1000, new List<PowerModel>() { sms, mb, bc }, new List<InstaModel>() { d500, d050, d005 });

        private static readonly List<GiftCodeModel> codes = new List<GiftCodeModel>()
        {
            blooons, tripleDart, doublePower, theLot
        };

        // GET Default Value
        public GiftCodeModel GetDefault()
        {
            return blooons;
        }

        // GET List with 1 value
        public List<GiftCodeModel> GetDefault1()
        {
            return new List<GiftCodeModel>() { blooons };
        }

        // GET List with all values
        public List<GiftCodeModel> GetAll()
        {
            return codes;
        }

        // FETCH 1 by code
        public GiftCodeModel? GetByCode(string code)
        {
            return codes.FirstOrDefault(
                m => m.Code.Equals(code, StringComparison.OrdinalIgnoreCase)
            );
        }
    }
}
