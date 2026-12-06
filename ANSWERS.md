# Assignment 1: Part B

## Q4: Know Your Databases

| | AsyncStorage | SQLite | Supabase | Firebase Firestore |
|---|---|---|---|---|
| **Docs link** | react-native-async-storage.github.io/async-storage | docs.expo.dev/versions/latest/sdk/sqlite | supabase.com/docs | firebase.google.com/docs/firestore |
| **Storage structure** | Key-value NoSQL | Tabular SQL | Tabular SQL | Object-based NoSQL |
| **Best data type** | Small flexible data | Structured data | Structured data | Flexible data |
| **Offline support** | Yes, on phone | Yes, on phone | No built-in offline support | Offline cache, Android/iOS/web only |
| **Ideal use case** | Settings, session, flags | Large local data | Backend with relations | Real-time synced data |
| **Scalability** | Low | Medium | High | High |

## Q5: Decide for the Cafe

- **a) Menu and prices: Supabase.** Reason: structured data, tabular SQL. The owner changes prices in one place.
- **b) Favourite items: AsyncStorage.** Reason: offline support, stays on the phone, small data.
- **c) Cart: AsyncStorage.** Reason: stays on the phone, works offline, small data.
- **d) Confirmed orders: Firestore.** Reason: cloud database with real-time sync, so staff see orders quickly.
- **e) Login session: AsyncStorage.** Reason: stays on the phone, small data.

**If the internet is down for an hour**
- Still work: b, c, e, because all three are on the phone.
- Stop: a (menu comes from the cloud) and d (orders cannot reach the staff).

**Change one choice:** keep the menu (a) in Supabase, but also save a copy of the menu in AsyncStorage when the internet is available. Reason: AsyncStorage works offline (see the offline row), so the old menu still shows when the internet is down and only (d) stops. The menu updates again when the internet returns.