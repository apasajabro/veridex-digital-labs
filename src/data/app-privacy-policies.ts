import type { MarkdownInstance } from 'astro';

interface PolicyMetadata {
  appName: string;
  description: string;
  effectiveDate: string;
}

const files = import.meta.glob<MarkdownInstance<PolicyMetadata>>('./app-privacy-policies/*.md', {
  eager: true,
});

export const appPrivacyPolicies = Object.entries(files)
  .map(([path, policy]) => {
    const slug = path.slice('./app-privacy-policies/'.length, -'.md'.length);
    const { appName, description, effectiveDate } = policy.frontmatter;
    const date = new Date(effectiveDate);

    if (!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(slug) || typeof appName !== 'string' || !appName.trim()
      || typeof description !== 'string' || !description.trim()
      || !/^\d{4}-\d{2}-\d{2}$/.test(effectiveDate) || Number.isNaN(date.getTime())
      || date.toISOString().slice(0, 10) !== effectiveDate) {
      throw new Error(`Invalid app privacy policy metadata in ${path}`);
    }

    return {
      slug,
      appName,
      description,
      effectiveDate,
      href: `/privacy-center/${slug}/`,
      Content: policy.Content,
    };
  })
  .sort((first, second) => first.appName.localeCompare(second.appName, 'en'));
