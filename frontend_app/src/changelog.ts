/**
 * Single source of truth for the in-app changelog / "What's New".
 *
 * Changelog hygiene (keep these in sync on every release):
 *   1. Bump `version` in package.json.
 *   2. Set `APP_VERSION` below to the same value.
 *   3. Prepend a new entry to CHANGELOG with that version + today's date.
 *   4. Use the categories: 'feature' | 'improvement' | 'fix'. Keep lines short
 *      and user-facing (what changed for the user, not the implementation).
 *
 * The newest version must be the first array element, and `APP_VERSION` must
 * equal `CHANGELOG[0].version`.
 */

export const APP_VERSION = '0.6.12';

/**
 * localStorage key recording the last version whose "What's New" the user saw.
 * The popup tracks APP_VERSION, so the version is never hardcoded twice.
 */
export const WHATS_NEW_SEEN_KEY = 'mindmapvault-whats-new-seen';

export type ChangeKind = 'feature' | 'improvement' | 'fix';

export interface ChangeItem {
  kind: ChangeKind;
  title: string;
  desc?: string;
}

export interface ChangelogEntry {
  version: string;
  date: string; // ISO yyyy-mm-dd
  highlights?: string;
  items: ChangeItem[];
}

export const CHANGELOG: ChangelogEntry[] = [
  {
    version: '0.6.12',
    date: '2026-12-06',
    highlights: 'Security updates to the app\'s libraries.',
    items: [
      {
        kind: 'fix',
        title: 'Security updates',
        desc: 'The app\'s libraries are updated, closing known vulnerabilities in them. Nothing changes in how the app works.',
      },
    ],
  },
  {
    version: '0.6.11',
    date: '2026-12-06',
    highlights: 'Security updates to the desktop app\'s libraries.',
    items: [
      {
        kind: 'fix',
        title: 'Security updates',
        desc: 'The desktop app\'s libraries are updated, closing known vulnerabilities in them. Nothing changes in how the app works.',
      },
    ],
  },
  {
    version: '0.6.10',
    date: '2026-11-22',
    highlights: 'The Mac App Store version asks where to keep your vaults.',
    items: [
      {
        kind: 'improvement',
        title: 'Choose the vault folder on first start (Mac App Store)',
        desc: 'The App Store version used to keep vaults inside its hidden app container. It now asks for a folder on the first start, so the vault files are where you can see, back up and sync them. Other versions are unchanged.',
      },
    ],
  },
  {
    version: '0.6.9',
    date: '2026-11-22',
    highlights: 'Saving no longer fails with "attachment not found".',
    items: [
      {
        kind: 'fix',
        title: 'Saving failed with "attachment not found"',
        desc: "If the map's previous thumbnail had already been removed, for example from another tab, every save showed this error, although the map itself had been saved. Cleaning up old thumbnails can no longer fail a save, and the ones left behind are removed on the next save.",
      },
    ],
  },
  {
    version: '0.6.8',
    date: '2026-11-08',
    highlights: 'Copy, cut and paste nodes; decrypted previews and vault labels no longer stay on disk.',
    items: [
      {
        kind: 'feature',
        title: 'Copy, cut and paste nodes',
        desc: '⌘C/Ctrl+C copies the selected branch, ⌘X/Ctrl+X cuts it and ⌘V/Ctrl+V pastes it under the selected node. Pasting a cut puts the same nodes back, files and all; pasting a copy makes new ones. Also in the right-click menu and the toolbar.',
      },
      {
        kind: 'fix',
        title: 'Vault previews stayed on disk',
        desc: 'The thumbnails in the vault list are drawn from the decrypted map and were cached in plain text, which survived lock and logout. They now live in memory only, and each vault keeps an encrypted preview file beside it so the list still shows thumbnails after a restart.',
      },
      {
        kind: 'fix',
        title: 'Vault colours and labels are encrypted at rest',
        desc: 'The colour and labels of each vault, and the label library the editor\'s tags use, are now stored encrypted with the profile\'s key, like titles and notes. Existing ones are carried over on the first unlock.',
      },
      {
        kind: 'fix',
        title: 'Links to other apps',
        desc: 'A link such as obsidian://open?vault=… or zotero://… on a node opened as a broken web address. Links with their own scheme now open in the app they belong to; the first link of each kind asks before it opens.',
      },
      {
        kind: 'fix',
        title: 'Light mode is easier to read',
        desc: 'The note popup in the vault list, success, warning and error messages, dates and captions, and the switches on the shortcuts card all follow light mode now instead of keeping their dark-mode colours.',
      },
    ],
  },
  {
    version: '0.6.7',
    date: '2026-11-03',
    highlights: 'On the Mac App Store, and ticked tasks show their tick in light mode.',
    items: [
      {
        kind: 'feature',
        title: 'Mac App Store build',
        desc: "The app is now also built for the Mac App Store, where it runs in Apple's sandbox. A vault folder you moved elsewhere is still found after a restart there.",
      },
      {
        kind: 'fix',
        title: 'Ticked tasks in notes show their tick in light mode',
        desc: 'In light mode a ticked box looked empty, both while reading and while writing a note.',
      },
    ],
  },
  {
    version: '0.6.6',
    date: '2026-11-02',
    highlights: 'A Flatpak build for Linux, and the Import menu follows light mode.',
    items: [
      {
        kind: 'feature',
        title: 'Flatpak build for Linux',
        desc: 'The app is now also built as a Flatpak, from source and offline, with no network access in its sandbox. It is on its way to Flathub.',
      },
      {
        kind: 'fix',
        title: 'The Import menu on the vault list follows light mode',
        desc: 'It stayed dark when the rest of the app was light.',
      },
    ],
  },
  {
    version: '0.6.5',
    date: '2026-10-08',
    highlights: 'Medium and Large pictures are sharp in the desktop app.',
    items: [
      {
        kind: 'fix',
        title: 'Medium and Large pictures are sharp in the desktop app',
        desc: 'They were drawn from the small 64 px thumbnail, stretched, because the app’s security policy blocked reading the original back from memory. The same block also left pictures out of PDF exports and broke Download in the attachment preview.',
      },
    ],
  },
  {
    version: '0.6.4',
    date: '2026-10-07',
    highlights: 'Pictures in three sizes, and hand-placed nodes stay where you put them.',
    items: [
      {
        kind: 'fix',
        title: 'Adding a node no longer moves the ones you placed by hand',
        desc: 'A new child or sibling used to snap the whole branch back to the automatic layout. Hand-placed nodes now stay put, and the new node goes next to its neighbours.',
      },
      {
        kind: 'feature',
        title: 'Pictures on nodes in three sizes',
        desc: 'Right-click a picture and choose Small, Medium or Large. The pixel size of each can be set per map with the “…” next to them. Larger pictures are drawn from the original, so they stay sharp, and the map file does not grow.',
      },
      {
        kind: 'improvement',
        title: 'Pictures no longer weigh down the map',
        desc: 'The original of every attached file is now kept beside the map instead of inside it, so a map with many photos saves and undoes as quickly as one without. Existing maps are converted the first time you open them; an export still carries everything.',
      },
      {
        kind: 'feature',
        title: 'Interface size',
        desc: 'Settings → Interface → Interface size makes the whole window larger, from 100 to 200 %. Useful on small high-resolution screens.',
      },
      {
        kind: 'fix',
        title: 'Pasting a picture works on Linux',
        desc: 'Ctrl+V with a copied image now puts it on the selected node on Linux too. The Image button tooltip mentions the shortcut.',
      },
      {
        kind: 'fix',
        title: 'Vault previews stay after leaving the editor',
        desc: 'Going back to the vault list from a map left every card without its preview until the next unlock.',
      },
    ],
  },
  {
    version: '0.6.3',
    date: '2026-09-28',
    highlights: 'Text stays on its node while you type it, on macOS.',
    items: [
      {
        kind: 'fix',
        title: 'Typed text jumped away from the node on macOS',
        desc: 'Typing more than a word or two into a node moved the text to the top of the canvas, into a field too narrow to read, and the node looked empty until you pressed Return. The edit field now grows with what you type and stays where the node is. It also makes typing long text less cramped on Windows and Linux.',
      },
    ],
  },
  {
    version: '0.6.2',
    date: '2026-09-15',
    highlights: 'The Snap Store package starts again, a vault folder can be reopened from any install, and the "Offline-only mode" banner is gone.',
    items: [
      {
        kind: 'fix',
        title: 'The Snap Store package starts again',
        desc: 'Version 0.6.0 from the Snap Store crashed on launch, or opened an empty window, because the packaged WebKit did not match its own helper processes. Both now come from the GNOME platform snap.',
      },
      {
        kind: 'fix',
        title: 'A vault folder now carries its own user profile',
        desc: 'Your profile used to live in a hidden config folder outside the vault folder, so after a reinstall, a switch between the deb and the snap, or a copy to another machine the app said "No vault found in this folder". The profile is now stored inside the vault folder next to your vaults, existing profiles are moved in automatically, and choosing a folder immediately shows the users in it.',
      },
      {
        kind: 'fix',
        title: 'No more "Offline-only mode active" banner on every map',
        desc: 'If the hosted MindMapVault desktop app had run on the same machine, this edition could pick up its saved settings, lose local mode, and fail to save. Local mode is now fixed and never read from disk.',
      },
      {
        kind: 'fix',
        title: 'The Attach button accepts any file again',
        desc: 'The toolbar button opened the image picker, so only pictures could be attached from it. It now opens the same file picker as F6 and the Node menu.',
      },
    ],
  },
  {
    version: '0.6.1',
    date: '2026-09-15',
    highlights: 'PNG and PDF exports contain the whole map.',
    items: [
      {
        kind: 'fix',
        title: 'PNG and PDF exports showed only part of the map',
        desc: 'An exported image or PDF now contains every node, including the ones scrolled out of view, in the same font as the editor.',
      },
    ],
  },
  {
    version: '0.6.0',
    date: '2026-09-08',
    highlights: 'Choosing a vault folder now works on Linux, the shortcut card can stay open, and version numbers are unified across every MindMapVault edition.',
    items: [
      {
        kind: 'fix',
        title: 'Choosing a storage folder works on Linux',
        desc: 'The Browse button never opened a folder chooser on any Linux desktop. It now uses the standard system dialog and works everywhere.',
      },
      {
        kind: 'feature',
        title: 'Keep the keyboard shortcuts card on screen',
        desc: 'A new "Always on" switch in the card header keeps it open while you work, and it reopens where you left it the next time you launch.',
      },
      {
        kind: 'fix',
        title: 'The Attach button icon is back',
        desc: 'The paperclip on the toolbar was missing its artwork.',
      },
      {
        kind: 'fix',
        title: 'Note popups stay open under the pointer',
        desc: 'Hovering a note preview no longer closes it while you are reading.',
      },
      {
        kind: 'improvement',
        title: 'No privacy or terms notices in the offline app',
        desc: 'MindMapVault FOSS talks to no server and collects nothing, so it no longer shows notices that only apply to the hosted service.',
      },
      {
        kind: 'improvement',
        title: 'Linux packages, and a Snap Store release',
        desc: 'The offline app now ships as a .deb, an AppImage and a snap alongside the Windows build.',
      },
      {
        kind: 'improvement',
        title: 'Version numbers now match across all editions',
        desc: 'Every MindMapVault app moves to 0.6.0 together, so a version number means the same thing everywhere.',
      },
    ],
  },
  {
    version: '0.3.38',
    date: '2026-09-08',
    highlights: 'Corrects the installer naming in 0.3.37.',
    items: [
      {
        kind: 'fix',
        title: 'The 0.3.37 installers were named 0.3.36',
        desc: 'The desktop app carries its own version number, which was not bumped with the rest, so the download files claimed the previous release. The app inside them was 0.3.37; only the naming was wrong.',
      },
    ],
  },
  {
    version: '0.3.37',
    date: '2026-09-07',
    highlights: 'Links between vaults, a canvas colour the whole editor follows, and checkboxes you can actually tick.',
    items: [
      {
        kind: 'feature',
        title: 'Link a node to another vault',
        desc: 'Right-click → Link to Vault…, the Link button in the Insert tab, or Ctrl/Cmd+K. The node shows a strip naming the target, and clicking it opens that vault.',
      },
      {
        kind: 'feature',
        title: 'Pick your own canvas background',
        desc: 'Settings → Appearance. The nodes, toolbar and panels take their colour from it too, so the editor stays of a piece — and a pale background gets dark text whichever mode you are in. "Match theme" puts it back.',
      },
      {
        kind: 'feature',
        title: 'A URL button in the toolbar',
        desc: 'Adding a web link to a node no longer means going through the right-click menu. Insert is now grouped Content, Links and Files.',
      },
      {
        kind: 'fix',
        title: 'Checkboxes in a note can be ticked while reading',
        desc: 'They were drawn but did nothing outside the editor. Ticking one now updates the note, and the change survives switching back to writing.',
      },
      {
        kind: 'fix',
        title: 'A plain [x] is a checkbox too',
        desc: 'Only the list form "- [x]" used to count. Typing "[x]" on its own line now draws a checkbox as well, and your text is left exactly as written.',
      },
      {
        kind: 'improvement',
        title: 'A reveal toggle when changing your password',
        desc: 'This password is the encryption key and nobody can reset it, so checking what you typed is worth the click.',
      },
    ],
  },
  {
    version: '0.3.36',
    date: '2026-09-06',
    highlights: 'Housekeeping under the canvas, and four things it turned out to be hiding.',
    items: [
      {
        kind: 'fix',
        title: 'Exports were named after the date',
        desc: 'A Markdown export picked up a version number from the day of the month — "my map-v9.md" on the ninth. Exports are named after the map again.',
      },
      {
        kind: 'fix',
        title: 'Text could sit outside its node',
        desc: 'A node whose note was blank space, or whose only file was attached rather than stored in the map, reserved a strip it did not need and pushed its own text past the bottom edge.',
      },
      {
        kind: 'fix',
        title: 'Vault thumbnails were off',
        desc: 'Labels on the vault-list previews sat a couple of pixels from where the editor draws them. Cached thumbnails redraw once.',
      },
      {
        kind: 'fix',
        title: 'A saved vault now survives a power cut',
        desc: 'Saves were written safely against a crash, but not against losing power mid-write. They are now flushed to disk before the file is put in place.',
      },
      {
        kind: 'improvement',
        title: 'Groundwork',
        desc: 'The canvas, the vault list and the desktop storage layer were reorganised so the same thing is no longer worked out in three places. Unit tests went from 67 to 206 across the app and its desktop host.',
      },
    ],
  },
  {
    version: '0.3.35',
    date: '2026-09-02',
    highlights: 'Keyboard shortcuts, three density modes, and a reworked toolbar.',
    items: [
      {
        kind: 'feature',
        title: 'Two keyboard-shortcut layouts',
        desc: 'FreeMind or Mac, whichever suits you — pick one in Settings → Interface, or leave it on your platform default. Press F1 for the full list.',
      },
      {
        kind: 'feature',
        title: 'Three density modes',
        desc: 'Lean, Standard and Large. Lean keeps only the essentials on the toolbar; Large adds a full ribbon with Home, Insert, View and Export tabs.',
      },
      {
        kind: 'feature',
        title: 'Colour and icon trays',
        desc: 'Dock a colour or icon strip to any edge of the canvas. Right-click a swatch to pin it as a favourite. Both trays now search the full set.',
      },
      {
        kind: 'feature',
        title: 'A real app menu',
        desc: 'File, Edit, View, Node and Help menus — which also means copy and paste finally work on macOS.',
      },
      {
        kind: 'feature',
        title: 'Image button on the toolbar',
        desc: 'Adding a picture to a node no longer needs the context menu or a shortcut.',
      },
      {
        kind: 'fix',
        title: 'Selected coloured nodes show their border again',
        desc: 'A node with its own colour drew its selection border in that same colour, so selecting it looked like nothing happened.',
      },
      {
        kind: 'fix',
        title: 'Node colour stays on its own line',
        desc: 'Colouring a node used to repaint every line below it. It now paints only the line coming into that node.',
      },
      {
        kind: 'fix',
        title: 'Menus stay inside the window',
        desc: 'The export dropdown and the node context menu no longer run off the edge of the screen.',
      },
      {
        kind: 'improvement',
        title: 'Settings opens on Account',
        desc: 'And the Interface tab now uses switches instead of checkboxes.',
      },
    ],
  },
  {
    version: '0.3.34',
    date: '2026-09-01',
    highlights: 'Pictures on nodes, voice notes, and a working password change.',
    items: [
      {
        kind: 'feature',
        title: 'Pictures on nodes',
        desc: 'Drop an image onto a node, paste one from the clipboard, or press Alt+K. Shows directly on the node and survives PDF/PNG export.',
      },
      {
        kind: 'feature',
        title: 'Voice notes',
        desc: 'Record a voice memo straight into a node from the mobile-width layout.',
      },
      {
        kind: 'fix',
        title: 'Change password is back',
        desc: 'It was disabled by a safety flag that never applied to this local-only build.',
      },
      {
        kind: 'improvement',
        title: 'Rebuilt icon picker',
        desc: 'Search now covers every curated icon instead of a truncated subset, and loads far less code.',
      },
      {
        kind: 'improvement',
        title: 'Settings reorganised',
        desc: 'Local storage folder moved into Settings, storage stats moved next to the vault list, and a new Help tab links to support.',
      },
      {
        kind: 'improvement',
        title: 'Password fields have a show/hide toggle',
      },
      {
        kind: 'fix',
        title: 'DevTools access closed in built apps',
        desc: 'It exposed decrypted vault data in the console. Still available in development builds.',
      },
    ],
  },
  {
    version: '0.3.33',
    date: '2026-08-08',
    highlights: 'Packaging fix — downloadable apps are attached to releases again.',
    items: [
      {
        kind: 'fix',
        title: 'Release downloads were missing',
        desc: 'Recent releases shipped without the macOS, Windows and Linux downloads. The build that produces them now runs correctly when a release is published.',
      },
    ],
  },
  {
    version: '0.3.32',
    date: '2026-08-08',
    highlights: 'Notes are now written on one screen, with Markdown rendering as you type.',
    items: [
      {
        kind: 'feature',
        title: 'Live preview note editor',
        desc: 'Formatting appears as you write it. The Markdown symbols show up only on the line you are editing, so notes stay readable while you work.',
      },
      {
        kind: 'feature',
        title: 'Clickable checkboxes in notes',
        desc: 'Tick a task straight in the note — the text updates itself.',
      },
      {
        kind: 'improvement',
        title: 'Notes save themselves',
        desc: 'No more Save button. Notes save shortly after you stop typing and again when you close, so closing or pressing Escape can no longer lose work.',
      },
      {
        kind: 'improvement',
        title: 'One writing surface instead of two panes',
        desc: 'The editor fills the window. Labels and files moved into a Details section at the bottom, and a Write / Read switch replaces the old side-by-side preview.',
      },
      {
        kind: 'improvement',
        title: 'Keyboard shortcuts while writing',
        desc: 'Ctrl/Cmd+B, +I and +K for bold, italic and links. Enter continues lists, numbered lists, checklists and quotes; Tab indents.',
      },
      {
        kind: 'improvement',
        title: 'Images show inline in notes',
        desc: 'Pictures attached to a node now appear in the note itself rather than as link text.',
      },
    ],
  },
  {
    version: '0.3.31',
    date: '2026-08-06',
    highlights: 'Three new mind map formats, a searchable vault list, and a unified settings hub.',
    items: [
      {
        kind: 'feature',
        title: 'FreePlane, WiseMapping and XMind support',
        desc: 'Import and export .mm (FreePlane), .wxml (WiseMapping) and .xmind files. Everything is parsed on your device and encrypted before it is written.',
      },
      {
        kind: 'feature',
        title: 'Search and table view in the vault list',
        desc: 'Filter vaults by name, note or label, and switch between the visual grid and a compact table. Your choice is remembered.',
      },
      {
        kind: 'feature',
        title: 'Settings hub',
        desc: 'Account, appearance and this changelog now live in one modal, opened from the gear icon.',
      },
      {
        kind: 'improvement',
        title: 'Better Obsidian markdown import',
        desc: 'Task lists become checkboxes, and wiki links, highlights, tags, callouts and embedded images are handled correctly.',
      },
      {
        kind: 'improvement',
        title: 'Clickable vault previews',
        desc: 'The preview image on a vault card now opens the vault directly.',
      },
      {
        kind: 'improvement',
        title: 'Dark/light toggle in the editor',
        desc: 'Switch theme without leaving the mind map.',
      },
      {
        kind: 'improvement',
        title: 'Audio attachments',
        desc: 'Audio files attached to a node now play inline instead of only downloading.',
      },
      {
        kind: 'fix',
        title: 'Editing a vault no longer reloads every preview',
        desc: 'Changing one vault’s color, note or labels used to re-render and re-fetch the whole list.',
      },
      {
        kind: 'fix',
        title: 'Zooming no longer scrolls the page',
        desc: 'Ctrl+scroll now zooms the canvas cleanly.',
      },
      {
        kind: 'fix',
        title: 'Previews of collapsed maps',
        desc: 'Vault previews render correctly for maps with folded branches.',
      },
      {
        kind: 'fix',
        title: 'PDF export artifacts',
        desc: 'Fixed a stray line and colour bleed in the exported PDF logo.',
      },
    ],
  },
  {
    version: '0.3.30',
    date: '2026-08-06',
    highlights: 'macOS desktop builds.',
    items: [
      {
        kind: 'feature',
        title: 'macOS support',
        desc: 'A universal DMG now runs natively on both Apple Silicon and Intel Macs, alongside the Windows and Linux builds.',
      },
      {
        kind: 'improvement',
        title: 'Updated app framework',
        desc: 'Moved to React 19 and refreshed the desktop runtime.',
      },
    ],
  },
  {
    version: '0.3.29',
    date: '2026-06-05',
    highlights: 'FreeMind import and export.',
    items: [
      {
        kind: 'feature',
        title: 'FreeMind import',
        desc: 'Open a FreeMind .mm file as a new encrypted vault, keeping colours, positions, folded branches, links and notes.',
      },
      {
        kind: 'feature',
        title: 'FreeMind export',
        desc: 'Export any mind map back to a FreeMind .mm file from the editor export menu.',
      },
    ],
  },
];
