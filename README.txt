Safe Walls Qatar website, ready to upload (saved 14 Dec 2026, language switch entry page)

Upload everything in this folder to the root of your web hosting (public_html or the site root).
- Netlify / Cloudflare Pages: drag this folder in; the _headers file applies the security headers.
- cPanel / Apache hosting: upload as is; the .htaccess file forces HTTPS and applies the same headers.
After going live: turn on the free SSL certificate (HTTPS) in your hosting panel, then test at https://securityheaders.com
Note: the robot's AI answers only work inside Claude; on your own domain it answers from the site's own information and offers Google search instead.

- Vercel: put these files in a GitHub repository (keep it Private) and import it in Vercel with Framework Preset "Other". vercel.json applies the security headers.

VISITOR COUNTER (owner only)
Every visit is counted (once per visit, bots skipped), but the public sees nothing.
To see it: open yoursite.com/owner.html and enter your owner password. That device is then unlocked: the owner page shows the total and when the site was last opened, and the website footer shows the counter too. Visits from unlocked devices are not counted. "Lock this device" hides it again.
There is no password in these files: you set your own, as below. Until you do, nobody can open the numbers.

VERCEL (one-time setup)
1. Vercel project > Storage > Create Database > Upstash for Redis (free plan) > connect it to this project.
2. Vercel project > Settings > Environment Variables > add OWNER_KEY = your password (all environments) > Save.
3. Deployments > latest > Redeploy. The counter runs from api/visits.js.

BLUEHOST / cPANEL
In File Manager open public_html/api/visits.php, put your password between the quotes on the line  $OWNER_KEY = '';  and save. The count is saved in api/data/visits.json.

CLOUDFLARE PAGES
Workers & Pages > KV > create a namespace. Pages project > Settings > Bindings > add KV namespace, variable name VISITS. Settings > Variables and Secrets > add Secret OWNER_KEY = your password. Upload the site again.
