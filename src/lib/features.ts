import { siteConfig, type SiteConfig } from '../../site.config';

export function isEnabled(feature: keyof SiteConfig['features']): boolean {
  return siteConfig.features[feature] === true;
}
