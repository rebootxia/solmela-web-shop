# Solmela Web Shop

Static web storefront and operations console for the Solmela California physical-goods pilot.

- **Entry Portal**: `index.html` (design-review portal opening Customer Shop and Admin Console in separate tabs)
- **Customer Site & Shop**: `store.html` (direct `#shop` consuming semantic `home_hero` / `home_bestsellers` collections into the 2×2 hero showcase and 8-slot 3D orbit carousel, `#catalog` full paginated/searchable catalog, guest checkout with configurable state/region whitelist validation, order tracking & self-serve returns/cancellation, and iOS App download page for Stardust & `$14.99/mo` Premium)
- **Operations Console**: `admin.html` (real-time cross-tab sync via `localStorage`: layout-agnostic `collections[]` placement queues with backup promotion & auto-fill toggles, bilingual product CRUD with validation, order search & 10-status fulfillment/after-sales state machine with 4×6 label preview, shipping & taxability settings, and 3 editable bilingual email templates)

## Local preview

```bash
python3 -m http.server 8765 --bind 127.0.0.1
```
