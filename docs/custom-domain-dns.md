# Fix equitrack.io → GitHub Pages

## What was wrong

`equitrack.io` DNS currently points to **AWS parking** (not GitHub). The server returns a tiny page that redirects to `/lander`, which is why you see a blank screen.

GitHub Pages was configured to use `equitrack.io`, so `https://bernardopmtld.github.io/equitracker/` also redirected to the broken domain.

## Working URL (until DNS is fixed)

**https://bernardopmtld.github.io/equitracker/**

Use this for development and Supabase auth URLs until `equitrack.io` DNS is corrected.

## Point equitrack.io to GitHub Pages

In your domain registrar (where you bought `equitrack.io`), **remove** parking / forwarding / “lander” rules, then set:

### Apex (`equitrack.io`) — A records

| Type | Name | Value |
|------|------|--------|
| A | `@` | `185.199.108.153` |
| A | `@` | `185.199.109.153` |
| A | `@` | `185.199.110.153` |
| A | `@` | `185.199.111.153` |

### Apex — AAAA records (optional, IPv6)

| Type | Name | Value |
|------|------|--------|
| AAAA | `@` | `2606:50c0:8000::153` |
| AAAA | `@` | `2606:50c0:8001::153` |
| AAAA | `@` | `2606:50c0:8002::153` |
| AAAA | `@` | `2606:50c0:8003::153` |

### www (optional)

| Type | Name | Value |
|------|------|--------|
| CNAME | `www` | `bernardopmtld.github.io` |

**Delete** any A records pointing to `3.33.x.x` or `15.197.x.x` (current parking IPs).

DNS can take up to 24–48 hours. Check: https://www.whatsmydns.net/#A/equitrack.io

## Re-enable custom domain on GitHub

After DNS shows GitHub’s IPs:

1. Restore `CNAME` in the repo root with content: `equitrack.io`
2. Push to `main`
3. GitHub → **Settings → Pages** → confirm custom domain `equitrack.io` and **Enforce HTTPS**

## Supabase auth URLs

Until the custom domain works, use:

- Site URL: `https://bernardopmtld.github.io/equitracker/`
- Redirect URLs: `https://bernardopmtld.github.io/equitracker/**`

After DNS works, add `https://equitrack.io/**` as well.
