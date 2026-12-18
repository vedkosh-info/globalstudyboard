/**
 * Sign-in and account wording for the shared identity flow (design §5.1, §7).
 * The first two match @sites/auth copy.ts word for word (ADULTS_ONLY_MESSAGE, FULL_DATE_PROMPT).
 * TODO(sites-identity): import them from the package once it is released.
 */
export const UNDER_18_MESSAGE = 'Accounts are for adults (18+). All guides and tools stay free without an account.';
export const FULL_DATE_PROMPT = 'Please enter your full date of birth.';
export const LEAVE_SITE_SUMMARY =
  'Leaving GlobalStudyBoard deletes your GlobalStudyBoard membership and everything GlobalStudyBoard stored for you: saved pages, planner, budgets, comparisons, test scores and scholarship records. Your sign-in account stays for any other site you joined.';
export const DELETE_ALL_SUMMARY =
  'Deleting your whole account removes your sign-in account and your data on every site run by the same operator. This cannot be undone.';
