
# Flutter mobile starter

Create the Flutter platform folders in this directory:
```bash
flutter create .
flutter pub get
flutter run
```
The supplied `lib/main.dart` is a simple starter dashboard. Add packages as needed:
```bash
flutter pub add flutter_riverpod dio go_router
```
For Android emulator API calls to a backend running on the host computer, use `http://10.0.2.2:5000` during local development. Use HTTPS in deployed environments.
