kko
# Lauren Bays Beauty - Management Instructions

### Fixing CORS for Image Uploads
If you see a "Blocked by CORS policy" error, run this command in your terminal:
```bash
gsutil cors set docs/storage-cors.json gs://studio-5852694511-23224.firebasestorage.app
```

### Fixing Permission Errors (Unauthorized)
If you see a "storage/unauthorized" error:
1. **Apply Rules:** Ensure the `storage.rules` file has been saved. The system will automatically deploy them.
2. **Verify Session:** Make sure you are signed into the admin dashboard at `/admin`. If the error persists, try signing out and signing back in to refresh your authentication token.
3. **Bucket Creation:** Ensure the bucket `studio-5852694511-23224.firebasestorage.app` was created in the correct Firebase project.

### Admin Dashboard
Access the management suite at `/admin`. From here, you can:
- **Sync Database:** Populate clinical defaults (Services, Products, Providers).
- **Manage Branding:** Logo, Hero Image, Opacity, and Alignment.
- **Content Ordering:** Drag-and-drop to reorder items across the site.
- **Hero Image:** Set to "None" to show the background color instead.

### Branding Note
The Logo is configured to display your practice name (e.g., "Lauren Bays") on the second line and "Beauty" exclusively on the third line for a clean, luxury clinical aesthetic.
