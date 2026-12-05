# Front Page

A local news front page for Google Chrome. It brings together headlines from the RSS feeds of the publications you choose, shows them on one page, and opens each story on the publisher's own website.

It is built with HTML5, CSS and plain JavaScript as an unpacked Chrome extension. There is no server, no account and no separate login. Everything runs inside your browser.

![List view, with all publications side by side (sample headlines)](docs/screenshot-list-view.png)

> Screenshots use sample headlines, not real articles.

---

## Contents

- [Who it is for](#who-it-is-for)
- [Features](#features)
- [Installation](#installation)
- [Using it](#using-it)
- [Updating to a new version](#updating-to-a-new-version)
- [How it treats publishers' websites](#how-it-treats-publishers-websites)
- [Permissions it asks for](#permissions-it-asks-for)
- [Files in this repository](#files-in-this-repository)
- [Known limitations](#known-limitations)
- [Disclaimer, privacy and licence](#disclaimer-privacy-and-licence)

---

## Who it is for

Anyone who follows a lot of news through the working day and would rather see it on one screen than across many open tabs. That includes PR and communications professionals following clients and sectors, and people who track markets, regulators and policy.

## Features

**Reading**
- Three views: **Front page** (one band per publication), **Latest** (all stories in time order) and **List** (a dense headline index, one column per publication)
- List view can fit all selected publications side by side on one screen, or use a fixed 3 to 8 columns, with 8, 12 or 20 headlines per publication
- Thumbnails: Large, Small or Off, and a switch for pictures from paid sites (see below)
- Filters by publication and by section (Top, Markets, Business, Economy, World, India, Opinion, Tech, Policy, Law), and a headline search
- Rearrange publications by dragging their headings

**Sources**
- A catalogue of 96 sources across global business, Indian business, world news, Europe, Asia-Pacific, tech, policy, law and regulation, regulators and central banks, and PR and media, each marked Paid or Free
- Add any website by pasting its address. The tool looks for the site's RSS or Atom feeds
- For sites without a feed, headlines can come from a Google News search of that site
- Track a topic or keyword (for example a company name) through Google News
- Export and import your source list to move your setup to another computer

**Refresh**
- Auto-refresh every 1, 2 or 5 minutes, or off, with a countdown and the time of the last update
- A "New" label on stories that arrived since the page was last open
- Pauses while the tab is hidden and catches up when it is visible again
- All open tabs share one refresh cycle

**New tab**
- Opens on every new tab, with a Yes/No switch to turn that off. The toolbar icon always opens it

**X (Twitter) profiles**
- A Show/Hide switch opens chosen X profiles in a slim Chrome window, docked beside the front page or floating
- Uses your browser's normal X login. Up to three saved profiles, one or two shown at a time, optional reload every 5 or 10 minutes

## Installation

Works in Google Chrome and other Chromium-based browsers (Microsoft Edge, Brave, Arc). It does not work in Safari or Firefox as it is.

1. On this page, click the green **Code** button, then **Download ZIP**.
2. Unzip the file into a folder you will keep, for example `Documents/front-page`. The browser loads the extension from that folder, so do not delete or move it afterwards.
3. In Chrome, type `chrome://extensions` in the address bar and press Enter. (In Edge: `edge://extensions`.)
4. Turn on **Developer mode** (switch at the top right).
5. Click **Load unpacked** and choose the unzipped folder (the one that contains `manifest.json`).
6. Click the puzzle-piece icon in Chrome's toolbar and pin **Front Page**, so you can open it with one click.
7. Open a new tab. The front page appears.

If **Developer mode** cannot be switched on, your computer's administrator (for example a company IT policy) has disabled it. The extension cannot be installed this way on that computer.

## Using it

**Top bar**
- **⊕ Sources**: choose, add and arrange sources (see below)
- **x/y feeds**: shows how many feeds loaded. Click it for details of any that failed
- **Live**: auto-refresh status. Click it to change the interval, pause it, or refresh now
- **𝕏 panel Show / Hide** and **⚙**: X profile windows and their settings
- **Open on every new tab Yes / No**

**Sources window**
- **My sources**: your active sources in page order. Use the arrows to reorder, tick or untick sections, and see whether each feed is working. Export and Import are at the bottom
- **Catalogue**: click **+ Add** on any source to put it on your page
- **Add new**: three ways to add something not in the catalogue
  1. *Website or RSS feed*: paste a site address. The tool finds its feeds and you choose which to add
  2. *Google News: a website*: for sites without a feed. Headlines only, no pictures
  3. *Google News: topic or keyword*: for example `"Tata Steel" OR "APL Apollo"`

**Rearranging**
Drag a publication's name (the column heading in List view, or the section heading on the Front page, marked ⠿) onto another publication to place it before or after.

## Updating to a new version

1. Download the new version (Code → Download ZIP) and unzip it.
2. Replace the files in your existing folder with the new ones.
3. Go to `chrome://extensions` and click the circular reload icon on **Front Page**.

Your sources and settings are kept, because they are stored in Chrome, not in the folder.

## How it treats publishers' websites

The tool is designed to place as little load on publishers' websites as possible:

- It reads only the RSS feeds that publishers make available for this purpose
- Feed requests are sent **without** your login cookies, and ask whether the feed has changed before downloading it again
- Feeds are fetched a few at a time, not all at once
- Sites known to rate-limit strictly (for example ft.com, bloomberg.com, wsj.com, nytimes.com, economist.com) are polled at most every 5 minutes. Google News searches are polled at most every 5 minutes
- If a site replies "429 Too Many Requests" or "403 Forbidden", the tool sends that site no requests of any kind for one hour and shows it as paused
- Where a feed has no picture, the tool reads the article page once, without your login, to find the share image that the page provides for social media previews. These picture lookups follow strict limits:
  - only for stories currently on screen, newest first, one lookup at a time across all sites
  - rate-limited sites (FT, Bloomberg, WSJ and others): at most one every 20 seconds and 10 per hour
  - other sites: at most one every 5 seconds and 30 per hour
  - the hourly count is shared by all open tabs, and each story is looked up only once
  - **Pictures from paid sites: Off** stops lookups on paid and rate-limited sites entirely. Their stories then show a coloured tile
- Full articles are always read on the publisher's own website, under your own subscription. The tool does not copy, store or display article text beyond the headline and summary that the feed itself provides

## Permissions it asks for

| Permission | Why |
|---|---|
| Read and change data on all websites | To fetch the feeds you choose, including any site you add yourself |
| Tabs | To notice when you open a new tab (for the "Open on every new tab" switch) and to manage the X windows |
| Storage | To remember your sources, settings and recently loaded headlines on your computer |
| Alarms | For the optional X reload timer |

## Files in this repository

| File | What it is |
|---|---|
| `manifest.json` | The extension's description for Chrome: name, version, permissions |
| `newtab.html`, `newtab.css`, `newtab.js` | The front page itself |
| `catalog.js` | The catalogue of sources and their feed addresses |
| `social.js` | The X panel controls |
| `background.js` | New-tab handling, the toolbar icon and the X windows |
| `docs/` | Screenshots used in this README |
| `README.md` | This guide |
| `LICENSE` | The MIT licence |
| `DISCLAIMER.md` | Legal disclaimer and trademark notice |
| `PRIVACY.md` | What data the extension handles |
| `CHANGELOG.md` | Version history |

## Known limitations

- Feed addresses change from time to time. If a feed stops working, it shows as failed under **Sources → My sources**. Untick it, or add the site again under **Add new**
- Some publications' feeds carry no pictures. Because of the limits above, pictures for those sites appear gradually (for FT, up to 10 an hour), with a coloured tile until then
- Google News sources show headlines and links only, and their links pass through Google News before opening the article
- The X windows depend on X's website and your X login in Chrome
- This is a personal project, provided as is. It is not published on the Chrome Web Store

## Disclaimer, privacy and licence

- **Disclaimer:** this is an independent personal project, not affiliated with or endorsed by any publication or platform it can display. See [DISCLAIMER.md](DISCLAIMER.md)
- **Privacy:** the extension collects no data and sends nothing to its author. See [PRIVACY.md](PRIVACY.md)
- **Licence:** released under the [MIT License](LICENSE). Copyright (c) 2026 Rohit Jain

---

Created by Rohit Jain. Contact: [acsrohit@outlook.com](mailto:acsrohit@outlook.com)
