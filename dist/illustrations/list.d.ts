/** Every picture and when to use it, without the drawings. */
export declare const ILLUSTRATIONS: readonly [{
    readonly name: "nothing-here-yet";
    readonly product: null;
    readonly shows: "An empty folder with a dotted sheet about to go in";
    readonly use: "A list or page that has no entries yet. Put the button that adds the first one below it.";
}, {
    readonly name: "no-internet";
    readonly product: null;
    readonly shows: "A router with its cable pulled out";
    readonly use: "The device is offline or the server can't be reached. Offer to try again.";
}, {
    readonly name: "welcome";
    readonly product: null;
    readonly shows: "An open front door with the light on";
    readonly use: "Sign-in, sign-up and first-visit pages of any app. The door takes the colour of the product named beside it.";
}, {
    readonly name: "page-not-found";
    readonly product: null;
    readonly shows: "A street with an empty plot where the house should be";
    readonly use: "The address leads to no page (404). Offer the way back to the start page.";
}, {
    readonly name: "no-access";
    readonly product: null;
    readonly shows: "The closed front door with a rope across it";
    readonly use: "The person is signed in but may not see this page (403). Say who can give access.";
}, {
    readonly name: "something-went-wrong";
    readonly product: null;
    readonly shows: "A server cabinet with one unit hanging loose, and an open toolbox";
    readonly use: "A fault on our side (500). Say that nothing was lost only if that is certain, and offer to try again.";
}, {
    readonly name: "nothing-found";
    readonly product: null;
    readonly shows: "A magnifying glass over the one empty place on a full shelf";
    readonly use: "A search or filter has no matches, but there are entries. Offer to clear the search.";
}, {
    readonly name: "all-done";
    readonly product: null;
    readonly shows: "A clipboard with every line ticked, and a cup of tea";
    readonly use: "Everything is saved or finished: the end of a set-up, an empty to-do list. Only after the server has confirmed it.";
}, {
    readonly name: "waiting-for-approval";
    readonly product: null;
    readonly shows: "A sheet with the place for its seal still open, beside an hourglass";
    readonly use: "A request has been sent and someone has yet to approve it: leave, orders, access.";
}, {
    readonly name: "working-offline";
    readonly product: null;
    readonly shows: "A letter in the post box, and a mast without a signal";
    readonly use: "There is no connection, but what was entered is kept on this device and is sent later. If nothing is kept, use no-internet.";
}, {
    readonly name: "team-invitation";
    readonly product: null;
    readonly shows: "Two colleagues at a table with a free chair and a letter";
    readonly use: "Inviting people to a company or team, and accepting an invitation.";
}, {
    readonly name: "new-company";
    readonly product: null;
    readonly shows: "A new office building with a ribbon across the entrance";
    readonly use: "Setting up a company, and the page that says it is ready.";
}, {
    readonly name: "two-step-sign-in";
    readonly product: null;
    readonly shows: "A phone confirming the lock on a door";
    readonly use: "Setting up or explaining sign-in in two steps, and the page that asks for the second step.";
}, {
    readonly name: "app-update";
    readonly product: null;
    readonly shows: "A phone with a gap, and the new version in an open box";
    readonly use: "A newer version of the phone app is ready to install.";
}, {
    readonly name: "payment-received";
    readonly product: null;
    readonly shows: "A receipt with a tick coming out of the printer, beside coins";
    readonly use: "A payment has arrived. Only after the server or the bank has confirmed it.";
}, {
    readonly name: "pos-upi-payment";
    readonly product: "pos";
    readonly shows: "A phone paying at a QR stand on the shop counter";
    readonly use: "Taking or setting up UPI payments in POS.";
}, {
    readonly name: "hr-check-in-site";
    readonly product: "hr";
    readonly shows: "A worker checking in at a building site with a crane, inside the allowed area";
    readonly use: "Checking in by location, and setting up work sites in HR.";
}, {
    readonly name: "masterflow-campus";
    readonly product: "masterflow";
    readonly shows: "Two students walking to the school building";
    readonly use: "First visit and overview pages of MasterFlow, and setting up a campus.";
}, {
    readonly name: "store-first-product";
    readonly product: "store";
    readonly shows: "The first jar on an empty shelf, with a dotted place for the next one";
    readonly use: "A shop that has no products yet. Put the button that adds the first one below it.";
}, {
    readonly name: "store-online-shop";
    readonly product: "store";
    readonly shows: "A shop front with an awning, built into a browser window";
    readonly use: "Opening the online shop, its settings, and the page before it is published.";
}, {
    readonly name: "store-parcel-door";
    readonly product: "store";
    readonly shows: "A parcel handed over at an open front door";
    readonly use: "Delivery: setting it up, or an order list with nothing to deliver.";
}, {
    readonly name: "store-stock-count";
    readonly product: "store";
    readonly shows: "A clipboard with a half-ticked list in front of stacked boxes";
    readonly use: "Starting or continuing a stock count.";
}, {
    readonly name: "store-enquiry";
    readonly product: "store";
    readonly shows: "A customer putting a letter into the shop's letter box";
    readonly use: "The enquiries page, before the first one arrives and where it is explained.";
}, {
    readonly name: "pos-first-bill";
    readonly product: "pos";
    readonly shows: "A shopkeeper at the counter holding out a bill";
    readonly use: "The counter before the first sale, and an empty list of bills.";
}, {
    readonly name: "pos-goods-back";
    readonly product: "pos";
    readonly shows: "A box going from a shopping bag back to its place on the shelf";
    readonly use: "Returns: taking goods back, or no returns yet.";
}, {
    readonly name: "pos-cash-count";
    readonly product: "pos";
    readonly shows: "A cash box and stacks of coins under a lamp, with the shutter down";
    readonly use: "Closing the day and counting the cash.";
}, {
    readonly name: "pos-receipt-printer";
    readonly product: "pos";
    readonly shows: "A receipt printer with a bill coming out";
    readonly use: "Connecting or choosing a receipt printer, or no printer found.";
}, {
    readonly name: "pos-no-internet";
    readonly product: "pos";
    readonly shows: "A market stall that goes on selling beside a mast without signal";
    readonly use: "Selling while the counter is offline, where that works. For a page that can't load, use no-internet.";
}, {
    readonly name: "shlk-short-road";
    readonly product: "shlk";
    readonly shows: "A straight bridge over a valley, with the long winding road below it";
    readonly use: "What SHLK does: first visit, overview and sign-up pages.";
}, {
    readonly name: "shlk-first-link";
    readonly product: "shlk";
    readonly shows: "A signpost with its first sign and a dotted place for the next one";
    readonly use: "An empty list of links. Put the button that makes the first one below it.";
}, {
    readonly name: "shlk-visits";
    readonly product: "shlk";
    readonly shows: "A visitor walking through a turnstile that counts";
    readonly use: "Visits of a link, before the first one and where counting is explained.";
}, {
    readonly name: "ecapps-street";
    readonly product: "ecapps";
    readonly wide: true;
    readonly shows: "A small shop, a school, a building site and a studio in one street";
    readonly use: "The ecapps company site, across the page. Not in lists or cards.";
}, {
    readonly name: "hr-leave";
    readonly product: "hr";
    readonly shows: "An empty office chair, a packed bag and a calendar with three days marked";
    readonly use: "Asking for leave, the leave calendar, and a leave list without requests.";
}, {
    readonly name: "hr-pay-day";
    readonly product: "hr";
    readonly shows: "A payslip coming out of its envelope, with a glass of tea beside it";
    readonly use: "Payslips and pay day in HR, also before the first payslip is there.";
}, {
    readonly name: "hr-expense-receipt";
    readonly product: "hr";
    readonly shows: "A phone taking a picture of a paper receipt";
    readonly use: "Adding an expense, and an expense list without entries.";
}, {
    readonly name: "hr-team-sites";
    readonly product: "hr";
    readonly shows: "A shop, an office and a workshop, each with a map pin and a person at work";
    readonly use: "Setting up more than one work site, and seeing who works where.";
}, {
    readonly name: "hr-notice-board";
    readonly product: "hr";
    readonly shows: "A woman pinning a new notice to the board";
    readonly use: "Company notices, also when none has been written yet.";
}, {
    readonly name: "masterflow-attendance";
    readonly product: "masterflow";
    readonly shows: "A class seen from behind, one student raising a hand, the teacher holding the register";
    readonly use: "Taking attendance, and a class whose attendance has not been taken today.";
}, {
    readonly name: "masterflow-library";
    readonly product: "masterflow";
    readonly shows: "A library shelf and a student reading beside it";
    readonly use: "The library: books, lending, and a catalogue without books.";
}, {
    readonly name: "masterflow-hostel";
    readonly product: "masterflow";
    readonly shows: "A hostel room with the key in its open door, a trunk and a bag outside";
    readonly use: "Hostel rooms: giving someone a room, and a hostel without rooms yet.";
}, {
    readonly name: "masterflow-bus";
    readonly product: "masterflow";
    readonly shows: "A campus bus at the stop, a student waiting to get on";
    readonly use: "Bus routes, stops and passes.";
}, {
    readonly name: "masterflow-canteen";
    readonly product: "masterflow";
    readonly shows: "A canteen counter with a cook, a pot and a tray of samosas, and a student in front";
    readonly use: "The canteen: menu, orders and its counter.";
}, {
    readonly name: "masterflow-fees";
    readonly product: "masterflow";
    readonly shows: "A mother and her daughter at the fees desk, getting a receipt";
    readonly use: "Fees: what is due, paying and receipts.";
}, {
    readonly name: "masterflow-results";
    readonly product: "masterflow";
    readonly shows: "Two students at the notice board, finding their line in the results";
    readonly use: "Exam results. Not for a failed or withheld result.";
}, {
    readonly name: "masterflow-parent-gate";
    readonly product: "masterflow";
    readonly shows: "A father walking his daughter through the school gate";
    readonly use: "Pages for parents, admission, and a parent signing in for the first time.";
}, {
    readonly name: "pixos-first-gallery";
    readonly product: "pixos";
    readonly shows: "Empty picture frames on a wall, the middle one lit and waiting for a photo";
    readonly use: "App pages of PixOS: no gallery yet, or a gallery without photos. Not for its landing page.";
}, {
    readonly name: "pixos-choosing-photos";
    readonly product: "pixos";
    readonly shows: "Photos on a light table, two of them marked as chosen";
    readonly use: "App pages of PixOS: clients choosing their photos. Not for its landing page.";
}, {
    readonly name: "inv8-invitation";
    readonly product: "inv8";
    readonly shows: "An invitation card with a flower coming out of its envelope";
    readonly use: "Making or sending an invitation, and a list without invitations.";
}, {
    readonly name: "inv8-guests";
    readonly product: "inv8";
    readonly shows: "Two guests entering a hall decorated with drapes and marigolds";
    readonly use: "The guest list, replies, and the event page before guests are added.";
}, {
    readonly name: "inv8-entry-pass";
    readonly product: "inv8";
    readonly shows: "A guest in a wheelchair showing an entry pass at the door, and being let in";
    readonly use: "Entry passes and checking guests in at the door.";
}, {
    readonly name: "devsuite-workbench";
    readonly product: "devsuite";
    readonly shows: "A tidy workbench with a laptop, tools hanging in their places";
    readonly use: "First visit and overview pages of DevSuite, and a workspace without tools yet.";
}, {
    readonly name: "service-delivery-agent";
    readonly product: "service-delivery";
    readonly shows: "A server rack with one lamp on, connected to the server its agent runs on";
    readonly use: "Connecting an agent in Service Delivery, and a list without servers. The green lamp means connected, so not for a lost connection.";
}, {
    readonly name: "friends-pipe-elbow";
    readonly product: "friends-electricals";
    readonly shows: "An orange elbow joining two pipes";
    readonly use: "The group pipes-and-fittings: on its card, at the top of its page, and small for an item of this group without a photo.";
}, {
    readonly name: "friends-water-tank";
    readonly product: "friends-electricals";
    readonly shows: "A water tank on its stand, with a tap";
    readonly use: "The group water-tanks-and-valves: on its card, at the top of its page, and small for an item of this group without a photo.";
}, {
    readonly name: "friends-wall-switch";
    readonly product: "friends-electricals";
    readonly shows: "A switch plate with three switches, one of them on, a socket and a fan regulator";
    readonly use: "The group switches-and-sockets: on its card, at the top of its page, and small for an item of this group without a photo.";
}, {
    readonly name: "friends-mcb";
    readonly product: "friends-electricals";
    readonly shows: "Three circuit breakers side by side on their rail";
    readonly use: "The group mcbs-and-distribution-boxes: on its card, at the top of its page, and small for an item of this group without a photo.";
}, {
    readonly name: "friends-wire-coil";
    readonly product: "friends-electricals";
    readonly shows: "A tied coil of wire with a bare copper end";
    readonly use: "The group wires-and-cables: on its card, at the top of its page, and small for an item of this group without a photo.";
}, {
    readonly name: "friends-led-bulb";
    readonly product: "friends-electricals";
    readonly shows: "An LED bulb alight in its holder";
    readonly use: "The group lighting: on its card, at the top of its page, and small for an item of this group without a photo.";
}];
export type IllustrationName = (typeof ILLUSTRATIONS)[number]['name'];
//# sourceMappingURL=list.d.ts.map