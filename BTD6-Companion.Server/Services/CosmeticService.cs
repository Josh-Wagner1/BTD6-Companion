using BTD6_Companion.Server.Models.Cosmetics;
using BTD6_Companion.Server.Models.Powerups;
using System.Diagnostics.Metrics;

// Will be replaced with SQL/NOSQL solution

namespace BTD6_Companion.Server.Services
{
    public class CosmeticService
    {
        private static readonly List<InstaModel> sampleParty = new List<InstaModel>()
        {
            new InstaModel(0, "Dart_Monkey", "0_0_0"),
            new InstaModel(0, "Dart_Monkey", "0_0_3")
        };

        private static List<CosmeticModel> cosmetics = new List<CosmeticModel>()
        {
            // Sample Hero Skins
            new CosmeticModel(
                0,
                "Cyber_Quincy",
                "HERO",
                "When Quincy was injured by a nefarious DDT, many feared the worst. But Dr. Monkey knew that they had the technology, and that they could rebuild him. He is Quincy, evolved from Quincy.",
                false,
                5.0,
                null,
                2500,
                null,
                "Quincy",
                ["Voice line 1", "Voice line 2"],
                sampleParty,
                "Cold Steel",
                4080,
                4,
                ["Slow-ridin'", "Waymaker", "Big-blimp-hunter"]
            ),
            new CosmeticModel(
                1,
                "Wolfpack_Quincy",
                "HERO",
                "From wilder distant days, when all hunters were strong and the pack yet stronger, he is Quincy, ancestor of Quincy.",
                false,
                15.0,
                null,
                2500,
                null,
                "Quincy",
                ["Voice line 1", "Voice line 2"],
                sampleParty,
                "Cornered Beasts",
                5820,
                5,
                ["Seein'-red", "Longshot", "Bowie"]
            ),
            // Sample Avatars
            new CosmeticModel(
                2,
                "Dart_Monkey",
                "AVATAR",
                "Show your style",
                false,
                1.0,
                null,
                null,
                ["Default"]
            ),
            new CosmeticModel(
                3,
                "Boomerang_Monkey",
                "AVATAR",
                "Show your style",
                false,
                1.0,
                null,
                null,
                ["Default"]
            ),
            new CosmeticModel(
                3,
                "Ice_Monkey",
                "AVATAR",
                "Show your style",
                false,
                1.0,
                null,
                null,
                ["Default"]
            ),
            new CosmeticModel(
                4,
                "Glue_Gunner",
                "AVATAR",
                "Show your style",
                false,
                1.0,
                null,
                null,
                ["Default"]
            ),
            new CosmeticModel(
                5,
                "Sniper_Monkey",
                "AVATAR",
                "Show your style",
                false,
                1.0,
                null,
                null,
                ["Default"]
            ),
            new CosmeticModel(
                6,
                "Monkey_Buccaneer",
                "AVATAR",
                "Show your style",
                false,
                1.0,
                null,
                null,
                ["Default"]
            ),
            new CosmeticModel(
                7,
                "Wizard_Monkey",
                "AVATAR",
                "Show your style",
                false,
                1.0,
                null,
                null,
                ["Default"]
            ),
            new CosmeticModel(
                8,
                "Super_Monkey",
                "AVATAR",
                "Show your style",
                false,
                1.0,
                null,
                null,
                ["Default"]
            ),
            new CosmeticModel(
                9,
                "Quincy",
                "AVATAR",
                "Show your style",
                false,
                1.0,
                null,
                null,
                ["Default"]
            ),
            new CosmeticModel(
                10,
                "Gwendolin",
                "AVATAR",
                "Show your style",
                false,
                1.0,
                null,
                null,
                ["Default"]
            ),
            new CosmeticModel(
                11,
                "Striker_Jones",
                "AVATAR",
                "Show your style",
                false,
                1.0,
                null,
                null,
                ["Default"]
            ),
            new CosmeticModel(
                12,
                "Obyn_Greenfoot",
                "AVATAR",
                "Show your style",
                false,
                1.0,
                null,
                null,
                ["Default"]
            ),
            new CosmeticModel(
                13,
                "Biker_Bones",
                "AVATAR",
                "I am monkey vengeance!",
                false,
                19.0,
                10,
                null,
                null
            ),
            new CosmeticModel(
                14,
                "Transforming_Tonic_Alchemist",
                "AVATAR",
                "The best tonic is a strong tonic.",
                false,
                19.0,
                10,
                null,
                null
            ),
            new CosmeticModel(
                15,
                "Forest_Spirit_Druid",
                "AVATAR",
                "Display druidic serenity and oneness with nature.",
                false,
                19.0,
                10,
                null,
                null
            ),
            new CosmeticModel(
                16,
                "Get_Them!_Pat",
                "AVATAR",
                "Nothing says giant monkey quite like this.",
                false,
                19.0,
                10,
                null,
                ["Pat Fusty Hero Bundle (IAP)", "Prime Gaming drop 1"]
            ),
            new CosmeticModel(
                17,
                "Slick_Profile_Ezili",
                "AVATAR",
                "Ezili has never looked so good.",
                false,
                19.0,
                10,
                null,
                ["Ezili Hero Bundle (IAP)"]
            ),
            new CosmeticModel(
                18,
                "Churchill_In_Action",
                "AVATAR",
                "It may well be your patriotic duty to display this homage to monkey heroes under fire.",
                false,
                19.0,
                10,
                null,
                ["Churchill Hero Bundle (IAP)"]
            ),
            // Sample Bloon Skins
            new CosmeticModel(
                19,
                "Googly_Eyes_Bloons",
                "BLOONSKIN",
                "Googly eyes look right at home on regular and MOAB class Bloons.",
                false,
                19.0,
                40,
                null,
                null
            ),
            new CosmeticModel(
                20,
                "Top_Hat_Bloons",
                "BLOONSKIN",
                "Give those Bloons a touch of class with a timeless, dashing topper.",
                false,
                20.0,
                50,
                null,
                ["Prime Gaming drop 3", "Gift Code"]
            ),
            new CosmeticModel(
                21,
                "Hatchet_Bloons",
                "BLOONSKIN",
                "The classic Halloween costume, now in a one-size-fits-all-Bloons format! Limited Time Collector's Item!",
                true,
                21.0,
                20,
                null,
                null
            ),
            new CosmeticModel(
                22,
                "Red_Nose_Decal",
                "BLOONSKIN",
                "Lighting the way for other Bloons, kit your MOABs out with these shiny noses! Limited Time Collector's Item!",
                true,
                22.0,
                20,
                null,
                null
            ),
        };

        // GET List with all values
        public List<CosmeticModel> GetAll()
        {
            return cosmetics;
        }

        // FETCH 1 by name and code
        public CosmeticModel? GetByName(string name)
        {
            return cosmetics.FirstOrDefault(
                m => m.Name.Equals(name, StringComparison.OrdinalIgnoreCase)
            );
        }
    }
}
