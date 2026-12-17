import { useSeoHead, type SeoConfig } from '@/utils/seo';

export function SeoHead(props: SeoConfig) {
  useSeoHead(props);
  return null;
}
