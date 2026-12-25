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
  },
  {
    "name": "masterflow-attendance",
    "product": "masterflow",
    "shows": "A class seen from behind, one student raising a hand, the teacher holding the register",
    "use": "Taking attendance, and a class whose attendance has not been taken today."
  },
  {
    "name": "masterflow-library",
    "product": "masterflow",
    "shows": "A library shelf and a student reading beside it",
    "use": "The library: books, lending, and a catalogue without books."
  },
  {
    "name": "masterflow-hostel",
    "product": "masterflow",
    "shows": "A hostel room with the key in its open door, a trunk and a bag outside",
    "use": "Hostel rooms: giving someone a room, and a hostel without rooms yet."
  },
  {
    "name": "masterflow-bus",
    "product": "masterflow",
    "shows": "A campus bus at the stop, a student waiting to get on",
    "use": "Bus routes, stops and passes."
  },
  {
    "name": "masterflow-canteen",
    "product": "masterflow",
    "shows": "A canteen counter with a cook, a pot and a tray of samosas, and a student in front",
    "use": "The canteen: menu, orders and its counter."
  },
  {
    "name": "masterflow-fees",
    "product": "masterflow",
    "shows": "A mother and her daughter at the fees desk, getting a receipt",
    "use": "Fees: what is due, paying and receipts."
  },
  {
    "name": "masterflow-results",
    "product": "masterflow",
    "shows": "Two students at the notice board, finding their line in the results",
    "use": "Exam results. Not for a failed or withheld result."
  },
  {
    "name": "masterflow-parent-gate",
    "product": "masterflow",
    "shows": "A father walking his daughter through the school gate",
    "use": "Pages for parents, admission, and a parent signing in for the first time."
  },
  {
    "name": "pixos-first-gallery",
    "product": "pixos",
    "shows": "Empty picture frames on a wall, the middle one lit and waiting for a photo",
    "use": "App pages of PixOS: no gallery yet, or a gallery without photos. Not for its landing page."
  },
  {
    "name": "pixos-choosing-photos",
    "product": "pixos",
    "shows": "Photos on a light table, two of them marked as chosen",
    "use": "App pages of PixOS: clients choosing their photos. Not for its landing page."
  },
  {
    "name": "inv8-invitation",
    "product": "inv8",
    "shows": "An invitation card with a lotus coming out of its envelope",
    "use": "Making or sending an invitation, and a list without invitations."
  },
  {
    "name": "inv8-guests",
    "product": "inv8",
    "shows": "Two guests entering a hall decorated with drapes and marigolds",
    "use": "The guest list, replies, and the event page before guests are added."
  },
  {
    "name": "inv8-entry-pass",
    "product": "inv8",
    "shows": "A guest in a wheelchair showing an entry pass at the door, and being let in",
    "use": "Entry passes and checking guests in at the door."
  },
  {
    "name": "devsuite-workbench",
    "product": "devsuite",
    "shows": "A tidy workbench with a laptop, tools hanging in their places",
    "use": "First visit and overview pages of DevSuite, and a workspace without tools yet."
  },
  {
    "name": "service-delivery-agent",
    "product": "service-delivery",
    "shows": "A server rack with one lamp on, connected to the server its agent runs on",
    "use": "Connecting an agent in Service Delivery, and a list without servers. The green lamp means connected, so not for a lost connection."
  }
] as const satisfies readonly IllustrationInfo[];

export type IllustrationName = (typeof ILLUSTRATIONS)[number]['name'];
