// Made by scripts/illustrations.mjs. Change the SVG or list.json, not this file.
import type { IllustrationInfo } from './types.js';

/** Every picture and when to use it, without the drawings. */
export const ILLUSTRATIONS = [
  {
    "name": "nothing-here-yet",
    "product": null,
    "shows": "An empty folder with a dotted sheet about to go in",
    "use": "A list or page that has no entries yet. Put the button that adds the first one below it."
  },
  {
    "name": "no-internet",
    "product": null,
    "shows": "A router with its cable pulled out",
    "use": "The device is offline or the server can't be reached. Offer to try again."
  },
  {
    "name": "welcome",
    "product": null,
    "shows": "An open front door with the light on",
    "use": "Sign-in, sign-up and first-visit pages of any app. The door takes the colour of the product named beside it."
  },
  {
    "name": "pos-upi-payment",
    "product": "pos",
    "shows": "A phone paying at a QR stand on the shop counter",
    "use": "Taking or setting up UPI payments in POS."
  },
  {
    "name": "hr-check-in-site",
    "product": "hr",
    "shows": "A worker checking in at a building site, inside the allowed area",
    "use": "Checking in by location, and setting up work sites in HR."
  },
  {
    "name": "masterflow-campus",
    "product": "masterflow",
    "shows": "Two students walking to the school building",
    "use": "First visit and overview pages of MasterFlow, and setting up a campus."
  },
  {
    "name": "store-first-product",
    "product": "store",
    "shows": "The first jar on an empty shelf, with a dotted place for the next one",
    "use": "A shop that has no products yet. Put the button that adds the first one below it."
  },
  {
    "name": "store-online-shop",
    "product": "store",
    "shows": "A shop front with an awning, built into a browser window",
    "use": "Opening the online shop, its settings, and the page before it is published."
  },
  {
    "name": "store-parcel-door",
    "product": "store",
    "shows": "A parcel handed over at an open front door",
    "use": "Delivery: setting it up, or an order list with nothing to deliver."
  },
  {
    "name": "store-stock-count",
    "product": "store",
    "shows": "A clipboard with a half-ticked list in front of stacked boxes",
    "use": "Starting or continuing a stock count."
  },
  {
    "name": "store-enquiry",
    "product": "store",
    "shows": "A customer putting a letter into the shop's letter box",
    "use": "The enquiries page, before the first one arrives and where it is explained."
  }
] as const satisfies readonly IllustrationInfo[];

export type IllustrationName = (typeof ILLUSTRATIONS)[number]['name'];
