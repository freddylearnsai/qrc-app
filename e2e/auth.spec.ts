import { test, expect } from "@playwright/test";

test.describe("Authentication Flow", () => {
  test("should redirect unauthenticated users to login", async ({ page }) => {
    // Attempt to visit protected dashboard
    await page.goto("/dashboard");

    // Should redirect to login
    await expect(page).toHaveURL(/.*\/login/);
    
    // Should see the Google sign in button
    const loginBtn = page.locator("#login-google-btn");
    await expect(loginBtn).toBeVisible();
  });

  // Note: Full E2E auth testing with Google OAuth requires bypassing the
  // provider UI or mocking the Supabase Auth session via cookies.
});
