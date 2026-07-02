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

	Config.AttackSkill[0] = -1; // Preattack skill. Not implemented yet.
	Config.AttackSkill[1] = 112; // Primary skill to bosses.
	Config.AttackSkill[2] = 113; // Primary aura to bosses
	Config.AttackSkill[3] = 112; // Primary skill to others.
	Config.AttackSkill[4] = 113; // Primary aura to others.
	Config.AttackSkill[5] = 101; // Secondary skill if monster is immune to primary.
	Config.AttackSkill[6] = 124; // Secondary aura.

	Config.LowManaSkill[0] = 0; // Low mana skill.
	Config.LowManaSkill[1] = -1; // Low mana aura.

	Config.AvoidDolls = false; // Try to attack Soul Killers from a greater distance with hammerdins.
	Config.Vigor = true; // Swith to Vigor when running
	Config.Charge = false; // Use Charge when running
	Config.Redemption = [50, 50]; // Switch to Redemption after clearing an area if under designated life or mana. Format: [lifepercent, manapercent]

	Config.Dodge = false; // Move away from monsters that get too close. Don't use with short-ranged attacks like Poison Dagger.
	Config.DodgeRange = 15; // Distance to keep from monsters.

	Config.AutoSkill.Enabled = true; // Enable or disable AutoSkill system
	Config.AutoSkill.Build = [
		// --- STAGE 1: The Level 18 Foundation (Act 2 - Normal Difficulty) ---
		[112, 5, false],  // Blessed Hammer to 5 (Keeps mana costs low while starting out)
		[113, 5, false],  // Concentration to 5 (First baseline damage multiplier)
		[115, 5, false],  // Vigor to 5 (Gives the bot early map movement speed & raw synergy)
		[108, 5, false],  // Blessed Aim to 5 (Secondary passive synergy)
		[117, 1, false],  // Holy Shield to 1 (Mandatory 1-point wonder at level 24 for block rate)

		// --- STAGE 2: Mid-Game Stabilization (Late Normal / Act 1-3 Nightmare) ---
		[112, 12, false], // Blessed Hammer to 12
		[113, 12, false], // Concentration to 12
		[115, 12, false], // Vigor to 12
		[108, 12, false], // Blessed Aim to 12
		[117, 5, false],  // Holy Shield to 5 (Scales defense as monster attack ratings spike)

		// --- STAGE 3: Maxing the Damage Engine (Late Nightmare / Hell Transition) ---
		[112, 20, false], // Max Blessed Hammer (20)
		[113, 20, false], // Max Concentration (20)

		// --- STAGE 4: Maxing Core Synergies (Hell Difficulty Farming) ---
		[115, 20, false], // Max Vigor (Completes the first +14% magic damage synergy)
		[108, 20, false], // Max Blessed Aim (Completes the second +14% magic damage synergy)

		// --- STAGE 5: High-Level Survival Optimization (Endgame Pit/Chaos Runs) ---
		[117, 20, false], // Max Holy Shield (Minimizes Dex points required for 75% Max Block)
		[104, 20, false]  // Rest of endgame points into Defiance (Passive armor synergy for Holy Shield)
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