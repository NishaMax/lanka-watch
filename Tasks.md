# 🗺️ Lanka-Watch: Feature Implementation Checklist

A community-driven geospatial crisis reporting platform for Sri Lanka.

## ✅ Phase 1: Core Engine (COMPLETED)

- [x] **Geospatial Map Integration:** MapLibre GL + OpenFreeMap.
- [x] **Click-to-Report:** Latitude/Longitude capture on map click.
- [x] **CRUD Operations:** Backend (FastAPI) and Database (Supabase) integration.
- [x] **Geocoding Search:** Nominatim API integration for city search.
- [x] **Category Filtering:** Sidebar to filter reports (Flood, Fuel, etc.).
- [x] **User Authentication:** Login/Register via Supabase Auth.
- [x] **Voters Logic:** One-vote-per-user system using a `votes` table.
- [x] **Auto-Verification:** Reports turn Green after 3 unique confirmations.
- [x] **Cloud Hosting:** Frontend on Vercel, Backend on Render.

---

## 🛠️ Phase 2: User Experience & Reliability (CURRENT)

- [ ] **Language Localization (Sinhala/Tamil):**
  - [ ] Create a translation JSON file.
  - [ ] Add a language toggle in the sidebar.
  - [ ] Update UI text to support Unicode characters.
- [ ] **Data Decay (Auto-Cleanup):**
  - [ ] Logic to hide reports older than 48 hours.
  - [ ] Visual indicator for "New" vs "Old" reports.
- [ ] **User Profile & Impact Score:**
  - [ ] "My Reports" page to track personal contributions.
  - [ ] "Trust Score" based on how many reports were verified by others.
- [ ] **Logout & Session Management:**
  - [ ] Secure logout button and automatic redirect to Auth page.

---

## 📸 Phase 3: Visual Verification & Media

- [ ] **Supabase Storage Integration:**
  - [ ] Create a storage bucket for images.
  - [ ] Add an "Upload Image" field to the reporting form.
- [ ] **Image Gallery in Popups:**
  - [ ] Display the uploaded photo inside the map marker popup.
- [ ] **Flagging System:**
  - [ ] "Flag as Inaccurate/Fake" button to help moderation.

---

## 🛡️ Phase 4: Administration & Moderation

- [ ] **Admin Dashboard:**
  - [ ] A table view of all reports at `/admin`.
  - [ ] "Delete All" or "Bulk Resolve" features for admins.
- [ ] **Moderator Role:**
  - [ ] Assign specific users as "Moderators" who can verify reports with one click.

---

## 📱 Phase 5: Mobile & Alerts

- [ ] **PWA (Progressive Web App):**
  - [ ] Make the site installable on mobile phones.
  - [ ] Add "Locate Me" button using Browser Geolocation API.
- [ ] **Push Notifications:**
  - [ ] Alert users if a "Flood" or "Danger" report is created within 5km of them.
