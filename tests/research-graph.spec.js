// @ts-check
const { test, expect } = require('@playwright/test');

const RSA_155_ID =
  'record:10941738641570527421809707322040357612003732945449205990913842131476349984288934784717997257891267332497625752899781833797076537244027146743531593354333897';

function buildLocalCatalogPayload(level, category) {
  return {
    mode: 'catalog',
    level,
    category_filter: category === 'all' ? null : category,
    summary: {
      total_catalog_nodes: 78,
      returned_nodes: 2,
      returned_edges: 2,
      category_counts: {
        guide: 3,
        method: 16,
        mission: 3,
        record: 36,
        topic: 11,
        track: 3,
        workbench: 6,
      },
    },
    active_node: null,
    nodes: [
      {
        id: 'workbench:gnfs',
        category: 'workbench',
        kind: 'Workbench',
        title: 'General Number Field Sieve (GNFS)',
        summary: 'Follow the algorithm that crossed the RSA-130 threshold and carried the RSA challenge through 512 bits.',
        page_path: `/factordb/workbench/gnfs?level=${level}`,
        graph_path: `/factordb/graph?node=workbench:gnfs&level=${level}`,
        facts: ['4 records', '2 topics', '3 milestones'],
      },
      {
        id: RSA_155_ID,
        category: 'record',
        kind: 'Record',
        title: 'RSA-155',
        summary: '155-digit (512-bit) RSA Challenge semiprime (factored 1999, GNFS)',
        page_path: `/factordb/10941738641570527421809707322040357612003732945449205990913842131476349984288934784717997257891267332497625752899781833797076537244027146743531593354333897?level=${level}`,
        graph_path: `/factordb/graph?node=${RSA_155_ID}&level=${level}`,
        facts: ['155 digits', 'status FF'],
      },
    ],
    edges: [
      {
        from: 'workbench:gnfs',
        to: RSA_155_ID,
        to_kind: 'Record',
        label: 'RSA-155',
        href: `/factordb/graph?node=${RSA_155_ID}&level=${level}`,
        score: 8,
        reason: 'Workbench Benchmark Record (+8)',
      },
    ],
    trails: [],
    path: null,
  };
}

function buildLocalNodePayload(nodeId, level) {
  return {
    mode: 'node',
    level,
    category_filter: null,
    summary: {
      total_catalog_nodes: 78,
      returned_nodes: 2,
      returned_edges: 2,
      category_counts: { workbench: 1, record: 1 },
    },
    active_node: {
      id: nodeId,
      category: 'workbench',
      kind: 'Workbench',
      title: nodeId === 'workbench:gnfs' ? 'General Number Field Sieve (GNFS)' : nodeId,
      summary: `Adaptive dossier at ${level} difficulty.`,
      page_path: `/factordb/workbench/gnfs?level=${level}`,
      graph_path: `/factordb/graph?node=${encodeURIComponent(nodeId)}&level=${level}`,
      facts: ['4 records', '2 topics', `level:${level}`],
    },
    nodes: [],
    edges: [
      {
        from: nodeId,
        to: 'workbench:rsa',
        to_kind: 'Workbench',
        label: 'Workbench: RSA Factoring Challenge',
        href: `/factordb/workbench/rsa?level=${level}`,
        score: level === 'advanced' ? 17 : 14,
        reason: `Shared Topic (+5) · Shared Records (+4) · Level Fit (${level})`,
      },
      {
        from: nodeId,
        to: RSA_155_ID,
        to_kind: 'Record',
        label: 'RSA-155',
        href: `/factordb/graph?node=${RSA_155_ID}&level=${level}`,
        score: 8,
        reason: 'Workbench Benchmark Record (+8)',
      },
    ],
    trails: [
      {
        title: `Graph Walk from ${nodeId} (${level})`,
        summary: 'Multi-hop study sequence.',
        steps: [
          {
            node_id: 'workbench:rsa',
            kind: 'Workbench',
            label: 'RSA Factoring Challenge',
            href: `/factordb/workbench/rsa?level=${level}`,
            note: 'Inspect RSA benchmark records',
          },
        ],
        cta_href: `/factordb/workbench/gnfs?level=${level}`,
        cta_label: 'Open dossier',
      },
    ],
    path: null,
  };
}

function buildLocalPathPayload(fromNode, toNode, level) {
  return {
    mode: 'path',
    level,
    category_filter: null,
    summary: {
      total_catalog_nodes: 78,
      returned_nodes: 3,
      returned_edges: 2,
      category_counts: { track: 1, guide: 1, record: 1 },
    },
    active_node: null,
    nodes: [],
    edges: [],
    trails: [],
    path: {
      from: fromNode,
      to: toNode,
      found: true,
      hop_count: 2,
      total_score: 36,
      hops: [
        {
          from: fromNode,
          to: 'guide:gnfs',
          to_kind: 'Guide',
          to_label: 'GNFS Research Guide',
          to_href: '/factordb/guides/gnfs',
          score: 29,
          reason: 'Shared Topic (+5) · Guide Link (+3)',
        },
        {
          from: 'guide:gnfs',
          to: RSA_155_ID,
          to_kind: 'Record',
          to_label: 'RSA-155',
          to_href: `/factordb/graph?node=${RSA_155_ID}&level=${level}`,
          score: 7,
          reason: 'Guide Benchmark Record (+7)',
        },
      ],
    },
  };
}

async function attachLocalGraphMocks(page) {
  await page.route('**/{api,crypto-api}/**', async (route) => {
    const rawUrl = route.request().url();
    const parsed = new URL(rawUrl);

    if (parsed.pathname === '/api/health') {
      return route.fulfill({ status: 200, contentType: 'application/json', body: JSON.stringify({ ok: true, service: 'lab-api' }) });
    }
    if (parsed.pathname === '/api/v1/info') {
      return route.fulfill({ status: 200, contentType: 'application/json', body: JSON.stringify({ ok: true, version: '0.10.0', service: 'lab-api' }) });
    }
    if (parsed.pathname === '/crypto-api/health') {
      return route.fulfill({ status: 200, contentType: 'application/json', body: JSON.stringify({ ok: true, service: 'crypto-lab' }) });
    }
    if (parsed.pathname === '/crypto-api/v1/info') {
      return route.fulfill({ status: 200, contentType: 'application/json', body: JSON.stringify({ ok: true, version: '0.33.0', service: 'crypto-lab' }) });
    }

    if (parsed.pathname === '/crypto-api/v1/factordb/graph') {
      const level = parsed.searchParams.get('level') || 'intermediate';
      const category = parsed.searchParams.get('category') || 'all';
      const node = parsed.searchParams.get('node');
      const from = parsed.searchParams.get('from');
      const to = parsed.searchParams.get('to');

      if (category === 'invalid') {
        return route.fulfill({
          status: 400,
          contentType: 'application/json',
          body: JSON.stringify({ error: 'Unknown graph category' }),
        });
      }
      if (node === 'unknown:xyz') {
        return route.fulfill({
          status: 404,
          contentType: 'application/json',
          body: JSON.stringify({ error: 'Unknown graph node' }),
        });
      }
      if (node === 'fail:network') {
        return route.abort('failed');
      }
      if (node) {
        return route.fulfill({
          status: 200,
          contentType: 'application/json',
          body: JSON.stringify(buildLocalNodePayload(node, level)),
        });
      }
      if (from && to) {
        return route.fulfill({
          status: 200,
          contentType: 'application/json',
          body: JSON.stringify(buildLocalPathPayload(from, to, level)),
        });
      }
      return route.fulfill({
        status: 200,
        contentType: 'application/json',
        body: JSON.stringify(buildLocalCatalogPayload(level, category)),
      });
    }

    return route.continue();
  });
}

test.describe('Lab Research Graph Explorer (Phase 14.1)', () => {
  test('catalog browsing, node drill-down, and difficulty switching preserve selection', async ({ page }, testInfo) => {
    const pageErrors = [];
    page.on('pageerror', (err) => pageErrors.push(err.message));
    if (testInfo.project.name === 'local') {
      await attachLocalGraphMocks(page);
    }

    await page.goto('/lab.html');

    // Progressive enhancement SSR links remain intact
    await expect(page.locator('#factordb-title')).toBeVisible();
    await expect(page.locator('#graph-ssr-link')).toHaveAttribute('href', /\/crypto-api\/factordb\/graph/);

    // 1. Catalog query
    await page.selectOption('#graph-category', 'workbench');
    await page.click('#graph-run-btn');
    await expect(page.locator('#graph-status')).toContainText('Loaded catalog view (level=intermediate');
    await expect(page.locator('#graph-run-btn')).toHaveText('Explore graph');
    await expect(page.locator('#graph-view')).toContainText('General Number Field Sieve (GNFS)');

    // 2. Click a returned node card to enter Node neighborhood mode
    await page.locator('#graph-view [data-inspect-node="workbench:gnfs"]').first().click();
    await expect(page.locator('#graph-tab-node')).toHaveAttribute('aria-selected', 'true');
    await expect(page.locator('#graph-node-input')).toHaveValue('workbench:gnfs');
    await expect(page.locator('#graph-status')).toContainText('Loaded node view (level=intermediate)');
    await expect(page.locator('#graph-view')).toContainText('Scored connections');

    // 3. Switch difficulty level and verify active node query reruns with level=advanced
    await page.locator('.graph-level-btn[data-graph-level="advanced"]').click();
    await expect(page.locator('#graph-status')).toContainText('Loaded node view (level=advanced)');
    await expect(page.locator('#graph-ssr-link')).toHaveAttribute('href', /node=workbench%3Agnfs/);
    await expect(page.locator('#graph-ssr-link')).toHaveAttribute('href', /level=advanced/);

    expect(pageErrors).toEqual([]);
  });

  test('path finder solves routes, swaps endpoints, and resets cleanly', async ({ page }, testInfo) => {
    const pageErrors = [];
    page.on('pageerror', (err) => pageErrors.push(err.message));
    if (testInfo.project.name === 'local') {
      await attachLocalGraphMocks(page);
    }

    await page.goto('/lab.html');

    await page.click('#graph-tab-path');
    await expect(page.locator('#graph-tab-path')).toHaveAttribute('aria-selected', 'true');

    await page.fill('#graph-from-input', 'track:foundations');
    await page.fill('#graph-to-input', 'record:RSA-155');
    await page.click('#graph-run-btn');

    await expect(page.locator('#graph-status')).toContainText('Loaded path view');
    await expect(page.locator('#graph-view')).toContainText('Route found');
    await expect(page.locator('#graph-view')).toContainText('Total score:');
    await expect(page.locator('#graph-explorer .lab-telemetry')).toHaveCount(1);

    await page.click('#graph-swap-btn');
    await expect(page.locator('#graph-from-input')).toHaveValue('record:RSA-155');
    await expect(page.locator('#graph-to-input')).toHaveValue('track:foundations');

    await page.click('#graph-reset-btn');
    await expect(page.locator('#graph-tab-catalog')).toHaveAttribute('aria-selected', 'true');
    await expect(page.locator('.graph-level-btn[data-graph-level="intermediate"]')).toHaveAttribute('aria-pressed', 'true');
    await expect(page.locator('#graph-view')).toBeEmpty();
    await expect(page.locator('#graph-explorer .lab-telemetry')).toHaveCount(0);

    expect(pageErrors).toEqual([]);
  });

  test('displays accessible validation, HTTP 404, and network errors without breaking', async ({ page }, testInfo) => {
    const pageErrors = [];
    page.on('pageerror', (err) => pageErrors.push(err.message));
    if (testInfo.project.name === 'local') {
      await attachLocalGraphMocks(page);
    }

    await page.goto('/lab.html');

    // Empty node input validation
    await page.click('#graph-tab-node');
    await page.click('#graph-run-btn');
    await expect(page.locator('#graph-status')).toHaveAttribute('data-state', 'error');
    await expect(page.locator('#graph-status')).toContainText('Enter a node ID');

    // Unknown node HTTP 404
    await page.fill('#graph-node-input', 'unknown:xyz');
    await page.click('#graph-run-btn');
    await expect(page.locator('#graph-status')).toHaveAttribute('data-state', 'error');
    await expect(page.locator('#graph-status')).toContainText('Unknown graph node');

    if (testInfo.project.name === 'local') {
      await page.fill('#graph-node-input', 'fail:network');
      await page.click('#graph-run-btn');
      await expect(page.locator('#graph-status')).toHaveAttribute('data-state', 'error');
    }

    expect(pageErrors).toEqual([]);
  });

  test('keyboard navigation and 375px mobile viewport avoid horizontal overflow', async ({ page }, testInfo) => {
    const pageErrors = [];
    page.on('pageerror', (err) => pageErrors.push(err.message));
    if (testInfo.project.name === 'local') {
      await attachLocalGraphMocks(page);
    }

    await page.setViewportSize({ width: 375, height: 812 });
    await page.goto('/lab.html');

    // Focus tab and switch to node mode via keyboard
    await page.focus('#graph-tab-node');
    await page.keyboard.press('Enter');
    await expect(page.locator('#graph-tab-node')).toHaveAttribute('aria-selected', 'true');

    // Load preset with a 155-digit decimal record ID edge and verify zero horizontal overflow
    await page.click('[data-graph-preset-node="workbench:gnfs"]');
    await expect(page.locator('#graph-view')).toContainText('RSA-155');

    const overflow = await page.evaluate(() => ({
      scrollWidth: document.documentElement.scrollWidth,
      clientWidth: document.documentElement.clientWidth,
    }));
    expect(overflow.scrollWidth).toBeLessThanOrEqual(overflow.clientWidth);

    expect(pageErrors).toEqual([]);
  });
});
