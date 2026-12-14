# Paros Airbnb Guest Guides (GitHub Pages)

- **PWA / Offline υποστήριξη:** Με το `sw.js` και το `manifest.webmanifest`, μόλις ο επισκέπτης ανοίξει το link μία φορά, η σελίδα και οι φωτογραφίες της αποθηκεύονται τοπικά ώστε να λειτουργούν και χωρίς internet (καθώς και μέσω *Add to Home Screen*).

## Δομή φακέλων

```
airbnb-checkin/
├── index.html                 # Ουδέτερη σελίδα (δεν αποκαλύπτει τα καταλύματα)
├── shared/
│   ├── style.css              # Κοινό mobile-first design
│   └── app.js                 # Κοινή λογική (tabs, lightbox, copy, EN/ΕΛ, ?code=)
├── sunset-view-paros/
│   ├── index.html
│   ├── data.js
│   └── images/
└── cycladic-studio/
    ├── index.html
    ├── data.js
    └── images/
```

## Πώς να το ανεβάσετε στο GitHub Pages

1. Φτιάξτε ένα repository στο GitHub (π.χ. `paros-guide` ή `checkin`).
2. Ανεβάστε όλα τα αρχεία αυτού του φακέλου στο branch `main`.
3. Στο GitHub repository πηγαίνετε **Settings → Pages → Build and deployment**:
   - **Source:** `Deploy from a branch`
   - **Branch:** `main` / `(root)` → **Save**
4. Σε 1-2 λεπτά τα links σας θα είναι live:
   - `https://<username>.github.io/<repo>/sunset-view-paros/?code=7260`
   - `https://<username>.github.io/<repo>/cycladic-studio/?code=7260`

### Προαιρετικές παράμετροι URL
- `?code=7260` — Εμφανίζει τον κωδικό της κλειδοθήκης (χωρίς να αποθηκεύεται στο public GitHub repo).
- `?guest=Maria` — Εξατομικεύει τον τίτλο καλωσορίσματος (*«Welcome, Maria — Sunset View Paros»*).
- `?lang=el` ή `?lang=en` — Προεπιλογή γλώσσας.
- `?show-hotwater=true` *(για Sunset View Paros)* — Εμφανίζει επιλεκτικά τις οδηγίες & τη φωτογραφία του διακόπτη θερμοσίφωνα (π.χ. μέρες με συννεφιά). Χωρίς αυτό (ή με `=false`), αναφέρει μόνο ότι το ζεστό νερό είναι ηλιακό.

## Προσθήκη 3ου σπιτιού αργότερα

Αντιγράψτε έναν υπάρχοντα φάκελο (π.χ. `sunset-view-paros/` → `new-house/`), αντικαταστήστε τις φωτογραφίες στον φάκελο `images/` και προσαρμόστε το `data.js`.
