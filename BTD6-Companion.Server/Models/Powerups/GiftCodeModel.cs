namespace BTD6_Companion.Server.Models.Powerups
{
    public class GiftCodeModel
    {
        public int Id { get; set; }
        public string Code { get; set; }
        public string Source { get; set; }
        public DateOnly Available { get; set; }
        public DateOnly? Expired { get; set; }
        
        // Reward contents
        public int? MonkeyMoney { get; set; }
        public List<PowerModel>? Powers { get; set; }
        public List<InstaModel>? Instas { get; set; }

        public GiftCodeModel(int id,
                           string code,
                           string source,
                           DateOnly available,
                           DateOnly? expired,
                           int? monkeyMoney = 0,
                           List<PowerModel>? powers = null,
                           List<InstaModel>? instas = null)
        {
            Id = id;
            Code = code;
            Source = source;
            Available = available;
            Expired = expired ?? null;
            MonkeyMoney = monkeyMoney;
            Powers = powers ?? new List<PowerModel>();
            Instas = instas ?? new List<InstaModel>();
        }
    }
}