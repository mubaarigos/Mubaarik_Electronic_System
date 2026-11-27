# MUBAARIK ELECTRONIC SYSTEM

## Files
- `index.html` — Admin dashboard
- `login.html` — Admin login
- `shop.html` — Customer storefront and cart
- `admin.html` — Product management
- `orders.html` — Customer orders
- `reports.html` — Sales reports and CSV export
- `css/style.css` — Shared responsive design
- `js/storage.js` — LocalStorage database and currency formatting
- `js/auth.js` — Demo admin login
- `js/app.js` — Dashboard, products, shop, cart, orders and reports

## Run
1. Extract the ZIP file.
2. Open the folder in Visual Studio Code.
3. For best results, install the VS Code **Live Server** extension.
4. Right-click `login.html` and choose **Open with Live Server**.
5. Login with username `admin` and password `admin123`.
6. Customer storefront: open `shop.html`.

## Important
This version uses browser LocalStorage. Data is stored only in the browser profile/device that created it; it is not a shared online database and should not be treated as secure production authentication. For a true public online store with shared customer orders, add a backend, database, HTTPS, secure authentication and payment integration.

The starting exchange rate is a sample setting of 1 USD = 10,000 Somaliland Shillings. Change it from Dashboard > Store Settings to the rate you choose. Product images use external image URLs; replace them with your own image URLs as needed.

## Backup
In the browser console, run:
`copy(JSON.stringify(Object.fromEntries(Object.keys(localStorage).filter(k=>k.startsWith('mes_')).map(k=>[k,localStorage.getItem(k)])), null, 2))`
Save the copied JSON somewhere safe. This is a demo manual backup method.
