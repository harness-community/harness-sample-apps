# version-label

A tiny, dependency-free Node.js module that turns a semantic version and an optional commit SHA into a short build label, for example `v1.4.2+3d3c42e`.

## Usage

```js
import { versionLabel } from './src/version-label.js';

versionLabel('1.4.2');                 // 'v1.4.2'
versionLabel('1.4.2', '3d3c42e5aac5'); // 'v1.4.2+3d3c42e'
```

The version must look like `MAJOR.MINOR.PATCH`, otherwise the function throws.

## Development

Requires Node.js 22 or later. There are no dependencies to install.

```bash
npm test
```

The workflow in `.github/workflows/ci.yml` runs the same tests on pull requests when this project is the root of its own repository. In this repository the project sits in a subfolder, and GitHub Actions only runs workflows from the repository root, so that workflow does not run automatically here. Run `npm test` locally instead.

## Licence

Apache-2.0
