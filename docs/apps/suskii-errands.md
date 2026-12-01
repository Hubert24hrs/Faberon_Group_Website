# Suskii Errands: moving to Faberon Group and store listings

Suskii Errands (`com.suskiierrands.app`) is in production on Google Play under the personal developer account **Hubert.dev**. This document covers moving it to the company account **Faberon Group Technologies Limited** and the listing text for Google Play and the App Store.

The app's source code is in `Suskii_Errands_Mobile` (store copy in `apps/mobile/fastlane/metadata`, privacy answers in `docs/store/app-privacy.md`). Keep this document and that metadata in step.

## 1. Move the app on Google Play

Do this only after the company account (ID 4666222165226650947) has finished verification. Google's identity and organisation review is in progress.

1. Sign in to Play Console with the account that owns **Hubert.dev** (your Gmail).
2. Open **Settings → Developer account → App transfers** (or Google's "Transfer apps" form) and request a transfer of `com.suskiierrands.app` to account **4666222165226650947**.
3. Google asks for the target account's registration transaction ID. It is in the 25 USD receipt email sent to info@faberongroups.com (Google Payments).
4. Accept the transfer in the **Faberon Group** Play Console when it arrives.
5. After the transfer:
   - The package name, installs, ratings and reviews move with the app. The listing then shows **Faberon Group Technologies Limited** as the developer.
   - Re-check **App content**: privacy policy URL, data safety, account deletion URL and **trader status** (declare it as a trader app).
   - Re-link any Google Cloud, Firebase or merchant settings the app uses, if any.

## 2. Payments (why the company account matters)

Errands are real-world services. Under both stores' rules, payments for physical goods and services delivered outside the app must **not** use Google Play Billing or Apple in-app purchase. They use a normal payment provider instead, such as **Paystack** (or Flutterwave) once the company's Paystack account is activated with the corporate bank account. The company account also lets the app carry financial features that Google reserves for organisation accounts.

Before adding payments:

- Finish Paystack activation (corporate bank account, service agreement).
- Update the app's Data safety form and App Store privacy answers for the payment data handled.
- Update this document and `config/apps.ts` (`dataNotes`) to describe it.

## 3. Google Play listing

| Field                      | Text                                                             |
| -------------------------- | ---------------------------------------------------------------- |
| App name (30)              | Suskii Errands                                                   |
| Short description (80)     | Errands, shopping and deliveries by verified providers near you. |
| Category                   | Lifestyle                                                        |
| Developer name             | Faberon Group Technologies Limited (comes from the account)      |
| Email                      | info@faberongroups.com                                           |
| Website                    | https://faberongroups.com/apps#suskii-errands                    |
| Privacy policy             | https://faberongroups.com/privacy#suskii-errands                 |
| Account deletion URL       | https://faberongroups.com/delete-account                         |
| Terms (trader declaration) | https://faberongroups.com/terms                                  |

**Full description** (unchanged from the live listing):

```
Suskii Errands gets things done for you across your city — shopping, pickups, deliveries, queues and any custom errand you can describe.

POST AN ERRAND IN SECONDS
Say what you need, where to pick it up and where it goes. Add a photo or a landmark so your provider finds it first time.

COMPARE OFFERS, NOT GUESSES
Verified providers nearby send you offers. See each provider's rating, completed jobs and price side by side, counter if you want to, and accept the one that suits you.

TRACK AND TALK
Follow your provider on the map, chat in the app, and share your trip with someone you trust.

SAFETY BUILT IN
Providers pass ID checks before their first job. A handover PIN confirms the right person collected and delivered. SOS is one tap away on every active job, and your trusted contacts can be told where you are.

EARN AS A PROVIDER
Switch to provider mode to see requests near you, send offers and run errands. Your jobs and ratings are in one place.

Your account, your data: you can export your data or delete your account at any time from Settings.
```

## 4. App Store listing (new submission under the company)

| Field                        | Text                                                                                                 |
| ---------------------------- | ---------------------------------------------------------------------------------------------------- |
| Name (30)                    | Suskii Errands                                                                                       |
| Subtitle (30)                | Errands by verified providers                                                                        |
| Promotional text (170)       | Post an errand, compare offers from verified providers near you, and follow the job until it's done. |
| Keywords (100)               | errands,delivery,shopping,pickup,courier,queue,runner,lagos,abuja,nigeria,tasks,dispatch             |
| Primary / secondary category | Lifestyle / Business                                                                                 |
| Description                  | Same as the Google Play full description above                                                       |
| Privacy policy URL           | https://faberongroups.com/privacy#suskii-errands                                                     |
| Support URL                  | https://faberongroups.com/support#suskii-errands                                                     |
| Marketing URL                | https://faberongroups.com/apps#suskii-errands                                                        |
| Copyright                    | 2026 Faberon Group Technologies Limited                                                              |
| Seller                       | Faberon Group Technologies Limited (comes from the Apple membership)                                 |

The repository's iOS metadata still has placeholder URLs (`suskii-errands.example`) and the copyright "2026 Suskii Errands". Update `apps/mobile/fastlane/metadata/ios/en-US/privacy_url.txt`, `support_url.txt`, `marketing_url.txt` and `ios/copyright.txt` to the values above before the first upload.

## 5. Security: the app repository is public

`Suskii_Errands_Mobile` is a **public** GitHub repository and contains `apps/mobile/fastlane/metadata/ios/review_information/demo_password.txt` (and the reviewer contact details). Anyone can read them. Before the App Store submission:

1. Make the repository **private**, or move it to the `faberongroups` organisation as a private repository.
2. **Change the demo account's password**, because the old one has been public.
3. Keep review credentials out of git (enter them in App Store Connect, or load them from a secret at upload time).
