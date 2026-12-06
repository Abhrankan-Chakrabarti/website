// @ts-check
const { test, expect } = require('@playwright/test');

test.describe('Sovereign AI Zero-Trust Stack — Visualizer & Live Lab Demo', () => {
  test('Interactive 4-layer visualizer switches layers and threat modes', async ({ page }) => {
    const errors = [];
    page.on('pageerror', (err) => errors.push(err.message));

    await page.goto('/writing/zero-trust-silicon-to-vram/');

    const heading = page.locator('#zt-heading');
    const verdict = page.locator('#zt-verdict');
    const telemetry = page.locator('#zt-telemetry');

    // Default state: Layer 1/2 Normal Boot
    await expect(heading).toContainText('Silicon RoT & PCIe SPDM 1.2/1.3 Attestation');
    await expect(verdict).toHaveText('ATTESTATION PASSED (EXIT 0)');
    await expect(verdict).toHaveClass(/ok/);

    // Switch to Layer 3 (enclave-xdp)
    await page.locator('.zt-layer-btn[data-layer="l3"]').click();
    await expect(heading).toContainText('Driver-Level eBPF/XDP Fabric & RoCEv2 Guard');
    await expect(verdict).toHaveText('XDP_PASS (LINE-RATE FABRIC)');

    // Toggle Simulate Threat mode
    await page.locator('.zt-mode-btn[data-mode="attack"]').click();
    await expect(verdict).toHaveText('XDP_DROP (ALERT STREAMED)');
    await expect(verdict).toHaveClass(/block/);
    await expect(telemetry).toContainText('ROCEV2_UNAUTHORIZED_RDMA_OPCODE');

    // Switch to Layer 4 (stverify) in Threat mode
    await page.locator('.zt-layer-btn[data-layer="l4"]').click();
    await expect(verdict).toHaveText('POD STARTUP ABORTED (EXIT 2)');

    // Switch to Unified Stack (sovereign-ai-guard) in Normal Boot
    await page.locator('.zt-mode-btn[data-mode="normal"]').click();
    await page.locator('.zt-layer-btn[data-layer="k8s"]').click();
    await expect(verdict).toHaveText('POD READY (ALL 4 LAYERS ENFORCED)');
    await expect(verdict).toHaveClass(/ok/);

    expect(errors).toEqual([]);
  });

  test('Lab page Sovereign AI Zero-Trust Live Demo buttons & Clear work', async ({ page }, testInfo) => {
    const errors = [];
    page.on('pageerror', (err) => errors.push(err.message));

    // Mock /api/v1/security/* in local static server mode so CI passes without backend
    if (testInfo.project.name === 'local') {
      await page.route('**/api/v1/security/spdm-demo*', async (route) => {
        const isTamper = route.request().url().includes('tamper=true');
        await route.fulfill({
          status: 200,
          contentType: 'application/json',
          body: JSON.stringify({
            platform: 'NVIDIA-H100-SXM5-CC',
            tamper_simulated: isTamper,
            report: { success: !isTamper },
          }),
        });
      });

      await page.route('**/api/v1/security/stverify-demo*', async (route) => {
        const isTamper = route.request().url().includes('tamper=true');
        await route.fulfill({
          status: 200,
          contentType: 'application/json',
          body: JSON.stringify({
            verified: !isTamper,
            tamper_simulated: isTamper,
            shard_name: 'model-00001-of-00001.safetensors',
          }),
        });
      });
    }

    await page.goto('/lab.html');

    const output = page.locator('#zt-demo-output');
    await expect(output).toContainText('Click any button above');

    // 1. Run SPDM Quote Verify
    await page.locator('#run-spdm-valid').click();
    await expect(output).toContainText('"success": true');

    // 2. Simulate Tampered VBIOS
    await page.locator('#run-spdm-tamper').click();
    await expect(output).toContainText('"tamper_simulated": true');
    await expect(output).toContainText('"success": false');

    // 3. Sign & Verify .safetensors
    await page.locator('#run-stverify-valid').click();
    await expect(output).toContainText('"verified": true');

    // 4. Simulate Tampered Shard
    await page.locator('#run-stverify-tamper').click();
    await expect(output).toContainText('"verified": false');

    // 5. Clear button resets output
    await page.locator('#clear-zt-demo').click();
    await expect(output).toHaveText('Click any button above to run live Rust cryptographic verification via lab-api.');

    expect(errors).toEqual([]);
  });
});
