# AZ Schools For Sale website (azschoolsforsale.com)

One static page. No framework, no build step, no environment variables.

## What's inside
- `index.html`: the whole site (styles, motion and form code are inside it)
- `img/`: the photos (the walkthrough video plays from Alex's Vimeo, so no video file is included)
- `AZSchoolsForSale-Brochure.pdf`: the brochure download
- `vercel.json`: keeps search engines out until launch
- `robots.txt`, `sitemap.xml`: for Google
- `forms/apps-script.gs`: the Google Sheet script for the inquiry log (it runs in Google, not on Vercel)

## Deploy on Alex's Vercel
1. Put this folder in a GitHub repo, or run `vercel` inside it (Vercel CLI).
2. In Vercel: Add New > Project > import the repo.
   - Framework Preset: **Other**
   - Build Command: leave empty. Output Directory: leave empty (the root). Install Command: leave empty.
   - Environment variables: none.
3. Deploy, then Settings > Domains > add `azschoolsforsale.com` (and `www`, redirecting to the main one).
4. **Launch day only, once Alex says go.** Open the site to Google:
   - `index.html`: delete the line `<meta name="robots" content="noindex, nofollow, noarchive">` (marked with a comment)
   - `vercel.json`: replace everything with `{}`
   - `robots.txt`: replace with these 3 lines:
     ```
     User-agent: *
     Allow: /
     Sitemap: https://azschoolsforsale.com/sitemap.xml
     ```
   Then redeploy, and submit the sitemap in Google Search Console.

## Forms (brochure request + contact)
Both forms live in `index.html`. Near the bottom of the script are two settings:
- `W3F_KEY`: the Web3Forms access key. **Right now it is Ascend's key**, so inquiries email Ascend (support@ascendcrm.io). After launch Ascend links Alex's email to it, or Alex makes his own free key at web3forms.com and it goes here.
- `SHEET_URL`: where each inquiry is also logged as a sheet row. **Right now it is Ascend's test sheet.** To give Alex his own: follow the steps at the top of `forms/apps-script.gs` in Alex's Google account, paste his new `/exec` URL here, redeploy.

Leave a setting empty and that part just switches off (an empty `W3F_KEY` means the forms send nothing).

## Check after deploy
- Open the site on a phone and on desktop, in Chrome and Safari.
- Send one test from each form and check the email arrives.
