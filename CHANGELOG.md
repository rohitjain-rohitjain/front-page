# Changelog

## 6.1
- Renamed from "Front Page by Rohit Jain" to "Front Page"
- Pictures return for paid and rate-limited sites, under strict limits: one lookup at a time, without login, only for stories on screen, newest first. Rate-limited sites (FT, Bloomberg, WSJ and others) at most one every 20 seconds and 10 per hour, other sites at most one every 5 seconds and 30 per hour. The hourly count is shared by all open tabs
- New switch: "Pictures from paid sites: On / Off"
- A "403 Forbidden" reply now pauses a site for one hour, as "429 Too Many Requests" already did
- Contact email added to README, DISCLAIMER and PRIVACY

## 6.0
- Sites known to rate-limit strictly (FT, Bloomberg, WSJ, NYT, The Economist and others) are polled at most every 5 minutes
- A site that replies "429 Too Many Requests" is paused for one hour and shown as paused
- Picture lookups are never made on paid or rate-limited sites, are sent without login, run one at a time and are capped at 20 per site per hour
- Fewer default sections for FT and Bloomberg (others can still be ticked under My sources)

## 5.0
- X panel now opens profiles in a slim, real Chrome window, docked beside the front page or floating, so the normal X login works
- "𝕏 panel Show / Hide" switch and settings in the top bar

## 4.0
- "Open on every new tab" Yes / No switch
- Heading changed to "Front Page by Rohit Jain"
- First, embedded version of the X panel (replaced in 5.0)

## 3.0
- Visible auto-refresh ("Live") every 1, 2 or 5 minutes, default 2
- Feed requests sent without login cookies, with conditional requests
- Google News sources polled at most every 5 minutes
- Refresh pauses while the tab is hidden, and all tabs share one refresh
- "New" labels on recently arrived stories
- Drag a publication's heading to change its position

## 2.0
- Sources manager with a catalogue of 96 sources
- Add any site by address, or through Google News by site or keyword
- Export and import of sources
- List view column control, including "Fit all"

## 1.1
- List view and Thumbnails setting (Large, Small, Off)

## 1.0
- First version: Front page and Latest views from seven publications' RSS feeds
