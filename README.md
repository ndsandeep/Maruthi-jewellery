# Maruti Jewellers Website

The customer website and admin portal use Firebase Authentication and Cloud Firestore.
Admin-managed products, categories, offers, reviews, showroom details, legal copy, and
storefront settings are stored in Firestore and streamed to customer pages. Uploaded images
are hosted on Cloudinary; their HTTPS public URLs are stored with the corresponding Firestore
content.

## Firebase setup

The app is configured for the Firebase project in `firebase.js`.

1. In Firebase Console, confirm Cloud Firestore and Email/Password Authentication are enabled.
2. Create a temporary admin email/password account under **Authentication → Users**. These
   temporary credentials are created by you in Firebase Console; they are not hardcoded in
   the app.
3. Copy that account's UID and create a Firestore document at `admins/{UID}` with:

   ```json
   {
     "enabled": true,
     "mustChangeCredentials": true
   }
   ```

   Only UIDs with this document can write site content. Do not grant admin access by adding
   a record in the portal's staff directory; that directory is descriptive, not an
   Authentication user manager. If `mustChangeCredentials` is missing, the first sign-in
   also requires the credential update.
4. In Cloudinary, create an unsigned image upload preset. Restrict its allowed formats and
   maximum file size, then set `VITE_CLOUDINARY_CLOUD_NAME` and
   `VITE_CLOUDINARY_UPLOAD_PRESET` in your local `.env` using `.env.example` as a template.
   Set the same variables in your hosting provider's build environment and redeploy.
5. Deploy the Firestore rules from this repository:

   ```powershell
   firebase deploy --only firestore:rules --project maruti-jewellers-89655
   ```

6. Sign in to `/admin` with the temporary credentials. The first sign-in requires a new
   login email and password. Firebase Authentication updates the email and securely manages
   the password; Firestore stores the new email in the private admin profile, never the
   password. Verify the new email using the link Firebase sends.

On the first authorized admin sign-in, missing Firestore content documents are initialized
from the existing browser-local data. Existing embedded image data is uploaded to Cloudinary
and replaced with public HTTPS URLs before being saved. Existing Firestore documents are
preserved. Other browsers then receive the same published content through live Firestore
listeners. Customer-submitted reviews are stored separately until an admin approves them in
the Reviews tab.

## Local development

```powershell
npm install
npm run dev
```

Set the `VITE_EMAILJS_*` values in a local `.env` file to enable email delivery from the
contact form. The Firebase web configuration in `firebase.js` is the public client config;
authorization is enforced by Firebase rules, not by hiding the config.
