<p align="center"><img src="v.svg" width="64" alt=""></p>
<h1 align="center">Virtualik Projects</h1>
<p align="center"><a href="README.md">Русский</a>　·　<a href="README.en.md">English</a>　·　<a href="https://virtualchild003.github.io/virtualik-projects/en-index.html">Project website ↗</a></p>

This is where I share my projects, guides and updates. Each project has its own downloads and release history.

| Project | Description | Version | Languages |
| --- | --- | --- | --- |
| [Luma](#luma) | In-game trainer for Ren’Py visual novels | [2.1](https://github.com/VirtualChild003/virtualik-projects/releases/tag/luma-v2.1) | RU / EN |

## Luma

Edit your name, money and relationships while playing a visual novel. Press F8 to see the stats available in your game.

[**Download ZIP**](https://github.com/VirtualChild003/virtualik-projects/releases/download/luma-v2.1/Luma-2.1.zip) · [**zz_Luma_F8.rpy**](https://github.com/VirtualChild003/virtualik-projects/releases/download/luma-v2.1/zz_Luma_F8.rpy) · [User guide](luma-README-EN.txt)

![Luma menu in English](luma-menu-en.png)

### Features

- **Custom categories** — Found your currency under x17? Use the pencil to label it “Tokens” and add it to Money.
- **Compare saves** — Pick two slots to see which numbers and flags changed between saves.
- **Choice feedback** — See up to four changes on screen after a choice. You can turn these hints off in settings.
- Search by value, take snapshots, save favorites and presets, freeze stats and undo edits from history.

### Install

1. Close the game. Download `zz_Luma_F8.rpy` or extract it from the ZIP.
2. Copy just this file into the `game` folder inside the visual novel’s directory. Replace the old copy when updating.
3. Start the novel and save in a separate slot. Press `F8` and select RU or EN at the top of the menu.

> [!IMPORTANT]
> Tested on Ren’Py 7.6.3 and 8.5.3. Available stats vary by game. Advance to the next line before saving edits. Shared flags can affect every slot.

<details>
<summary>Which games work with Luma?</summary>

Tested on Ren’Py 7.6.3 and 8.5.3. Available stats depend on the game’s scripts. Custom menus and delayed changes may be missed.

</details>

<details>
<summary>How do I find an unknown stat?</summary>

If you have 500 coins, search for =500 in All. Choose Snapshot → Keep, spend 100 coins in the game and search for =400 in the remaining results.

</details>

<details>
<summary>Why can’t I compare an older slot?</summary>

Some engines require you to load the first save, then select Compare → A → Current game. Load the second save and repeat for B in the same session.

</details>

<details>
<summary>How do I keep my edits and remove Luma?</summary>

Advance to the next line before saving. To uninstall, close the game and remove zz_Luma_F8.rpy and zz_Luma_F8.rpyc, if present, from game. Saved edits will remain.

</details>

### Support Luma

If Luma helped you, you can support development on [DonationAlerts](https://www.donationalerts.com/r/virtualik03).

<details>
<summary>Luma support window</summary>

![Luma support window](luma-support-en.png)

</details>

### Scene gallery

Press F8 → Gallery → Unlock scenes → Done. Reopen the in-game gallery and choose a character. At the main menu, F8 opens the gallery settings directly.

The mode lasts until you quit the game. Click Turn off to restore normal restrictions. Luma does not mark the story as complete. It supports standard Ren’Py replays, images gated by viewing history and some custom collections, including Eden Chapter 5. Custom galleries may keep some scenes locked.

### Hearts and menu size

In Relationships, click ♥ next to a stat. If Luma cannot detect the scale, choose Manual, enter the thresholds separated by commas and click Save scale. Choose a level and click Apply. The menu, hints and F8 button scale with the game’s resolution from 720p to 4K.

### Report a bug

If you find a problem or a bug, email [olegfire.flame@gmail.com](mailto:olegfire.flame@gmail.com). Include the game title and version. Tell us what you did and what happened.
