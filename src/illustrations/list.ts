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
    "name": "page-not-found",
    "product": null,
    "shows": "A street with an empty plot where the house should be",
    "use": "The address leads to no page (404). Offer the way back to the start page."
  },
  {
    "name": "no-access",
    "product": null,
    "shows": "The closed front door with a rope across it",
    "use": "The person is signed in but may not see this page (403). Say who can give access."
  },
  {
    "name": "something-went-wrong",
    "product": null,
    "shows": "A server cabinet with one unit hanging loose, and an open toolbox",
    "use": "A fault on our side (500). Say that nothing was lost only if that is certain, and offer to try again."
  },
  {
    "name": "nothing-found",
    "product": null,
    "shows": "A magnifying glass over the one empty place on a full shelf",
    "use": "A search or filter has no matches, but there are entries. Offer to clear the search."
  },
  {
    "name": "all-done",
    "product": null,
    "shows": "A clipboard with every line ticked, and a cup of tea",
    "use": "Everything is saved or finished: the end of a set-up, an empty to-do list. Only after the server has confirmed it."
  },
  {
    "name": "waiting-for-approval",
    "product": null,
    "shows": "A sheet with the place for its seal still open, beside an hourglass",
    "use": "A request has been sent and someone has yet to approve it: leave, orders, access."
  },
  {
    "name": "working-offline",
    "product": null,
    "shows": "A letter in the post box, and a mast without a signal",
    "use": "There is no connection, but what was entered is kept on this device and is sent later. If nothing is kept, use no-internet."
  },
  {
    "name": "team-invitation",
    "product": null,
    "shows": "Two colleagues at a table with a free chair and a letter",
    "use": "Inviting people to a company or team, and accepting an invitation."
  },
  {
    "name": "new-company",
    "product": null,
    "shows": "A new office building with a ribbon across the entrance",
    "use": "Setting up a company, and the page that says it is ready."
  },
  {
    "name": "two-step-sign-in",
    "product": null,
    "shows": "A phone confirming the lock on a door",
    "use": "Setting up or explaining sign-in in two steps, and the page that asks for the second step."
  },
  {
    "name": "app-update",
    "product": null,
    "shows": "A phone with a gap, and the new version in an open box",
    "use": "A newer version of the phone app is ready to install."
  },
  {
    "name": "payment-received",
    "product": null,
    "shows": "A receipt with a tick coming out of the printer, beside coins",
    "use": "A payment has arrived. Only after the server or the bank has confirmed it."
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
    "shows": "A worker checking in at a building site with a crane, inside the allowed area",
    "use": "Checking in by location, and setting up work sites in HR."
  },
  {
    "name": "masterflow-campus",
    "product": "masterflow",
    "shows": "Two students walking to the school building",
    "use": "First visit and overview pages of MasterFlow, and setting up a campus."
  }
] as const satisfies readonly IllustrationInfo[];

export type IllustrationName = (typeof ILLUSTRATIONS)[number]['name'];
