# OAKSMP Website

Premium Minecraft Java Survival SMP site built with HTML, CSS, vanilla JavaScript, GSAP, and Three.js.

## Run locally

Open `index.html` in a browser or serve this directory with a static file server. The cinematic world artwork is local; Three.js and GSAP are optional CDN enhancements.

## Pages

- `index.html` — cinematic home, server summary, world, six features, kit preview, leaderboard preview, community CTA
- `store.html` — four kit cards and interactive details modal
- `leaderboard.html` — top three plus sample ranking list
- `rules.html` — editable rule categories
- `vote.html` — vote site and reward placeholders
- `contact.html` — community and support details

## Before launch

Replace `[SERVER_IP]`, `[CONTACT_EMAIL]`, invite and voting links, and leaderboard/sample statistics. Live server state and all purchases require backend integration. Checkout buttons intentionally open details only; payment and delivery are not simulated.

## Live data adapter

`js/integrations.js` is opt-in. Set `window.OAKSMP_CONFIG` before it loads to enable either same-origin JSON endpoint:

```html
<script>window.OAKSMP_CONFIG = {
  serverStatusEndpoint: '/api/server-status',
  leaderboardEndpoint: '/api/leaderboard'
};</script>
```

Server status expects `{ "online": true, "players": { "online": 12, "max": 100 } }` and refreshes once per minute. Leaderboard accepts `{ "players": [{ "rank": 1, "username": "PlayerName", "uuid": "...", "role": "Builder", "statLabel": "3,120 pts", "headUrl": "/api/player-head/..." }] }`. Head URLs can be same-origin or HTTPS. Keep both endpoint settings empty until your backend is ready; sample content remains visible and no requests are made.

The leaderboard markup uses `data-rank`, `data-player-name`, `data-player-stat`, and `data-player-head` hooks. Return one `headUrl` per player when your backend can provide a rendered skin head; otherwise the pixel fallback remains visible. Player data is inserted as text, and only same-origin or HTTPS head image URLs are accepted.
