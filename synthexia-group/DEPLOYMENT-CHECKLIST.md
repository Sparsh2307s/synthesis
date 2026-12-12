# Production launch checklist

## Before launch
- [ ] Confirm legal company name and registration details for footer/legal pages.
- [ ] Confirm official contact email and business address.
- [ ] Supply approved logo artwork or approve the generated monogram direction.
- [ ] Replace placeholder portfolio, news and job content with verified material.
- [ ] Add privacy policy, terms, cookie notice and applicable India privacy compliance review.
- [ ] Create Supabase project and run schema.
- [ ] Configure founder account, MFA and admin role.
- [ ] Add rate limiting, bot protection and server-side validation to public submission endpoints.
- [ ] Build/test client registration, email verification, login, password reset and logout.
- [ ] Build/test full admin CRUD and role checks.
- [ ] Build/test careers application upload with private storage bucket and file validation.
- [ ] Build/test client document permissions and audit logging.
- [ ] Configure email notifications with a verified transactional email provider.
- [ ] Configure backups and perform a restore test.
- [ ] Run accessibility, responsive, performance and security testing.
- [ ] Configure analytics and Search Console.

## your domain registrar DNS connection
- [ ] Add the domain in Vercel first.
- [ ] Copy the exact DNS records shown by Vercel.
- [ ] In your domain registrar, open Domain Portfolio → synthexia-group.in → DNS → Add/Edit records.
- [ ] Add the requested A/AAAA/CNAME records exactly as Vercel specifies.
- [ ] Preserve MX and email-related TXT records unless intentionally migrating email.
- [ ] Wait for DNS propagation and verify HTTPS.
