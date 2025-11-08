# Platform Chosen and Why 

* I chose React Native with Expo for this project. It was a new challenge for me, and Expo simplifies setup compared to vanilla React Native. Additional benefits include:

* Hot reloading for rapid development.

* Cross-platform support for Android and iOS out of the box.

* Built-in libraries that simplify tasks like camera access, push notifications, and asset management.

# Setup & Run Instructions

To run the app:

Install dependencies:

```npm install```


Start Expo:

```npx expo start```


or

```npm run start```


Open the app on an Android emulator or physical device using the Expo Go app.

# Design Decisions (State, Navigation, Validation)

## State Management:
* I used Redux Toolkit for predictable state management and to keep the app scalable and maintainable. UI and logic are separated for reusability.

## Navigation:

* I used React Navigation, which required extra setup with Expo but provides flexible and robust navigation patterns.

## Validation:
* I used Yup for form validation to ensure consistent and declarative validation rules.

# Improvements with More Time

* Add more unit and integration tests to ensure app stability.

* Enhance UX/UI with animations and smoother interactions.

* Optimize performance and handle edge cases for a production-ready app.
