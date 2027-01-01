# 36 Connection Integrated Services

Responsive multi-page business website for 36 Connection Integrated Services.

## Website
- `index.html` – home page
- `real-estate.html`, `marketing.html`, `sand-dredging.html`, `agriculture.html`, `cleaning.html` – service pages
- `contact.html` – enquiry form
- `css/style.css` – responsive white and navy styling
- `js/main.js` – navigation and enquiry form client
- `worker.js` – Cloudflare Worker API and static asset entry point

## Cloudflare deployment
The production website is deployed on Cloudflare Workers with Workers Static Assets. The free `workers.dev` hostname is used until the customer purchases a domain.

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
