function LoadTemplate()
{
	Config.SkipImmune = []; // "fire", "cold", "lightning", "poison", "physical", "magic"
	Config.SkipEnchant = []; // "extra strong", "extra fast", "cursed", "magic resistant", "fire enchanted", "lightning enchanted", "cold enchanted", "mana burn", "teleportation", "spectral hit", "stone skin", "multiple shots"
	Config.SkipAura = []; // "fanaticism", "might", "holy fire", "blessed aim", "holy freeze", "holy shock". Conviction is bugged, don't use it.

	// ID	Skill
	// -1	Nothing
	// 0	Attack
	// 1	Kick
	// 2	Throw
	// 96	Sacrifice
	// 97	Smite
	// 101	Holy Bolt
	// 106	Zeal
	// 107	Charge
	// 111	Vengeance
	// 112	Blessed Hammer
	// 116	Conversion
	// 117	Holy Shield
	// 121	Fist of the Heavens
	// 98	Might
	// 102	Holy Fire
	// 103	Thorns
	// 108	Blessed Aim
	// 113	Concentration
	// 114	Holy Freeze
	// 118	Holy Shock
	// 119	Sanctuary
	// 122	Fanaticism
	// 123	Conviction
	// 99	Prayer
	// 100	Resist Fire
	// 104	Defiance
	// 105	Resist Cold
	// 109	Cleansing
	// 110	Resist Lightning
	// 115	Vigor
	// 120	Meditation
	// 124	Redemption
	// 125	Salvation

	Config.AttackSkill[0] = -1;  // Preattack skill.
	Config.AttackSkill[1] = 106; // Primary skill to bosses: Zeal (Change to 97 Smite if running Ubers).
	Config.AttackSkill[2] = 123; // Primary aura to bosses: Conviction (BUDGET ALTERNATIVE: Use 118 Holy Shock if you don't own Dream gear).
	Config.AttackSkill[3] = 106; // Primary skill to others: Zeal.
	Config.AttackSkill[4] = 123; // Primary aura to others: Conviction (BUDGET ALTERNATIVE: Use 118 Holy Shock if you don't own Dream gear).
	Config.AttackSkill[5] = 0;   // Secondary skill if monster is immune to primary.
	Config.AttackSkill[6] = -1;  // Secondary aura.

	Config.LowManaSkill[0] = 0;  // Low mana skill.
	Config.LowManaSkill[1] = -1; // Low mana aura.

	Config.AvoidDolls = false;   // Try to attack Soul Killers from a greater distance with hammerdins.
	Config.Vigor = true;        // Swith to Vigor when running
	Config.Charge = false;       // Use Charge when running
	Config.Redemption = [50, 50]; // Switch to Redemption after clearing an area if under designated life or mana. Format: [lifepercent, manapercent]

	Config.Dodge = false;        // Move away from monsters that get too close. Don't use with short-ranged attacks like Poison Dagger.
	Config.DodgeRange = 15;      // Distance to keep from monsters.

	Config.AutoSkill.Enabled = true; // Enable or disable AutoSkill system
	Config.AutoSkill.Build = [
		// --- STAGE 1: Balanced Progression Base (Staggered to 10 points) ---
		[106, 10, false], // Zeal to 10 (Main fast melee strike)
		[110, 10, false], // Resist Lightning to 10 (+12% lightning damage per point synergy)
		[123, 10, false], // Conviction to 10 (Main aura to strip resistances. BUDGET ALTERNATIVE: Use 118 Holy Shock here)
		[117, 10, false], // Holy Shield to 10 (Main defensive engine)
		[125, 10, false], // Salvation to 10 (+4% lightning damage per point synergy)

		// --- STAGE 2: Maxing the Pillars (Pushes core skills to 20 points) ---
		[110, 20, false], // Max Resist Lightning (Highest damage multiplier synergy)
		[123, 20, false], // Max Conviction (Caps at -150% enemy resistance with your gear. BUDGET ALTERNATIVE: Use 118 Holy Shock here)
		[106, 20, false], // Max Zeal (Maximizes your Attack Rating so you never miss a strike)
		[117, 20, false], // Max Holy Shield (Ensures flawless 75% Max Block efficiency)
		[125, 20, false], // Max Salvation (Finishes off your secondary lightning damage synergy)
		
		// --- STAGE 3: Endgame Dump ---
		[104, 20, false], // Rest of points into Defiance (Passive defense synergy for Holy Shield)
	];

	Config.AutoStat.Enabled = true; // Enable or disable AutoStat system
	Config.AutoStat.Build = [
		["s", 12], // stat strength for quilt armor
		["v", 28], // spend in vitality until it reaches 28 (level 5)
		["d", 50], // spend in energy until 50 (level 8)
		["v", 50], // spend more in vitality
		["s", 15], // get up to 15 strength (level 13)
		["v", 65], // spend in vitality (level 18)
		["s", 35], // get up to 25 strength (level 20)
		["d", 75], // spend in energy (level 25)
		["v", 75], // level 27
		["s", 55], // level 31
		["v", 100], // level 36
		["s", 80], // level 41
		["v", 125], // level 46
		["s", 95], // level 49 (less if done stat quests)
		["v", "all"], // put rest of the points in vitality
	];
}