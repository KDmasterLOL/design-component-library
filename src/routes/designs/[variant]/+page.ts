import { error } from '@sveltejs/kit';
import { designVariantDocs, getDesignVariantDoc } from '../../_atlas/design-variant-docs.js';
import type { PageLoad } from './$types';

export const load: PageLoad = ({ params }) => {
  const doc = getDesignVariantDoc(params.variant);
  if (!doc) throw error(404, `Unknown design variant: ${params.variant}`);

  const index = designVariantDocs.findIndex((candidate) => candidate.id === doc.id);
  const previous = index > 0 ? designVariantDocs[index - 1] : null;
  const next = index < designVariantDocs.length - 1 ? designVariantDocs[index + 1] : null;

  return { doc, previous, next };
};

export const entries = () => designVariantDocs.map((doc) => ({ variant: doc.id }));
