using BTD6_Companion.Server.Models.Powerups;

namespace BTD6_Companion.Server.Models.Cosmetics
{
    public class CosmeticModel
    {
        public int Id { get; set; }
        public string Name { get; set; }

        public string Type { get; set; } // One of 15 types, e.g. HERO, BLOON, EMOTE, FLAG, MOAB, MUSIC, etc.
        public string Description { get; set; }
        public bool TimeLimited { get; set; }
        public double Introduced { get; set; }
        public int? TrophyCost { get; set; }
        public int? MMCost { get; set; }
        public List<string>? OtherCosts { get; set; }
        

        // Hero exclusive stats
        public string? HeroRef { get; set; } // Reference to base hero name
        public List<string>? VoiceLines { get; set; }

        public List<InstaModel>? RogueParty { get; set; }
        public string? RogueArtifact { get; set; }

        public int? RecruitCost { get; set; }
        public int? StartLevel { get; set; }
        public List<string>? Perks { get; set; }

        public CosmeticModel(int id,
                         string name,
                         string type,
                         string description,
                         bool timeLimited,
                         double introduced,
                         int? trophyCost,
                         int? mmCost,
                         List<string>? otherCosts,
                         string? heroRef = null,
                         List<string>? voiceLines = null,
                         List<InstaModel>? rogueParty = null,
                         string? rogueArtifact = null,
                         int? recruitCost = null,
                         int? startLevel = null,
                         List<string>? perks = null)
        {
            Id = id;
            Name = name;
            Type = type;
            Description = description;
            TimeLimited = timeLimited;
            Introduced = introduced;
            TrophyCost = trophyCost;
            MMCost = mmCost;
            OtherCosts = otherCosts;
            HeroRef = heroRef;
            VoiceLines = voiceLines ?? new List<string>();
            RogueParty = rogueParty ?? new List<InstaModel>();
            RogueArtifact = rogueArtifact;
            RecruitCost = recruitCost;
            StartLevel = startLevel;
            Perks = perks ?? new List<string>();
        }
    }
}
