# VHAT Firestore Security Specification

## 1. Data Invariants
1. Public website content (`/content/main`) is readable by anyone (`get`), but can only be created or updated by a verified VHAT administrator (`isAdmin()`). Listing all `/content` docs is disabled.
2. Media assets (`/media/{mediaId}`) are readable when `isPublished == true` or by an admin, and writable/deletable only by a verified admin (`isAdmin()`). `uploadedByUid` and `createdAt` are immutable after creation.
3. Enquiries (`/enquiries/{enquiryId}`) can be created by any visitor with valid field sizes and `status == 'new'` + `request.time` timestamps, while `get`, `list`, `update`, and `delete` are strictly restricted to verified admins (`isAdmin()`) to protect submitter PII.
4. Admin records (`/admins/{adminUid}`) cannot be self-assigned by regular users; only existing verified admins can manage `/admins`.
5. Test connection document (`/test/connection`) allows `get` only for connection verification and denies `list` and `write`.

## 2. Adversarial Payloads ("Dirty Dozen")
1. Unauthenticated write to `/content/main` -> PERMISSION_DENIED.
2. Authenticated non-admin write to `/content/main` -> PERMISSION_DENIED.
3. Admin email with `email_verified: false` attempting write -> PERMISSION_DENIED.
4. Oversized document ID (>128 chars) or invalid characters in ID -> PERMISSION_DENIED.
5. Shadow field injection (`isAdmin: true`) in `/enquiries/{id}` creation -> PERMISSION_DENIED.
6. Public visitor attempting `get` or `list` on `/enquiries` (PII leak) -> PERMISSION_DENIED.
7. Public visitor attempting to create `/enquiries/{id}` with `status: 'reviewed'` -> PERMISSION_DENIED.
8. Client spoofing `createdAt` in `/enquiries/{id}` instead of server timestamp -> PERMISSION_DENIED.
9. Non-admin attempting to add themselves to `/admins/{uid}` (privilege escalation) -> PERMISSION_DENIED.
10. Admin attempting to mutate `createdAt` or `uploadedByUid` on `/media/{id}` update -> PERMISSION_DENIED.
11. Unbounded array (>50 items) in `/content/main` -> PERMISSION_DENIED.
12. Unauthenticated write to `/media/{id}` -> PERMISSION_DENIED.
