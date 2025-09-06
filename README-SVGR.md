# SVGR Configuration

This project is configured with SVGR to automatically convert SVG files into React components. The configuration supports both **Webpack** (traditional) and **Turbopack** (experimental) bundlers.

## Usage

### Import SVG as React Component (Default)

```tsx
import MyIcon from "./path/to/icon.svg";

function MyComponent() {
  return <MyIcon className="w-6 h-6 text-blue-500" />;
}
```

### Import SVG as URL

```tsx
import iconUrl from "./path/to/icon.svg?url";
import Image from "next/image";

function MyComponent() {
  return <Image src={iconUrl} alt="Icon" width={24} height={24} />;
}
```

## Benefits of SVGR

1. **Better Performance**: SVGs are inlined as React components, reducing HTTP requests
2. **Styling Control**: Apply CSS classes, inline styles, and props directly to SVG elements
3. **Tree Shaking**: Unused SVGs are automatically removed from the bundle
4. **TypeScript Support**: Full type safety for SVG props
5. **Accessibility**: Easy to add ARIA attributes and semantic HTML

## Configuration

This project includes configurations for both bundlers:

### Webpack Configuration

- Handles SVG imports as React components by default
- Supports `?url` suffix for importing as URLs
- Maintains compatibility with existing file loader rules

### Turbopack Configuration

- Uses the `turbopack.rules` configuration in `next.config.ts`
- Handles `*.svg` files with `@svgr/webpack` loader
- Handles `*.svg?url` files with `file-loader` for URL imports

## Configuration Files

- `next.config.ts`: Contains both Webpack and Turbopack configurations for SVGR
- `types/svg.d.ts`: TypeScript declarations for SVG imports
- `tsconfig.json`: Updated to include the types directory

## Development Commands

- `pnpm dev`: Uses Turbopack by default (with `--turbopack` flag in package.json)
- `pnpm build`: Uses Turbopack for production builds (with `--turbopack` flag)

## Example

The main page (`app/page.tsx`) demonstrates both import methods using the logo SVG.

## Notes

- Turbopack is still experimental, so some features might behave differently than Webpack
- The configuration is designed to work seamlessly with both bundlers
- If you encounter issues with Turbopack, you can remove the `--turbopack` flags from package.json scripts to use Webpack
