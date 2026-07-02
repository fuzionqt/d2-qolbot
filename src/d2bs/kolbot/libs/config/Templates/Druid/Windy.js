function LoadTemplate()
{
	Config.SkipImmune = [""]; // "fire", "cold", "lightning", "poison", "physical", "magic"
	Config.SkipEnchant = []; // "extra strong", "extra fast", "cursed", "magic resistant", "fire enchanted", "lightning enchanted", "cold enchanted", "mana burn", "teleportation", "spectral hit", "stone skin", "multiple shots"
	Config.SkipAura = []; // "fanaticism", "might", "holy fire", "blessed aim", "holy freeze", "holy shock". Conviction is bugged, don't use it.

	// ID	Skill
	// -1	Nothing
	// 0	Attack
	// 1	Kick
	// 2	Throw
	// 221	Raven
	// 222	Plague Poppy
	// 226	Oak Sage
	// 227	Summon Spirit Wolf
	// 231	Cycle of Life
	// 236	Heart of Wolverine
	// 237	Summon Fenris
	// 241	Vines
	// 246	Spirit of Barbs
	// 247	Summon Grizzly
	// 223	Wearwolf
	// 224	Shape Shifting
	// 228	Wearbear
	// 232	Feral Rage
	// 233	Maul
	// 238	Rabies
	// 239	Fire Claws
	// 242	Hunger
	// 243	Shock Wave
	// 248	Fury
	// ID	Skill
	// 225	Firestorm
	// 229	Molten Boulder
	// 230	Arctic Blast
	// 234	Eruption
	// 235	Cyclone Armor
	// 240	Twister
	// 244	Volcano
	// 245	Tornado
	// 249	Armageddon
	// 250	Hurricane

	Config.AttackSkill[0] = -1; // Preattack skill. Not implemented yet.
	Config.AttackSkill[1] = 245; // Primary skill to bosses: Tornado (Physical damage).
	Config.AttackSkill[2] = -1;  // Primary untimed skill to bosses.
	Config.AttackSkill[3] = 245; // Primary skill to others: Tornado.
	Config.AttackSkill[4] = -1;  // Primary untimed skill to others.
	Config.AttackSkill[5] = -1;  // Secondary skill if monster is immune to primary.
	Config.AttackSkill[6] = -1;  // Secondary untimed skill.

	Config.LowManaSkill[0] = -1; // Timed low mana skill.
	Config.LowManaSkill[1] = -1; // Untimed low mana skill.

	Config.Wereform = "0"; // 0 / false - Disabled shapeshifting for caster form.

	Config.SummonRaven = false;
	Config.SummonSpiritWolf = false;
	Config.SummonDireWolf = false;
	Config.SummonGrizzly = true;      // Grizzly bear provides your primary tank.
	Config.SummonSpirit = "Oak Sage";  // Massive health boost for a pure caster.
	Config.SummonVine = 0;             // Disabled to save points, or set to "Carrion Vine" if desired.

	Config.Dodge = true; // Move away from monsters that get too close.
	Config.DodgeRange = 15; // Distance to keep from monsters.

	Config.AutoSkill.Enabled = true; // Enable or disable AutoSkill system
	Config.AutoSkill.Build = [
		// --- STAGE 1: Staggered Baseline Progression ---
		[245, 10, false], // Tornado to 10 (Main physical projectile)
		[250, 10, false], // Hurricane to 10 (Chilling AoE field)
		[235, 10, false], // Cyclone Armor to 10 (Elemental shield & damage synergy)
		[226, 10, false], // Oak Sage to 10 (Health buffer safety net)
		[240, 10, false], // Twister to 10 (Stun utility & damage synergy)

		// --- STAGE 2: Maxing Out Damage & Defense Engine ---
		[245, 20, false], // Max Tornado (20)
		[250, 20, false], // Max Hurricane (20)
		[235, 20, false], // Max Cyclone Armor (20)
		[240, 20, false], // Max Twister (20)
		[226, 20, false], // Max Oak Sage (20)

		// --- STAGE 3: Final Endgame Tanks ---
		[247, 20, false], // Remaining points to Grizzly Bear for elite tanking stats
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
};