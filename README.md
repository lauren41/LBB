
# Lauren Bays Beauty - Management Instructions

### Fixing CORS for Image Uploads
If you encounter a CORS error when uploading images, you must set the CORS policy on your Firebase Storage bucket. 

**1. Find your bucket name:**
Run this command in your terminal to see your actual bucket name:
```bash
gsutil ls
```
*If this returns nothing, please go to the [Firebase Console](https://console.firebase.google.com/), select your project, go to **Storage**, and click **Get Started** to initialize your bucket.*

**2. Apply the CORS policy:**
Use the bucket name from the list above (it usually starts with `gs://`):
```bash
gsutil cors set docs/storage-cors.json gs://lauren-bays-beauty.firebasestorage.app
```
*(Example: gsutil cors set docs/storage-cors.json gs://studio-5852694511-23224.firebasestorage.app)*

### Admin Dashboard
Access the management suite at `/admin`. From here, you can:
- Sync the database with clinical default data.
- Manage branding (Logo, Hero Image, Opacity, Alignment).
- Reorder services, providers, products, and gallery items using drag-and-drop.
