# GlobalStudyBoard Google Analytics

The [GlobalStudyBoard GA4 property](https://analytics.google.com/analytics/web/#/a414701285p565130604/reports/intelligenthome) is in Bcode8 AI Labs under the Google account the owner selected. The web stream is `GlobalStudyBoard Web` for `https://www.globalstudyboard.com`, with stream ID `16374456460` and measurement ID `G-H5Q85XF812`.

Enhanced Measurement is off. Keep it off so Analytics does not collect form, search or URL history events automatically. User and event data retention are set to two months, with reset on activity off. The site disables ad personalisation and Google signals in the tag and does not send a user ID.

1. The approved policy in `next.config.js` allows GA4 collection in `connect-src` only when the build has a valid GA4 measurement ID. The existing policy permits the Google tag script and HTTPS images. [Google's CSP guidance for Analytics without Ads features](https://developers.google.com/tag-platform/security/guides/csp#google_analytics)
2. GlobalStudyBoard's Vercel Production environment has the public build variable `NEXT_PUBLIC_GA_MEASUREMENT_ID=G-H5Q85XF812`. This value is used when Vercel builds a fresh deployment. To activate collection, release a build that also includes the CSP change. Without a valid ID the integration stays dormant. It sends no GA data from localhost or preview hosts.
3. Before the release, confirm Enhanced Measurement is off in the web stream. After an authorised deploy, use a fresh browser on the canonical site. Verify that the tag does not load before consent or after decline. Allow analytics, view a public guide, and confirm page views in the property's Realtime report. Inspect the network payload for clean page URLs and no student input. Verify that private routes and withdrawal stop collection, and that the preference survives a reload.

The site uses basic consent mode with an adult opt-in. Reports describe visitors who allow measurement in a compatible browser. Keep the privacy and cookie disclosures in sync if the integration changes. [Google consent mode](https://support.google.com/analytics/answer/10000067)

In GA4's Pages and screens report, select **Page path and screen class** to see individual guides and pages. The integration sends public paths and simple section titles.
