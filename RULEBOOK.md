# Emerald Gambit - Official Rulebook

Welcome to the **Emerald Gambit**, a St. Patrick's themed roguelite where luck is your greatest weapon and your heaviest curse.

## ☘️ The Objective
Navigate through the mystical mists of Ireland, collect enough gold to satisfy the Tavern's goal, and avoid letting the **Corruption** consume you.

### Current Goals:
- **Meta Level 1:** Reach **200 Gold**.
  - **Base Corruption:** +8 per roll.
  - **Max Corruption:** **100%** (Failure state).
- **Meta Level 2+:** Reach **500 Gold**.
  - **Base Corruption:** +5 per roll (Corruption builds slower).
  - **Max Corruption:** **100%** (Failure state).

If your Corruption reaches **100%**, your run ends immediately and you lose all gold carried in that specific run.

---

## 🎲 The Game Loop
1. **The Leprechaun:** Every run starts by generating a unique Leprechaun with a specific **Buff** and **Debuff**.
2. **The Map:** Choose between 3 or 4 path options (Nodes).
3. **The Event:** Each node presents a scenario. To resolve it, you must **Throw Dice**.
4. **The Choice:** 
   - You roll **4 dice**.
   - You **MUST** select exactly **2 dice** for **Instant Impact**.
   - The remaining **2 dice** are placed into your **Aura Slots**.

---

## 👤 Leprechaun Traits
Every Leprechaun is unique, born with one blessing and one curse.

### ✨ Buffs (Blessings)
- **Four-Leaf Finder:** A rare gift that grants a small chance to completely ignore corruption gains from any source.
- **Gilded Tongue:** Your charisma pays off; you gain **20% more gold** from all event-based rewards.
- **Rainbow Walker:** You can sense the hidden paths, unlocking special and rewarding **Mystery nodes** more frequently.

### 💀 Debuffs (Curses)
- **Holey Pockets:** Gold seems to slip away; you lose a portion of your current gold every **3 nodes** traveled.
- **Soured Stout:** The mist gets to your head; your total Corruption increases **15% faster** than normal.
- **Clumsy Boots:** Your movements are loud and awkward, leading to **riskier dice rolls** with higher corruption faces appearing more often.

---

## ✨ Dice & Impacts

### Instant Impact (Selected Dice)
These effects happen immediately upon resolving the event:
- **GOLD (Yellow):** Gain `Value * 5` Gold.
- **CLOVER (Green):** Reduce Corruption by `Value`.
- **CORRUPTION (Dark):** Increase Corruption by `Value * 2`.
- **WILD (Rainbow):** Gain `+10 Gold` AND reduce Corruption by `2`.

### Aura Passives (Unselected Dice)
These dice stay in your Aura slots (Max 3 slots, upgradable to 4). Every time you move to a new node, ALL active Aura dice trigger:
- **GOLD Aura:** +5 Gold per node.
- **CLOVER Aura:** -2 Corruption per node.
- **CORRUPTION Aura:** +3 Corruption per node.
- **WILD Aura:** +3 Gold and -1 Corruption per node.

---

## 🗺️ Event Types
- **RISK (Dark Thicket):** Dangerous paths.
  - **Mechanics:** Higher chance for Gold and Corruption dice.
  - **Special:** All Gold and Corruption changes (including from Auras) are **multiplied by 2**.
- **FORTUNE (Clover Field):** Safer areas.
  - **Mechanics:** Higher chance for Clover (Luck) and Wild dice.
- **MYSTERY (Old Stone Bridge):** Unpredictable riddles.
  - **Special:** Rolling **3 or 4 of the same type** in a single roll grants a **3x or 4x multiplier** to that type's rewards.
- **LEGENDARY (Gilded Mist):** Rare, high-value nodes unlocked through the Tavern Shop.
- **SHOP (Paddy's Post):** Buy powerful artifacts with your current run's Gold.

---

## 🏺 Artifacts (Shop Items)
Special items obtained from **Paddy's Trading Post** that provide unique rules or multipliers.

- **Four-Leaf Clover (100 Gold):** Throwing 2 or more Clovers in a single turn multiplies the Luck impact (x2 for two clovers, x3 for three clovers).
- **Golden Pot (120 Gold):** **Doubles all Gold gains** for the turn, but leaks corruption into your soul, increasing Corruption by **+1 for every 10 Gold** obtained.

---

## 👹 Boss Encounters
Appearing every 5 nodes, Bosses are persistent challenges.

### 🏺 The Golden Guardian
- **Requirement:** Demands a massive Gold sacrifice (`50 * MetaLevel`).
- **Mechanics:** Every single gold coin you roll (including from Auras and Artifacts) is consumed by the boss instead of your wallet.
- **Penalty:** Every throw increases Corruption by an additional **+5**.

### 👤 The Corrupted Leprechaun
- **Requirement:** Must absorb **100 Corruption Essence**.
- **Mechanics:** The boss acts as a conduit, consuming **half** of all Corruption you roll. The other half still affects your meter.

---

## 📈 Meta Progression (The Ledger)
Gold successfully returned to the Tavern (by winning a run) is stored in your **Vault**. Use it in **The Ledger** for permanent upgrades:

- **Expanded Horizons (150 Gold):** Unlocks **Legendary** nodes.
- **Pot of Wonders (300 Gold):** Increases the chance for **WILD** dice to appear.
- **Aura Mastery (600 Gold):** Unlocks a **4th Aura slot** (Requires Meta Level 2).
