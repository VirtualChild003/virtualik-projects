Luma 2.4 by Virtualik

New in Luma 2.4

Gallery mode is off on launch. Press F8 → Gallery → Unlock gallery and scenes → OK. Reopen the game's own gallery. At the main menu, F8 opens the gallery panel directly. Quitting the game turns the mode off. Luma ignores the previous setting from version 2.3.

After making a choice, look at the top left. Select the checked option to see observed changes to numbers and flags. Select another option for a forecast of direct changes or a brief opening line when available. Previews may contain spoilers. Selecting a row does not switch story branches. The header collapses the panel. The × button closes it. To disable it, use F8 → Profile → Game → Hints → After a choice.

Luma recognises more names for relationship stats, currencies, resources and inventory. Search by item name and check the original variable. The name field normally contains the item's name. Look for quantity, count or amount to change a stack size. Changing a name in a list of unique items may break the game's logic.

In Relationships, choose a character and select a stat. Each row shows the original variable and its current value. Click the number on the right for precise input. Changes apply to one stat at a time. Searching for a name, stat or raw variable opens the character's full card. Use the arrows by the name to page through stats and the bottom arrows to page through characters.

Other groups stats with no clear owner. In Imperial Chronicles, Aurora's card shows which stat leads, including ties. This helps with specific checks in the script. It cannot guarantee a story route.

Skills excludes internal mod fields and some dialogue counters. Search for their original variable names in All. Make a separate save before editing.

Profile and hints

Load a save, then open F8 → Profile. Luma scans each time you open the menu. Sections depend on the variables it can identify. Check the original names under each label before editing. A game-specific mod may expose the same variables.

Cast. Select a name to see related stats. Portraits appear when Luma finds a matching file in the game. Gender filters use explicit game data or a game profile. All includes characters with missing data.

Hero. Find player names, desires, traits, background, perks and skills. In Pale Carnations, Money under Desires is a personality flag, not a balance. World groups currencies, resources, quests and events.

The + and − buttons and toggles apply immediately. Select a label for precise editing and click Apply. Undo reverts the latest entry in the shared Luma variable history. Make a separate save first. Pale Carnations enforces limits on some stats.

Game → Hints. Switch before and after hints on or off separately. The preview shows up to two direct changes at the start of an option in a standard Ren’Py menu. Conditions, jumps and calculations can hide effects. A missing hint does not mean a choice has no consequences.

Game → Interface. Text speed, opacity, intro and quick menu options appear when matching settings exist. Shared settings require confirmation and are outside the variable undo history.

If a stat is missing, try All or Deep scan. Matching by name is approximate. Custom labels, groups and heart scales from 2.1 are retained.

Getting started

1. Close the game. Copy only zz_Luma_F8.rpy into its game folder, replacing the older copy if present. Start the game, load a save or begin a new story, then press F8.
2. Click EN at the top to switch Luma to English. The setting is remembered per game. Story text, character names and variable names stay in the original language.
3. Make a separate save before editing. Pick a stat and drag the ring, use the buttons or click the number to type an exact value. Click Apply. Max is the top of Luma's scale. Game limits may differ.
4. Close Luma with F8, Esc or right-click. Advance to the next line before saving. Ren'Py can return to the start of the current line when loading a save.

Finding the right stat

Use My name to find the player name. Check the current value before editing. If it is missing, search for your current name or try Deep search. Some names reset when the game restarts.

To find an unknown currency, go to All and search for =500 if you have 500 coins. Open Snapshot and click Keep. Spend 100 coins in the game and search for =400. Repeat until you find the right variable. You can also take a snapshot, play for a while and check Changes.

Click the pencil to label x17 as Tokens, add it to Money and optionally enter a group name such as Casino. Reuse that name on other cards to see them together under Groups.

Comparing saves and choices

Click Compare and choose slots A and B. Luma compares detected numbers and flags, excluding shared persistent values. On engines without direct save access, it adds a snapshot of those values to new save metadata. For older slots, load the first save, choose Compare, A, Current game, then load the other save and repeat for B in the same session.

After a choice compares numbers and flags around the next few lines. Background changes may be included. Conditional and delayed effects may be missing. Standard menus and some custom Jump and Return screens are supported.

Shortcuts and settings

Ctrl+F focuses search. Use the mouse wheel or Page Up and Page Down to browse. Ctrl+Z and Ctrl+Y undo and redo compatible edits in this session. Story events may persist. History holds up to 100 operations.

The star marks favorites. Presets can save five sets of up to 100 favorites each, excluding shared flags. Pin up to five stats to the HUD. Freeze restores a value on game interactions. Loading a save or starting a new game clears freezes. Use the gear button for compact mode, portraits and HUD settings.

Compatibility and removal

Tested with Ren'Py 7.6.3 and 8.5.3. Games use different scripts. Some stats may be missing or assigned to the wrong tab. Changing a quest value may skip necessary events. Travel can break story progress. Persistent flags affect every save slot.

To uninstall, close the game and remove zz_Luma_F8.rpy and zz_Luma_F8.rpyc if present. Changes already saved in the game will remain.

Support is optional. Support opens an information panel. Open DonationAlerts launches https://www.donationalerts.com/r/virtualik03 in your browser.

In omiSt 0.3.0, open Relationships and use + ♥ to preview the next heart threshold. Click Apply and reopen the in-game bio. At zero the card is hidden. The six thresholds are 1, 3, 5, 8, 12 and 17. Some scenes check for exact values.

Heart scales and display size

Press F8, open Relationships and choose a character. The heart beside the pencil opens the scale for the selected number. You can also use it under All for unusually named stats.

Auto looks for thresholds in game screens and named tables. With a known scale, − ♥ and + ♥ move by one heart. Max selects the final threshold. Raw heart counters without a known limit can be adjusted one at a time. Points remain points unless a scale is found. Variable names can be misleading. Check the result in the game.

In Manual, enter the points required for each heart in increasing order, separated by commas, such as 1, 3, 5, 8, 12, 17. You can also pick a preset scale. Save scale remembers it for that stat in this game and includes it in Relationships. Off restores ordinary number controls. Auto removes your override. Click Save scale after selecting a mode.

Click Apply to write a value to the game. The last threshold does not guarantee access to scenes. Some story branches require an exact value. Use Compact mode in settings to shrink the menu. The F8 button, hints and text adapt to the game's resolution.

Scene gallery

Turn off restores the usual rules. Enabling the mode does not mark scenes as seen. The game may record a replay when played. In Deadset Darling, use Luma on its own. Separate automatic unlockers can write permanent flags independently.

Supported patterns include standard Replay and Gallery, viewing history checks, flags, counters and collections such as Eden Chapter 5 and Pale Carnations Ch4Up6Public. Several cards may launch different versions of one scene. Some custom galleries may keep entries locked. The game must include a gallery and the corresponding content.

Report a bug

If you find a problem or a bug, email olegfire.flame@gmail.com. Include the game title and version. Tell us what you did and what happened.
