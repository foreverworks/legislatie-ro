// Commits the portal's new consolidations: one commit per consolidation, oldest first, dated with
// the day it came into force. It reads the portal with the legislatie parser of
// foreverworks/mcps (servers/legislatie) as a library, through the egress Worker.
//
// Not built yet: it waits for the parser to land on foreverworks/mcps main (foreverworks/mcps#50).
// Until then it changes nothing, and the nightly run publishes nothing.

console.log("sync: waiting for the legislatie parser (foreverworks/mcps#50); nothing to do");
