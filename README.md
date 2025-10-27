# Tugas Sesi 5: React Native Travel App (Bottom Tab Navigation)

Aplikasi React Native sederhana yang menampilkan daftar destinasi wisata dengan navigasi tab bawah dan halaman detail. Aplikasi ini dibuat sebagai bagian dari tugas Sesi 5.

## Fitur Utama

* Navigasi Tab Bawah (Home, Explore, Profile).
* Layar Home menampilkan header, banner, search bar (UI), dan daftar destinasi populer.
* Komponen `DestinasiCard` yang *reusable* untuk menampilkan detail singkat destinasi.
* Navigasi dari `DestinasiCard` ke layar `DetailScreen` dengan mengirim parameter.
* `DetailScreen` menampilkan data destinasi yang diterima melalui parameter navigasi.
* Data destinasi diambil dari sumber lokal (`src/utils/Data.ts`).

## Cara Menjalankan Aplikasi

Pastikan Anda sudah menginstal Node.js, Watchman (untuk macOS), JDK, dan Android Studio (untuk Android SDK & Emulator) sesuai panduan [React Native Environment Setup](https://reactnative.dev/docs/environment-setup).

1.  **Clone Repository:**
    ```bash
    git clone [https://github.com/muhamadghibran/Tugas-Sesi-6.git](https://github.com/muhamadghibran/Tugas-Sesi-6.git) 
    cd Tugas-Sesi-6 
    ```
    *(Ganti URL di atas dengan URL repository Anda yang benar)*

2.  **Install Dependencies:**
    ```bash
    npm install
    ```
    *(Atau `yarn install` jika Anda menggunakan Yarn)*

3.  **Jalankan Metro Bundler:**
    Buka terminal baru di direktori proyek dan jalankan:
    ```bash
    npx react-native start --reset-cache
    ```
    Biarkan terminal ini tetap berjalan.

4.  **Jalankan di Android:**
    * Pastikan emulator Android Anda sedang berjalan atau perangkat fisik terhubung dan terdeteksi (`adb devices`).
    * Jika menggunakan emulator dan pertama kali, jalankan `adb reverse tcp:8081 tcp:8081`.
    * Buka terminal **baru** di direktori proyek dan jalankan:
    ```bash
    npx react-native run-android
    ```

## Versi React Native

Proyek ini menggunakan React Native versi **0.xx.x** (Ganti dengan versi RN Anda, cek di `package.json`).

## Struktur Navigasi

Aplikasi ini menggunakan kombinasi **Stack Navigator** dan **Bottom Tab Navigator** dari `@react-navigation`.

1.  **`RootStackNavigator`** (`App.tsx`):
    * `Onboard`: Layar *onboarding* awal.
    * `Main`: Layar ini berisi `BottomTabNavigator`.
    * `Detail`: Layar untuk menampilkan detail destinasi.

2.  **`BottomTabNavigator`** (`src/navigation/TabNavigator.tsx`, di dalam layar `Main`):
    * `HomeTab`: Menampilkan layar `HomeScreen`.
    * `Explore`: Menampilkan layar `ExploreScreen` (Placeholder).
    * `Profile`: Menampilkan layar `ProfileScreen` (Placeholder).

## Tipe Parameter Navigasi (`src/navigation/types.ts`)

Berikut adalah definisi tipe untuk parameter yang digunakan antar layar:

```typescript
// Tipe untuk parameter di Bottom Tab
export type RootTabParamList = {
  HomeTab: undefined; // Tidak ada parameter
  Explore: undefined; // Tidak ada parameter
  Profile: undefined; // Tidak ada parameter
};

// Tipe untuk parameter di Stack Navigator utama
export type RootStackParamList = {
  Onboard: undefined; // Tidak ada parameter
  Main: NavigatorScreenParams<RootTabParamList>; // Menerima parameter internal dari Tab
  Detail: { // Layar Detail menerima parameter ini
    id: string;
    title: string;
    country: string;
    imageUrl: string;
    rating: number;
    price: string;
    description?: string; // Opsional
  };
};
