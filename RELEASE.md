# Release Process

## Overview

Releases are managed through GitHub Releases and automated CI.

1. **Push to `main`** → `build-and-release.yml` automatically builds and commits the `build/` directory to the `release` branch.
2. **Create a GitHub Release** (tag like `v1.0.0`) → `release.yml` replaces `__VERSION__`, force-updates the tag, and attaches a ZIP to the release.

## Steps

1. Ensure `main` is in a releasable state and CI is green.
2. Go to **GitHub → Releases → Draft a new release**.
3. Create a new tag, e.g. `v1.0.0` (targeting the `release` branch).
4. Write release notes and click **Publish release**.
5. Wait for `release.yml` to complete — it will:
   - Replace `__VERSION__` with `1.0.0` in `hm-block-gradient-border.php`
   - Force-push the tag to point at the versioned commit
   - Build and upload `hm-block-gradient-border.zip` as a release asset
6. Verify the ZIP asset appears on the release page.
7. Install the ZIP on a test site and confirm the feature works.

## Version format

Use [Semantic Versioning](https://semver.org/): `MAJOR.MINOR.PATCH`.

- MAJOR: breaking changes (attribute renames, removed blocks from default list)
- MINOR: new features (additional default blocks, new options)
- PATCH: bug fixes
