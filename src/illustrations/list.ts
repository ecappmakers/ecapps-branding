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
  },
  {
    "name": "pos-first-bill",
    "product": "pos",
    "shows": "A shopkeeper at the counter holding out a bill",
    "use": "The counter before the first sale, and an empty list of bills."
  },
  {
    "name": "pos-goods-back",
    "product": "pos",
    "shows": "A box going from a shopping bag back to its place on the shelf",
    "use": "Returns: taking goods back, or no returns yet."
  },
  {
    "name": "pos-cash-count",
    "product": "pos",
    "shows": "A cash box and stacks of coins under a lamp, with the shutter down",
    "use": "Closing the day and counting the cash."
  },
  {
    "name": "pos-receipt-printer",
    "product": "pos",
    "shows": "A receipt printer with a bill coming out",
    "use": "Connecting or choosing a receipt printer, or no printer found."
  },
  {
    "name": "pos-no-internet",
    "product": "pos",
    "shows": "A market stall that goes on selling beside a mast without signal",
    "use": "Selling while the counter is offline, where that works. For a page that can't load, use no-internet."
  },
  {
    "name": "shlk-short-road",
    "product": "shlk",
    "shows": "A straight bridge over a valley, with the long winding road below it",
    "use": "What SHLK does: first visit, overview and sign-up pages."
  },
  {
    "name": "shlk-first-link",
    "product": "shlk",
    "shows": "A signpost with its first sign and a dotted place for the next one",
    "use": "An empty list of links. Put the button that makes the first one below it."
  },
  {
    "name": "shlk-visits",
    "product": "shlk",
    "shows": "A visitor walking through a turnstile that counts",
    "use": "Visits of a link, before the first one and where counting is explained."
  },
  {
    "name": "ecapps-street",
    "product": "ecapps",
    "wide": true,
    "shows": "A small shop, a school, a building site and a studio in one street",
    "use": "The ecapps company site, across the page. Not in lists or cards."
  }
] as const satisfies readonly IllustrationInfo[];

export type IllustrationName = (typeof ILLUSTRATIONS)[number]['name'];
