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
    readonly name: "pos-upi-payment";
    readonly product: "pos";
    readonly shows: "A phone paying at a QR stand on the shop counter";
    readonly use: "Taking or setting up UPI payments in POS.";
}, {
    readonly name: "hr-check-in-site";
    readonly product: "hr";
    readonly shows: "A worker checking in at a building site, inside the allowed area";
    readonly use: "Checking in by location, and setting up work sites in HR.";
}, {
    readonly name: "masterflow-campus";
    readonly product: "masterflow";
    readonly shows: "Two students walking to the school building";
    readonly use: "First visit and overview pages of MasterFlow, and setting up a campus.";
}];
export type IllustrationName = (typeof ILLUSTRATIONS)[number]['name'];
//# sourceMappingURL=list.d.ts.map