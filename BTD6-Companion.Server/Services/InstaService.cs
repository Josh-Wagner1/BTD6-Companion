using BTD6_Companion.Server.Models.Powerups;

// Will be replaced with SQL/NOSQL solution

namespace BTD6_Companion.Server.Services
{
    public class InstaService
    {
        //-----------------------------
        // Part 1 Instas
        //-----------------------------

        // All instas for the dart monkey
        private static readonly InstaModel d000 = new InstaModel(0, "Dart_Monkey", "0_0_0");
        private static readonly InstaModel d500 = new InstaModel(5, "Dart_Monkey", "5_0_0");
        private static readonly InstaModel d050 = new InstaModel(10, "Dart_Monkey", "0_5_0");
        private static readonly InstaModel d005 = new InstaModel(15, "Dart_Monkey", "0_0_5");

        // List with just 000
        private static readonly List<InstaModel> list1 = new List<InstaModel>()
        {
            d000
        };


        // List with all base tier 5s
        private static readonly List<InstaModel> list3 = new List<InstaModel>()
        {
            d500, d050, d005
        };


        // List with all insta monkeys
        private static readonly List<InstaModel> listAll = new List<InstaModel>()
        {
            // Base
            d000,

            // Top path
            new InstaModel(1, "Dart_Monkey", "1_0_0"),
            new InstaModel(2, "Dart_Monkey", "2_0_0"),
            new InstaModel(3, "Dart_Monkey", "3_0_0"),
            new InstaModel(4, "Dart_Monkey", "4_0_0"),
            d500,

            // Middle path
            new InstaModel(6, "Dart_Monkey", "0_1_0"),
            new InstaModel(7, "Dart_Monkey", "0_2_0"),
            new InstaModel(8, "Dart_Monkey", "0_3_0"),
            new InstaModel(9, "Dart_Monkey", "0_4_0"),
            d050,

            // Bottom path
            new InstaModel(11, "Dart_Monkey", "0_0_1"),
            new InstaModel(12, "Dart_Monkey", "0_0_2"),
            new InstaModel(13, "Dart_Monkey", "0_0_3"),
            new InstaModel(14, "Dart_Monkey", "0_0_4"),
            d005
        };

        // GET Default Value
        public InstaModel GetDefault()
        {
            return d000;
        }

        // GET List with 1 value
        public List<InstaModel> GetDefault1()
        {
            return list1;
        }

        // GET List with 3 values
        public List<InstaModel> GetDefault3()
        {
            return list3;
        }

        // GET List with all values
        public List<InstaModel> GetAll()
        {
            return listAll;
        }

        // FETCH 1 by name and code
        public InstaModel? GetByNameAndCode(string name, string pathCode)
        {
            return listAll.FirstOrDefault(
                m => m.Name.Equals(name, StringComparison.OrdinalIgnoreCase) &&
                     m.PathCode.Equals(pathCode, StringComparison.OrdinalIgnoreCase)
            );
        }
    }
}
