# Gradwear Closet — Vercel deployment package

A premium, responsive Next.js website starter for Gradwear Closet. It includes the core pages and enquiry flows and can be deployed to Vercel without a database or CMS.

## Included pages and features
- Home page with collection highlights and institutional call-to-action
- The Closet with product categories and filters
- Hire Gown enquiry page
- Institutions page for bulk/institutional enquiries
- About page
- Contact page with an enquiry form that opens WhatsApp with the details pre-filled
- Persistent navigation, footer, floating WhatsApp contact and responsive mobile layout
- Guide prices from KSh 2,500 to KSh 3,000

## Contact details in this build
- WhatsApp / phone: +254 740 376933
- Additional phone: +254 762 261958
- Email: gradwearcloset@gmail.com

Please verify that both phone numbers and the email are current before launch.

## Deploy to Vercel
1. Download and extract the ZIP on your computer.
2. Open the extracted `gradwear-closet-deployable` folder.
3. Create a new GitHub repository, for example `gradwear-closet`.
4. Upload the *contents* of this folder to the repository root. Do not upload only the ZIP or nest the project inside another folder.
5. In Vercel, choose **Add New → Project**, import the GitHub repository, and deploy.
6. Vercel should detect Next.js automatically. No environment variables are required for this version.

The sitemap and robots metadata are configured for `www.gradwearcloset.com`. If you choose a different public domain, update `app/sitemap.ts` and `app/robots.ts` before launch.

## Connect your domain
After the first successful deployment, add `www.gradwearcloset.com` in Vercel → Project Settings → Domains. Update the DNS records at Truehost to the exact records Vercel provides. DNS values can vary, so use the values shown in your Vercel account.

## Preview locally
Install Node.js 20 or later. In this folder run:
- `npm install`
- `npm run dev`

## Editing products and images
This starter version uses product content and image URLs written into the page files. To change them before a CMS is added, edit `app/page.tsx` and `app/closet/page.tsx`, then commit the changes to GitHub. Vercel will redeploy automatically.

A private content-management dashboard (for changing products, prices and photos without code) is a future enhancement and is not active in this version.

## Before public launch
- Check every image visually and replace any image that does not accurately represent your products or audience.
- Confirm you have permission to use each image commercially.
- Confirm product descriptions, prices, availability, hire terms, delivery arrangements and contact details.
- Test all WhatsApp links and forms on desktop and mobile.
