# Harvest Treats CMS setup

The content editor is available at `https://harvesttreat.com/admin/` after deployment. It edits the GitHub repository directly, so every publish creates a version-controlled content update.

## One-time GitHub login setup

Decap CMS needs a secure OAuth service to let you sign in to GitHub. Use a free Netlify site only as that authentication service; the public website can continue using its existing hosting and domain.

1. Create or sign in to a free Netlify account using the same GitHub account that administers `Abhrajyoti/harvesttreat`.
2. Import this repository as a new Netlify site. Do not move the public domain or change its DNS.
3. In Netlify, enable the site's GitHub authentication provider and follow its OAuth setup. GitHub will ask you to create an OAuth App and provide the Client ID and Client Secret to Netlify.
4. Your Netlify site URL is `https://harvesttreat.netlify.app`.
5. In `admin/config.yml`, the following values are configured under `backend:`:

   ```yml
   base_url: https://api.netlify.com
   site_domain: harvesttreat.netlify.app
   ```

   `base_url` points to Netlify's authentication service. `site_domain` identifies the Netlify site where you installed the GitHub authentication provider; use only the hostname, without `https://` or a trailing slash.

6. Commit and publish that one configuration change. Then open `/admin/`, choose **Login with GitHub**, and authorize your own GitHub account.

Only GitHub users with write access to this repository can publish content.

## Editing safely

- **Products:** update each pack size, MRP and selling price together. To add a product, set its URL name once and save. The GitHub Action automatically creates its `/products/product-name/` page.
- **Festival creative:** upload an image and publish the new offer copy. Leave the creative blank to use the illustrated default.
- **Blog posts:** add a post, then visit `/blog/`.
- **Images:** uploads are stored in `Images/uploads/` in this repository.

GitHub Pages publishes changes after GitHub has processed the commit; allow a few minutes for the public site to update.
