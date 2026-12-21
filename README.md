# Pulse

[Open Pulse ↗](https://pulse-haswanth.vercel.app)

Model subscription revenue as pricing, signups and churn change.

Starting with 240 subscribers at $29 per month, adding 44 and losing 7 gives **277 subscribers and $8,033 MRR** in month one.

## Try it

Adjust the sliders and compare your scenario with the sample baseline. Expand the monthly breakdown or export the full forecast as CSV.

## Run locally

Open `index.html` in a modern browser or serve the repository root with Python 3.

```sh
python3 -m http.server 8080 --bind 127.0.0.1
```

Visit [localhost:8080](http://localhost:8080). No install or API keys required. To run the logic tests with Node 22 or later, use `node --test test.js`.

## Limits

All numbers are simulated. Cancellations are rounded before adding new subscribers. Pricing is constant within each scenario. No billing accounts are connected.

**Status** · Working browser app. Inputs stay in this tab.

**License** · All rights reserved.
