/* New Leaf visit counter (marketing only). Counts go to Aurora Booking's server (not first-party); Aurora stores no IPs or user agents.
   Add with <script src="/visit-counter.js" defer></script> ONLY on: index, Resources, find-help, recovery-houses, public_notice_joint_commission.
   NEVER on get-started.html (online intake) or any booking / contact / health-info page. Not in header_footer.js.
   Sends only 3 things, once, when someone ARRIVES from outside the site (moving between our own pages sends nothing):
     p = the page path, without the ?... part (max 100 characters)
     s = where they came from: one of facebook / google / direct / other
     c = utm_campaign from our own tagged links (letters, numbers, dashes; max 40 characters)
   It does NOT send the full URL, the referrer, fbclid/gclid or anything else. (The referrer is only read inside the browser to pick one of the 4 source words.) It stores nothing in the browser (no cookies, no storage).
   Aurora's server keeps only: time + these 3 fields. No IP address, no user agent. Kept 12 months, then deleted. Never sold, shared or combined with other data. */
(function () {
  try {
    var ref = document.referrer || "";
    var fromUs = false;
    try { fromUs = !!ref && new URL(ref).hostname === location.hostname; } catch (e) {}
    if (fromUs) return;                                        // moving between our own pages: send nothing

    var q = new URLSearchParams(location.search);
    var tag = (q.get("utm_source") || "").toLowerCase();
    var host = ""; try { host = ref ? new URL(ref).hostname : ""; } catch (e) {}
    var s;
    if (tag) s = /^(facebook|fb|instagram|ig|messenger)$/.test(tag) ? "facebook" : tag === "google" ? "google" : "other";
    else if (!host) s = "direct";
    else if (/(^|\.)(facebook\.com|fb\.com|fb\.me|messenger\.com|instagram\.com)$/.test(host)) s = "facebook";
    else if (/(^|\.)google\.[a-z.]+$/.test(host)) s = "google";
    else s = "other";

    var c = (q.get("utm_campaign") || "").toLowerCase().replace(/[^a-z0-9-]+/g, "-").replace(/^-+|-+$/g, "").slice(0, 40);
    var p = location.pathname.slice(0, 100);

    navigator.sendBeacon("https://aurorabooking.us/t/newleaf?p=" + encodeURIComponent(p) + "&s=" + s + "&c=" + encodeURIComponent(c));
  } catch (e) {}
})();
