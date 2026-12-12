# Product images

`public/uploads` is the primary source for product photography. Keep uploaded filenames stable: product records, saved carts, and galleries use these URLs.

`lib/product-images.json` groups the selected cover and gallery images by product. The first gallery image is the cover, followed by alternate views and styled photos. Static product data reads this file; live product records remain editable through the admin.

| Product | Cover | Gallery images |
| --- | --- | --- |
| mdf-gift-box | `/uploads/product-1796626526892-93fe7oc.jpg` | 6 |
| marble-gift-box | `/uploads/product-1796625730918-ex50rwp.png` | 5 |
| 5-elements-suite | `/uploads/product-1796625801794-x573mb8.png` | 3 |
| fragrance-earth | `/uploads/product-1796625590279-lxg18z0.jpg` | 4 |
| fragrance-water | `/uploads/product-1796624894941-ekaafdi.jpg` | 5 |
| fragrance-fire | `/uploads/product-1796624817091-hufpa6m.jpg` | 5 |
| fragrance-air | `/uploads/product-1796625241333-ty6qxfv.jpg` | 6 |
| fragrance-space | `/uploads/product-1796625694607-wdq11t0.jpg` | 5 |
| square-brass-incense-holder | `/uploads/product-1796632741148-6gcvr4p.jpg` | 5 |
| turtle-incense-holder | `/uploads/product-1796633164057-xr9qpp4.jpg` | 6 |
| empty-marble-box | `/uploads/product-1796625774305-ks7oriq.png` | 3 |

Database IDs `kurma-mdf-box` and `kurma-brass-turtle` use the same photography as `mdf-gift-box` and `turtle-incense-holder` respectively.

## Cleanup

- Removed 251 unreferenced images (485.7 MiB).
- Preserved all 66 original uploads, the original logos, approved hero, active backgrounds, animation assets, and photos referenced by stored orders/categories.
- Retained original accessory photos where uploads do not contain the corresponding product.
- See `image-cleanup-manifest.json` for removed paths and before/after product image records.
- Gift-trunk cards now respect the live product cover; older page-specific overrides were removed.

## Validation

- TypeScript: `npx tsc --noEmit` passed.
- All current source, product catalog, and database image references resolve to files.
- The products API returns live database data, and the home/shop/gift-trunk and checked product routes return HTTP 200.

## Product card cutouts

The homepage product cards use 11 transparent WebP derivatives in public/images/product-cutouts. The source-to-cutout mapping is in lib/product-cutouts.json. These were created with AI-assisted background extraction; original uploads and full product galleries remain unchanged. A new or changed cover photo falls back to its original until a matching cutout is supplied. All 11 current catalog cutouts were checked for transparency and successful loading.

