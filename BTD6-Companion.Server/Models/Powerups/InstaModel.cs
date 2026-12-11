namespace BTD6_Companion.Server.Models.Powerups
{
    public class InstaModel
    {
        public int Id { get; set; }
        public string Name { get; set; }
        public string PathCode { get; set; }

        public InstaModel(int id, string name, string pathCode)
        {
            Id = id;
            Name = name;
            PathCode = pathCode;
        }
    }
}
