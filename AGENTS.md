# Architecture
- Chicago-specific code and styling live in src/components/chicago and src/lib/chicago so New York pages remain unchanged.
- The Chicago launch switch is defined once in src/lib/chicago/config.ts and controls route metadata plus shared discovery links.
- /chicago mirrors the New York homepage by copying its sections into src/pages/Chicago.tsx with the same classes, so New York components stay untouched; Chicago menus keep their own data in src/lib/chicago/menus.ts.
- Chicago inquiries adapt the existing Tripleseat embed only in their own container; newsletter location tagging uses the existing Email Collection Name field to avoid changing the schema.
