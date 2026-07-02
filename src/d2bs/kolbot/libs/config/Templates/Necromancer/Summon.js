function LoadTemplate()
{
	Config.SkipImmune = []; // "fire", "cold", "lightning", "poison", "physical", "magic"
	Config.SkipEnchant = []; // "extra strong", "extra fast", "cursed", "magic resistant", "fire enchanted", "lightning enchanted", "cold enchanted", "mana burn", "teleportation", "spectral hit", "stone skin", "multiple shots"
	Config.SkipAura = []; // "fanaticism", "might", "holy fire", "blessed aim", "holy freeze", "holy shock". Conviction is bugged, don't use it.

	// ID 	Skill
	// -1	Nothing
	// 0	Attack
	// 1	Kick
	// 2	Throw
	// 66	Amplify Damage
	// 71	Dim Vision
	// 72	Weaken
	// 76	Iron Maiden
	// 77	Terror
	// 81	Confuse
	// 82	Life Tap
	// 86	Attract
	// 87	Decrepify
	// 91	Lower Resist
	// 67	Teeth
	// 68	Bone Armor
	// 73	Poison Dagger
	// 74	Corpse Explosion
	// 78	Bone Wall
	// 83	Poison Explosion
	// 84	Bone Spear
	// 88	Bone Prison
	// 92	Poison Nova
	// 93	Bone Spirit
	// 69	Skeleton Mastery
	// 70	Raise Skeleton
	// 75	Clay Golem
	// 79	Golem Mastery
	// 80	Raise Skeletal Mage
	// 85	Blood Golem
	// 89	Summon Resist
	// 90	Iron Golem
	// 94	Fire Golem
	// 95	Revive

	Config.AttackSkill[0] = -1; // Preattack skill.
	Config.AttackSkill[1] = 0; // Primary skill to bosses.
	Config.AttackSkill[2] = -1; // Primary untimed skill to bosses. Keep at -1 if Config.AttackSkill[1] is untimed skill.
	Config.AttackSkill[3] = 0; // Primary skill to others.
	Config.AttackSkill[4] = -1; // Primary untimed skill to others. Keep at -1 if Config.AttackSkill[3] is untimed skill.
	Config.AttackSkill[5] = -1; // Secondary skill if monster is immune to primary.
	Config.AttackSkill[6] = -1; // Secondary untimed skill if monster is immune to primary untimed.

	Config.LowManaSkill[0] = -1; // Timed low mana skill.
	Config.LowManaSkill[1] = -1; // Untimed low mana skill.

	Config.Curse[0] = 87;        // Boss curse: Decrepify (Slows them down and reduces damage/physical resist).
	Config.Curse[1] = 66;        // Other monsters curse: Amplify Damage (-100% Physical Resist to setup CE chains).

	Config.ExplodeCorpses = 74; // Explode corpses. Use skill number or 0 to disable. 74 = Corpse Explosion, 83 = Poison Explosion
	Config.Golem = "None"; // Golem. 0 or "None" = don't summon, 1 or "Clay" = Clay Golem, 2 or "Blood" = Blood Golem, 3 or "Fire" = Fire Golem
	Config.Skeletons = "max"; // Number of skeletons to raise. Set to "max" to auto detect, set to 0 to disable.
	Config.SkeletonMages = "max"; // Number of skeleton mages to raise. Set to "max" to auto detect, set to 0 to disable.
	Config.Revives = "max"; // Number of revives to raise. Set to "max" to auto detect, set to 0 to disable.
	Config.PoisonNovaDelay = 2; // Delay between two Poison Novas in seconds.
	Config.ActiveSummon = false; // Raise dead between each attack. If false, it will raise after clearing a spot.
	Config.ReviveUnstackable = true; // Revive monsters that can move freely after you teleport.
	Config.IronGolemChicken = 30; // Exit game if Iron Golem's life is less or equal to designated percent.
	
	Config.Dodge = true; // Move away from monsters that get too close. Don't use with short-ranged attacks like Poison Dagger.
	Config.DodgeRange = 15; // Distance to keep from monsters.

	Config.AutoSkill.Enabled = true; // Enable or disable AutoSkill system
	Config.AutoSkill.Build = [
		// --- STAGE 1: Early Game Baseline (Levels 1 to ~40) ---
		[70, 10, false],  // Raise Skeleton to 10 (Solid frontline count)
		[69, 10, false],  // Skeleton Mastery to 10 (Gives them actual killing power)
		[74, 10, false],  // Corpse Explosion to 10 (Decent early-game clear radius)
		[79, 5, false],   // Golem Mastery to 5 (Early insurance for your Golem)

		// --- STAGE 2: Mid-Game Stabilization (Levels ~40 to ~75) ---
		[70, 20, false],  // Max Raise Skeleton out to 20
		[69, 20, false],  // Max Skeleton Mastery out to 20
		[74, 20, false],  // Max Corpse Explosion out to 20 (Screen-wide clears for Hell)

		// --- STAGE 3: Endgame Optimization (Levels 75+) ---
		[79, 20, false],  // Max Golem Mastery (Crucial for high-end Insight/Beast Iron Golems)
		[95, 20, false],  // Max Revive (Final meat-shields for Baal/Ubers)
		[89, 20, false],  // Max Summon Resist (Leftover points to lock down elemental immunities)
	];

	Config.AutoStat.Enabled = true; // Enable or disable AutoStat system
	Config.AutoStat.Build = [
		["s", 12], // stat strength for quilt armor
		["v", 28], // spend in vitality until it reaches 28 (level 5)
		["e", 50], // spend in energy until 50 (level 8)
		["v", 50], // spend more in vitality
		["s", 15], // get up to 15 strength (level 13)
		["v", 65], // spend in vitality (level 18)
		["s", 35], // get up to 25 strength (level 20)
		["e", 75], // spend in energy (level 25)
		["v", 75], // level 27
		["s", 55], // level 31
		["v", 100], // level 36
		["s", 80], // level 41
		["v", 125], // level 46
		["s", 95], // level 49 (less if done stat quests)
		["v", "all"], // put rest of the points in vitality
	];
}