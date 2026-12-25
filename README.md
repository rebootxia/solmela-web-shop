# Solmela Web Shop

Static web storefront and operations console for the Solmela California physical-goods pilot.

- **Entry Portal**: `index.html` (opens Customer Site and Admin Console in separate tabs)
- **Customer Site & Shop**: `store.html` (Main site entry → `SHOP`, Waiting-to-Open / Live modes, guest checkout with configurable state/region whitelist validation, order tracking, and iOS App download page for Stardust & `$14.99/mo` Premium)
- **Operations Console**: `admin.html` (real-time cross-tab sync via `localStorage`: shop availability switch, bilingual product CRUD, order fulfillment state machine, 4×6 label preview, CA Reg. 1628 shipping taxability alerts, and 3 editable bilingual email templates)

## Local preview

```bash
python3 -m http.server 8765 --bind 127.0.0.1
```
