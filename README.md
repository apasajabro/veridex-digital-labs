# Veridex Digital Labs

Company website for PT Veridex Inovasi Digital, built with Astro.

```sh
npm ci
npm run dev
npm run build
npm run preview
```

A production build writes the static site to `dist/`. Set `VERIDEX_SITE_URL` to the production HTTPS origin to enable canonical URLs, social metadata, the sitemap, and indexing. Builds without this variable are previews.

GitHub Actions checks pull requests and publishes pushes to `main` through GitHub Pages at [veridexdigital.my.id](https://veridexdigital.my.id/). The [homepage and mobile navigation wireframe](docs/wireframe.md) describes the original site structure.

## App privacy policies

1. For each released app or game, add `src/data/app-privacy-policies/<app-slug>.md`. Use a stable lowercase, hyphen-separated slug.
2. Set `appName`, `description`, and a quoted `effectiveDate` in the Markdown front matter. Write the full privacy policy below the front matter, using second-level Markdown headings. The page already supplies the title and effective date.

   ```yaml
   ---
   appName: "App name as listed in the store"
   description: "How this app handles personal information."
   effectiveDate: "2026-12-25"
   ---
   ```

3. Describe the app’s actual practices, including information accessed, collected, used, or shared by the app and its SDKs, retention and deletion, and the developer’s privacy contact. Include the developer name shown in the store and any applicable data or account deletion instructions.
4. After deployment, use `https://veridexdigital.my.id/privacy-center/<app-slug>/` as the privacy-policy link inside the app and in its store listing. Keep the same URL when updating the policy. The Privacy Policy Center index lists the published policies automatically.

See the [Google Play User Data policy](https://support.google.com/googleplay/android-developer/answer/10144311) for Play Store requirements.
