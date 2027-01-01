# 36 Connection Integrated Services

Responsive multi-page business website for 36 Connection Integrated Services.

## Live website
https://36connection.blackorganizationctblack.workers.dev

This is the temporary free Cloudflare address. The customer's own domain can be connected later, after purchase.

## Website
- `index.html` – home page
- `real-estate.html`, `marketing.html`, `sand-dredging.html`, `agriculture.html`, `cleaning.html` – service pages
- `contact.html` – enquiry form
- `css/style.css` – responsive white and navy styling
- `js/main.js` – navigation and enquiry form client
- `worker.js` – Cloudflare Worker API and static asset entry point

## Cloudflare deployment
The production website is deployed on Cloudflare Workers with Workers Static Assets. It uses its own Worker named `36connection` and its own D1 database. It does not use the Black Organization or Strimmer databases.

The enquiry form submits to the same-origin `/api/enquiries` endpoint. The Worker validates submissions and stores them in the dedicated Cloudflare D1 database named `36connection-db`.

## Database
Cloudflare D1 database: `36connection-db`

Table: `enquiries`
- `id`
- `name`
- `phone`
- `email`
- `service`
- `message`
- `created_at`

Do not place database credentials or private API tokens in frontend JavaScript or commit them to this repository.

## Local preview
Serve the repository root with any static HTTP server to preview the pages. The enquiry API requires the deployed Cloudflare Worker.
