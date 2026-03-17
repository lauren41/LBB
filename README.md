
# Lauren Bays Beauty - Management Instructions

### Fixing CORS for Image Uploads
To fix the "Blocked by CORS policy" error when uploading images, you must apply the CORS policy to your bucket using the terminal.

**Apply the CORS policy:**
Run this specific command in your terminal:
```bash
gsutil cors set docs/storage-cors.json gs://studio-5852694511-23224.firebasestorage.app
```

### Fixing Permission Errors (Unauthorized)
The `storage.rules` file is now included in your project. These rules ensure that only authorized administrators (users listed in the `roles_admin` Firestore collection) can upload clinical images. Ensure you are signed into the admin dashboard at `/admin` before attempting to upload.

### Admin Dashboard
Access the management suite at `/admin`. From here, you can:
- **Sync Database:** Populate clinical defaults (Services, Products, Providers).
- **Manage Branding:** Logo, Hero Image, Opacity, and Alignment.
- **Content Ordering:** Drag-and-drop to reorder items across the site.
- **Hero Image:** Set to "None" to show the background color instead.

### Branding Note
The Logo is configured to display your practice name (e.g., "Lauren Bays") on the second line and "Beauty" exclusively on the third line for a clean, luxury clinical aesthetic.
