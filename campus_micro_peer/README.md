
# Campus Micro-Peer Tutoring & Collaborative Study Group Matcher

Sprint 1 starter and documentation pack.

## Architecture
- Web: React + Vite
- Mobile: Flutter + Dart
- Backend: Node.js + Express
- Database: MongoDB + Mongoose
- File storage: Cloudinary or AWS S3 (configure later)
- API: REST/JSON under `/api/v1`

Both clients use the same backend and business rules.

## Folder guide
- `docs/`: Sprint 1 design deliverables
- `backend/`: Express starter and initial Mongoose models
- `web/`: React starter
- `mobile/`: Flutter starter instructions and starter `main.dart`

## Run locally
### Backend
```bash
cd backend
cp .env.example .env
npm install
npm run dev
```
Set `MONGODB_URI` and `JWT_SECRET` in `.env`. Check `http://localhost:5000/api/v1/health`.

### Web
```bash
cd web
npm install
npm run dev
```

### Flutter
Install Flutter SDK and Android Studio, then:
```bash
cd mobile
flutter create .
flutter pub get
flutter run
```
If `flutter create .` asks to overwrite files, preserve the supplied `lib/main.dart`.

## Important semester rule
The logged-in user's `currentSemester` is authoritative. The backend must ignore or reject a client-supplied semester that does not match it when creating a material. Students may browse all semesters, subject to any university policy, but may upload only to their own selected semester. Also verify that the selected module belongs to that semester.

## Security notes
- Never commit `.env`.
- Replace the example JWT secret with a long random secret.
- Do not store files directly in MongoDB; store file metadata and a storage key/URL.
- Add file type/size validation, rate limiting, HTTPS, and proper authorization before production.
- The included starter is for development and Sprint 1 demonstration, not production deployment.
