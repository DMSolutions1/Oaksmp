# OAKSMP Website

Premium Minecraft Java + Bedrock Survival SMP site built with HTML, CSS, vanilla JavaScript, GSAP, and Three.js.

## Run locally

Open `index.html` in a browser or serve this directory with a static file server. The cinematic world artwork is local; Three.js and GSAP are optional CDN enhancements.

## Pages

- `index.html` — cinematic home, server summary, world, six features, kit preview, owners section, community CTA
- `store.html` — four kit cards and interactive details modal
- `rules.html` — editable rule categories
- `vote.html` — vote site and reward placeholders
- `contact.html` — community and support details

## Before launch

The configured Minecraft server address is `play.oaksmp.online`. Replace `[CONTACT_EMAIL]`, invite and voting links as needed. Live server state and all purchases require backend integration. Checkout buttons intentionally open details only; payment and delivery are not simulated.

## Live data adapter

`js/integrations.js` is opt-in. Set `window.OAKSMP_CONFIG` before it loads to enable either same-origin JSON endpoint:

```html
<script>
  window.OAKSMP_CONFIG = {
    serverStatusEndpoint: "/api/server-status",
  };
</script>
```

Server status expects `{ "online": true, "players": { "online": 12, "max": 100 } }` and refreshes once per minute. Leave the endpoint empty until your backend is ready; placeholder content remains visible and no requests are made.
