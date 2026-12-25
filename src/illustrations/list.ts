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
    "name": "hr-leave",
    "product": "hr",
    "shows": "An empty office chair, a packed bag and a calendar with three days marked",
    "use": "Asking for leave, the leave calendar, and a leave list without requests."
  },
  {
    "name": "hr-pay-day",
    "product": "hr",
    "shows": "A payslip coming out of its envelope, with a glass of tea beside it",
    "use": "Payslips and pay day in HR, also before the first payslip is there."
  },
  {
    "name": "hr-expense-receipt",
    "product": "hr",
    "shows": "A phone taking a picture of a paper receipt",
    "use": "Adding an expense, and an expense list without entries."
  },
  {
    "name": "hr-team-sites",
    "product": "hr",
    "shows": "A shop, an office and a workshop, each with a map pin and a person at work",
    "use": "Setting up more than one work site, and seeing who works where."
  },
  {
    "name": "hr-notice-board",
    "product": "hr",
    "shows": "A woman pinning a new notice to the board",
    "use": "Company notices, also when none has been written yet."
  }
] as const satisfies readonly IllustrationInfo[];

export type IllustrationName = (typeof ILLUSTRATIONS)[number]['name'];
