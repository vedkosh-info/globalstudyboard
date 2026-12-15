import { COLLEGE_CATEGORIES, SPECIALIZATIONS, type CollegeCategory, type Specialization } from '@/lib/college-taxonomy';

export interface CollegeFilters {
  category: CollegeCategory | 'all';
  field: Specialization | 'all';
  /** A place group key (state, province or country) or 'all'. */
  place: string;
}

const categories = new Set<string>(COLLEGE_CATEGORIES);
const fields = new Set<string>(SPECIALIZATIONS);

export function parseCollegeFilters(hash: string): CollegeFilters {
  const params = new URLSearchParams(hash.replace(/^#/, ''));
  const category = params.get('cat');
  const field = params.get('field');
  const place = params.get('place');
  return {
    place: place && /^[a-z0-9-]+$/.test(place) ? place : 'all',
    category: category && categories.has(category) ? (category as CollegeCategory) : 'all',
    field: field && fields.has(field) ? (field as Specialization) : 'all',
  };
}

export function collegeFiltersHash({ category, field, place }: CollegeFilters): string {
  const params = new URLSearchParams();
  if (place !== 'all') params.set('place', place);
  if (category !== 'all') params.set('cat', category);
  if (field !== 'all') params.set('field', field);
  const value = params.toString();
  return value ? `#${value}` : '';
}
