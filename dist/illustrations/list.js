"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.ILLUSTRATIONS = void 0;
/** Every picture and when to use it, without the drawings. */
exports.ILLUSTRATIONS = [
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
        "shows": "An invitation card with a flower coming out of its envelope",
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
    },
    {
        "name": "friends-pipe-elbow",
        "product": "friends-electricals",
        "shows": "An orange elbow joining two pipes",
        "use": "The group pipes-and-fittings: on its card, at the top of its page, and small for an item of this group without a photo."
    },
    {
        "name": "friends-water-tank",
        "product": "friends-electricals",
        "shows": "A water tank on its stand, with a tap",
        "use": "The group water-tanks-and-valves: on its card, at the top of its page, and small for an item of this group without a photo."
    },
    {
        "name": "friends-wall-switch",
        "product": "friends-electricals",
        "shows": "A switch plate with three switches, one of them on, a socket and a fan regulator",
        "use": "The group switches-and-sockets: on its card, at the top of its page, and small for an item of this group without a photo."
    },
    {
        "name": "friends-mcb",
        "product": "friends-electricals",
        "shows": "Three circuit breakers side by side on their rail",
        "use": "The group mcbs-and-distribution-boxes: on its card, at the top of its page, and small for an item of this group without a photo."
    },
    {
        "name": "friends-wire-coil",
        "product": "friends-electricals",
        "shows": "A tied coil of wire with a bare copper end",
        "use": "The group wires-and-cables: on its card, at the top of its page, and small for an item of this group without a photo."
    },
    {
        "name": "friends-led-bulb",
        "product": "friends-electricals",
        "shows": "An LED bulb alight in its holder",
        "use": "The group lighting: on its card, at the top of its page, and small for an item of this group without a photo."
    }
];
//# sourceMappingURL=list.js.map