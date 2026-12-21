<p align="center"><img src="v.svg" width="64" alt=""></p>
<h1 align="center">Virtualik Projects</h1>
<p align="center"><a href="README.md">Русский</a>　·　<a href="README.en.md">English</a>　·　<a href="https://virtualchild003.github.io/virtualik-projects/en-index.html">Project website ↗</a></p>

This is where I share my projects, guides and updates. Each project has its own downloads and release history.

| Project | Description | Version | Languages |
| --- | --- | --- | --- |
| [Luma](#luma) | In-game trainer for Ren’Py visual novels | [2.4](https://virtualchild003.github.io/virtualik-projects/en-index.html#updates) | RU / EN |

## Luma

Press F8 to edit money and relationships, review the effects of your choices and open the gallery while you play.

[**Download ZIP**](https://virtualchild003.github.io/virtualik-projects/Luma-2.4.zip) · [**zz_Luma_F8.rpy**](https://virtualchild003.github.io/virtualik-projects/zz_Luma_F8.rpy) · [User guide](luma-README-EN.txt)

### Video guide

[![Watch the guide](luma-cover.jpg)](https://virtualchild003.github.io/virtualik-projects/en-index.html#video)

[**Watch the guide · 2:14**](https://virtualchild003.github.io/virtualik-projects/en-index.html#video) · [MP4](https://virtualchild003.github.io/virtualik-projects/Luma-2.4-RenPy-Trainer.mp4) · [RU · SRT](https://virtualchild003.github.io/virtualik-projects/Luma-2.4-RenPy-Trainer.ru.srt) · [EN · SRT](https://virtualchild003.github.io/virtualik-projects/Luma-2.4-RenPy-Trainer.en.srt)

### New in 2.4

Relationships now groups stats by character. Last choice shows observed changes and can estimate alternative outcomes. Gallery mode is opt-in. The scanner recognizes more currencies, resources and inventory items.

If Luma misses a stat, select All and enter its value, such as =20. Choose Snapshot → Keep. Change the amount in the game and search the selection for the new value. Repeat if several matches remain.

![Luma menu in English](luma-menu-en.png)

### Features

- **Custom categories** — Found your currency under x17? Use the pencil to label it “Tokens” and add it to Money.
- **Compare saves** — Pick two slots to see which numbers and flags changed between saves.
- **Choice feedback** — Click your reply to see what changed. Select another reply to preview its possible effects when available.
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

Press F8 → Gallery → Unlock gallery and scenes → OK. Reopen the in-game gallery and choose a character. At the main menu, F8 opens the gallery settings directly.

The mode lasts until you quit the game. Click Turn off to restore normal restrictions. Luma does not mark the story as complete. It supports standard Ren’Py replays, images gated by viewing history and some custom collections, including Eden Chapter 5. Custom galleries may keep some scenes locked.

### Hearts and menu size

In Relationships, click ♥ next to a stat. If Luma cannot detect the scale, choose Manual, enter the thresholds separated by commas and click Save scale. Choose a level and click Apply. The menu, hints and F8 button scale with the game’s resolution from 720p to 4K.

### Report a bug

If you find a problem or a bug, email [olegfire.flame@gmail.com](mailto:olegfire.flame@gmail.com). Include the game title and version. Tell us what you did and what happened.
