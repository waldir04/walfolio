# Contract: Product Availability Status

**Feature**: `022-live-demo-links`

This contract defines the single-source availability status and every production surface that
presents it.

## 1. Source of truth

`src/entities/product/model/catalog.ts` is the only source of product availability status.

```ts
type ProductIdentity = {
  readonly id: 'walday' | 'walplay';
  readonly path: '/products/walday' | '/products/walplay';
  readonly statusKey: 'ecosystem.availability.available' | null;
  readonly publication: 'unpublished' | 'published';
  readonly approval: {
    readonly status: 'pending' | 'approved';
    readonly approvalReference: string | null;
    readonly notes: string | null;
  };
  // other fields unchanged
};
```

Rules:

- Both product records have `statusKey: 'ecosystem.availability.available'`.
- Both product records have `publication: 'published'`.
- Both product records have an approved `approval` with `approvalReference: 'D-025'`.
- The catalog contains exactly two products in order `walplay`, `walday`.

## 2. Locale resolution

| Locale | Resolved status | Source key |
| --- | --- | --- |
| `en` | `Available` | `ecosystem.availability.available` |
| `es` | `Disponible` | `ecosystem.availability.available` |

- No new availability state or status key is introduced.
- No surface may render `Functional prototype` or `Prototipo funcional` for either product.

## 3. Required surfaces (both locales, both products)

1. Home ecosystem section cards (`#ecosystem`).
2. Product detail page status presentation (header/introduction).
3. Product sibling navigation.
4. Any other production surface reading the catalog status key.

Expected contract:

- All surfaces for the same product and locale render the identical status string.
- Home renders status `Available` in English and `Disponible` in Spanish for both cards.
- Product detail pages render the same status as the Home card for the same product and locale.
- Sibling navigation renders the same status wording for its target product.
- Visible product narrative copy is unchanged apart from the status label.

## 4. Verification

- Render `App` (Home) in `en` and `es`; assert both ecosystem cards show the expected status and
  the section contains neither `Functional prototype` nor `Prototipo funcional`.
- Render `ProductPage` for each product in both locales; assert the status equals the catalog
  resolution and the sibling section uses matching wording.
- Assert `getProduct(id).statusKey === 'ecosystem.availability.available'` and approval reference
  `'D-025'`.
- Assert the old status key is not rendered anywhere in production surfaces.
