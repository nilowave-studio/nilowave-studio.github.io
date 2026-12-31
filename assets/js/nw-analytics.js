/* Removed. This file used to load PostHog; the tracking was taken out of the site on
 * 31 December 2026 and nothing loads here any more.
 *
 * It stays at this path as a tombstone on purpose. Cloudflare Pages keeps serving a
 * removed file from the edge for up to seven days (s-maxage=604800), so deleting the
 * file left the old loader reachable at this URL long after the site stopped asking
 * for it. This neutral file is deployed over it, and a visitor or a crawler that
 * still requests the path gets an empty script instead of the old one.
 *
 * No page references it. If measurement comes back, it comes back as a new file with
 * a new name and a privacy page that says so.
 */
