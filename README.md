<p align="center">
  <a href="https://www.francisnaga.site/">
    <img src="public/logo.svg" alt="Naga logo" width="84" height="84" />
  </a>
</p>

<h1 align="center">Francis Naga</h1>

<p align="center">
  The source of <a href="https://www.francisnaga.site/">francisnaga.site</a>: my work, my drawings and a short story you can walk through.
</p>

## Work on the site

- [Notes](https://study.francisnaga.site): paid course notes and past questions, with watermarked in-browser reading and Paystack checkout.
- [Jetty](https://jetty.francisnaga.site): campus marketplace and off-campus lodge directory for Nigeria Maritime University.
- [Inkto](https://play.google.com/store/apps/details?id=com.inkto.app): Android app that turns documents and voice notes into editable text.
- [CemGuard](https://github.com/francisnaga/CemGuard): predictive maintenance prototype running on simulated data.

## Run it

```bash
npm ci --ignore-scripts
npm run dev
```

Before pushing:

```bash
bash scripts/guard.sh && npm run lint && npm run build && npm test
```

React 19, Vite and plain CSS. How it is put together: [DESIGN_SYSTEM.md](DESIGN_SYSTEM.md).

## Licence

MIT.
