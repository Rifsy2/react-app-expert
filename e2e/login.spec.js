import { test, expect } from '@playwright/test';

test.describe('Alur Autentikasi Aplikasi Forum Diskusi', () => {
  const timestamp = Date.now();
  const testUser = {
    name: `User Uji ${timestamp}`,
    email: `user_uji_${timestamp}@gmail.com`,
    password: 'password123',
  };

  test('Harus gagal masuk dengan kredensial yang salah dan menampilkan pesan error', async ({ page }) => {
    // 1. Buka halaman login
    await page.goto('/login');

    // 2. Isi form login dengan password salah
    await page.fill('#email', 'akun_salah@gmail.com');
    await page.fill('#password', 'salahpassword');

    // 3. Klik tombol Masuk
    await page.click('#btn-login');

    // 4. Verifikasi munculnya pesan kesalahan (Toast/elemen teks)
    // API Dicoding akan merespons dengan kesalahan
    const errorToast = page.locator('text=email or password is wrong');
    await expect(errorToast).toBeVisible({ timeout: 10000 });
  });

  test('Harus berhasil melakukan pendaftaran akun baru, kemudian masuk, dan diarahkan ke halaman utama', async ({ page }) => {
    // --- Langkah 1: Registrasi Akun Baru ---
    await page.goto('/register');

    // Isi formulir registrasi
    await page.fill('#name', testUser.name);
    await page.fill('#email', testUser.email);
    await page.fill('#password', testUser.password);

    // Klik tombol daftar
    await page.click('#btn-register');

    // Tunggu notifikasi sukses registrasi dan navigasi ke halaman login
    const successToast = page.locator('text=Registrasi berhasil!');
    await expect(successToast).toBeVisible({ timeout: 10000 });
    await expect(page).toHaveURL(/\/login/);

    // --- Langkah 2: Login dengan Akun yang Baru Terdaftar ---
    await page.fill('#email', testUser.email);
    await page.fill('#password', testUser.password);
    await page.click('#btn-login');

    // Tunggu navigasi ke halaman utama
    await expect(page).toHaveURL('/');

    // Verifikasi bahwa profil pengguna aktif (nama user) muncul di Header
    const userProfileName = page.locator('.header-user-name, .author-name').first();
    await expect(userProfileName).toContainText(testUser.name);

    // Verifikasi tombol Keluar / Logout tersedia di header
    const btnLogout = page.locator('button:has-text("Keluar"), button:has-text("Logout"), #btn-logout');
    await expect(btnLogout).toBeVisible();
  });
});
