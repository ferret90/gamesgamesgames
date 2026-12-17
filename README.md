# Chromatic

A dark, responsive browser-games portal starter.

## Current starter
- Responsive landing page and game library layout
- Search by title or category
- Category filters
- Account dialog placeholder (authentication is not connected yet)

## Files
- `index.html` — page structure
- `styles.css` — responsive visual design
- `app.js` — sample game cards and client-side interactions

## Next implementation steps
1. Connect Supabase Auth for real registration and login.
2. Add database tables for profiles, games, categories, and favorites.
3. Add an admin-only dashboard protected by server-verified roles.
4. Store uploaded game packages and thumbnails in object storage.
5. Serve each uploaded game from an isolated origin or sandboxed iframe. Never execute uploaded HTML in the main site's origin.
6. Connect the repository to Cloudflare Pages.

Do not put Supabase service-role keys or other private credentials in browser JavaScript or this public repository.
