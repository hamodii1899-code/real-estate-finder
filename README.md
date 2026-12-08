# Finder: Real Estate App

Junior project, Arab International University (AIU), 2025.

A mobile app for finding, listing and evaluating properties, with AI price prediction and a property-search chatbot.

The AI part (price prediction model and chatbot API) is in a separate repository: [real-estate-ai-api](https://github.com/hamodii1899-code/real-estate-ai-api).

## Parts

| Folder | What it is |
|---|---|
| `mobile-app/` | Flutter app |
| `backend/` | Node.js + Express + MongoDB API |

## App features

- Sign up and log in
- Onboarding and language selection
- Browse properties, see them on a map and open property details
- Add a property listing
- AI price prediction for a property
- Property-search chatbot
- Mortgage and monthly payment calculator
- Rent vs buy comparison
- User profile

## Backend

Node.js, Express, MongoDB (Mongoose), JWT authentication, input validation (express-validator), Helmet and Morgan.

## Running locally

Backend:

```
cd backend
npm install
cp .env.example .env   # then fill in your own values
npm start
```

Mobile app:

```
cd mobile-app
flutter pub get
flutterfire configure   # creates lib/firebase_options.dart and the Firebase config files
flutter run
```

The Firebase config files are not in this repository. Create your own Firebase project and run `flutterfire configure`. Set the API addresses in `mobile-app/lib/core/constant/end_points/api_url.dart`.
