const API_BASE =
  window.LAB_API_BASE ||
  (window.location.protocol === "file:" ? "https://abhrankan.duckdns.org/api" : "/api");
const CRYPTO_API_BASE =
  window.CRYPTO_API_BASE ||
  (window.location.protocol === "file:"
    ? "https://abhrankan.duckdns.org/crypto-api"
    : "/crypto-api");

// Server-supplied text is data, not markup: escape it before interpolating it into
// innerHTML templates, so a compromised or misbehaving backend cannot inject HTML.
const HTML_ESCAPES = { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" };
function escapeHtml(value) {
  return String(value).replace(/[&<>"']/g, (ch) => HTML_ESCAPES[ch]);
}

const healthBadge = document.querySelector("#health-badge");
const healthMessage = document.querySelector("#health-message");
const refreshHealthButton = document.querySelector("#refresh-health");
const catalanForm = document.querySelector("#catalan-form");
const catalanInput = document.querySelector("#catalan-n");
const catalanResult = document.querySelector("#catalan-result");
const clearCatalanButton = document.querySelector("#clear-catalan");
const fibonacciForm = document.querySelector("#fibonacci-form");
const fibonacciInput = document.querySelector("#fibonacci-n");
const fibonacciResult = document.querySelector("#fibonacci-result");
const clearFibonacciButton = document.querySelector("#clear-fibonacci");
const gcdForm = document.querySelector("#gcd-form");
const gcdAInput = document.querySelector("#gcd-a");
const gcdBInput = document.querySelector("#gcd-b");
const gcdResult = document.querySelector("#gcd-result");
const clearGcdButton = document.querySelector("#clear-gcd");
const ntExplorerForm = document.querySelector("#nt-explorer-form");
const ntExplorerInput = document.querySelector("#nt-explorer-n");
const ntExplorerResult = document.querySelector("#nt-explorer-result");
const clearNtExplorerButton = document.querySelector("#clear-nt-explorer");
const copyNtLinkButton = document.querySelector("#copy-nt-link");
const copyNtResultsButton = document.querySelector("#copy-nt-results");
const refreshInfoButton = document.querySelector("#refresh-info");
const infoOutput = document.querySelector("#info-output");
const refreshCryptoInfoButton = document.querySelector("#refresh-crypto-info");
const cryptoInfoOutput = document.querySelector("#crypto-info-output");
const snapshotForm = document.querySelector("#snapshot-form");
const snapshotUsername = document.querySelector("#snapshot-username");
const snapshotPassword = document.querySelector("#snapshot-password");
const snapshotOutput = document.querySelector("#snapshot-output");
const clearSnapshotButton = document.querySelector("#clear-snapshot");
const hashForm = document.querySelector("#hash-form");
const hashAlgorithm = document.querySelector("#hash-algorithm");
const hashData = document.querySelector("#hash-data");
const hashUsername = document.querySelector("#hash-username");
const hashPassword = document.querySelector("#hash-password");
const hashResult = document.querySelector("#hash-result");
const clearHashButton = document.querySelector("#clear-hash");
const hmacForm = document.querySelector("#hmac-form");
const hmacOperation = document.querySelector("#hmac-operation");
const hmacAlgorithm = document.querySelector("#hmac-algorithm");
const hmacKey = document.querySelector("#hmac-key");
const hmacData = document.querySelector("#hmac-data");
const hmacMacLabel = document.querySelector("#hmac-mac-label");
const hmacMac = document.querySelector("#hmac-mac");
const hmacUsername = document.querySelector("#hmac-username");
const hmacPassword = document.querySelector("#hmac-password");
const hmacResult = document.querySelector("#hmac-result");
const clearHmacButton = document.querySelector("#clear-hmac");
const cryptoHealthBadge = document.querySelector("#crypto-health-badge");
const cryptoHealthMessage = document.querySelector("#crypto-health-message");
const refreshCryptoHealthButton = document.querySelector("#refresh-crypto-health");
const stegoInput = document.querySelector("#stego-input");
const stegoResults = document.querySelector("#stego-results");
const stegoLsbStream = document.querySelector("#stego-lsb-stream");

const sqrtmodForm = document.querySelector("#sqrtmod-form");
const sqrtmodA = document.querySelector("#sqrtmod-a");
const sqrtmodP = document.querySelector("#sqrtmod-p");
const sqrtmodResult = document.querySelector("#sqrtmod-result");
const clearSqrtmodButton = document.querySelector("#clear-sqrtmod");

const legendreForm = document.querySelector("#legendre-form");
const legendreA = document.querySelector("#legendre-a");
const legendreP = document.querySelector("#legendre-p");
const legendreResult = document.querySelector("#legendre-result");
const clearLegendreButton = document.querySelector("#clear-legendre");

const ecmulForm = document.querySelector("#ecmul-form");
const ecmulCurve = document.querySelector("#ecmul-curve");
const ecmulK = document.querySelector("#ecmul-k");
const ecmulResult = document.querySelector("#ecmul-result");
const clearEcmulButton = document.querySelector("#clear-ecmul");

const ecaddForm = document.querySelector("#ecadd-form");
const ecaddCurve = document.querySelector("#ecadd-curve");
const ecaddX1 = document.querySelector("#ecadd-x1");
const ecaddY1 = document.querySelector("#ecadd-y1");
const ecaddX2 = document.querySelector("#ecadd-x2");
const ecaddY2 = document.querySelector("#ecadd-y2");
const ecaddResult = document.querySelector("#ecadd-result");
const clearEcaddButton = document.querySelector("#clear-ecadd");

const crtForm = document.querySelector("#crt-form");
const crtRemainders = document.querySelector("#crt-remainders");
const crtModuli = document.querySelector("#crt-moduli");
const crtResult = document.querySelector("#crt-result");
const clearCrtButton = document.querySelector("#clear-crt");

const cfForm = document.querySelector("#cf-form");
const cfNum = document.querySelector("#cf-num");
const cfDen = document.querySelector("#cf-den");
const cfResult = document.querySelector("#cf-result");
const clearCfButton = document.querySelector("#clear-cf");

const cryptoFactorForm = document.querySelector("#crypto-factor-form");
const cryptoFactorN = document.querySelector("#crypto-factor-n");
const cryptoFactorResult = document.querySelector("#crypto-factor-result");
const clearCryptoFactorButton = document.querySelector("#clear-crypto-factor");

const cryptoFermatForm = document.querySelector("#crypto-fermat-form");
const cryptoFermatN = document.querySelector("#crypto-fermat-n");
const cryptoFermatResult = document.querySelector("#crypto-fermat-result");
const clearCryptoFermatButton = document.querySelector("#clear-crypto-fermat");

const cryptoMersenneForm = document.querySelector("#crypto-mersenne-form");
const cryptoMersenneAction = document.querySelector("#crypto-mersenne-action");
const cryptoMersenneTestGroup = document.querySelector("#crypto-mersenne-test-group");
const cryptoMersenneSeqGroup = document.querySelector("#crypto-mersenne-seq-group");
const cryptoMersenneP = document.querySelector("#crypto-mersenne-p");
const cryptoMersenneLimit = document.querySelector("#crypto-mersenne-limit");
const submitCryptoMersenne = document.querySelector("#submit-crypto-mersenne");
const cryptoMersenneResult = document.querySelector("#crypto-mersenne-result");
const clearCryptoMersenneButton = document.querySelector("#clear-crypto-mersenne");

const cryptoPerfectForm = document.querySelector("#crypto-perfect-form");
const cryptoPerfectN = document.querySelector("#crypto-perfect-n");
const cryptoPerfectP = document.querySelector("#crypto-perfect-p");
const cryptoPerfectResult = document.querySelector("#crypto-perfect-result");
const clearCryptoPerfectButton = document.querySelector("#clear-crypto-perfect");

const cryptoPm1Form = document.querySelector("#crypto-pm1-form");
const cryptoPm1N = document.querySelector("#crypto-pm1-n");
const cryptoPm1B1 = document.querySelector("#crypto-pm1-b1");
const cryptoPm1B2 = document.querySelector("#crypto-pm1-b2");
const cryptoPm1Result = document.querySelector("#crypto-pm1-result");
const clearCryptoPm1Button = document.querySelector("#clear-crypto-pm1");
const cryptoPp1Form = document.querySelector("#crypto-pp1-form");
const cryptoPp1N = document.querySelector("#crypto-pp1-n");
const cryptoPp1B1 = document.querySelector("#crypto-pp1-b1");
const cryptoPp1P = document.querySelector("#crypto-pp1-p");
const cryptoPp1Seeds = document.querySelector("#crypto-pp1-seeds");
const cryptoPp1Result = document.querySelector("#crypto-pp1-result");
const clearCryptoPp1Button = document.querySelector("#clear-crypto-pp1");

const cryptoEcmForm = document.querySelector("#crypto-ecm-form");
const cryptoEcmN = document.querySelector("#crypto-ecm-n");
const cryptoEcmB1 = document.querySelector("#crypto-ecm-b1");
const cryptoEcmB2 = document.querySelector("#crypto-ecm-b2");
const cryptoEcmCurves = document.querySelector("#crypto-ecm-curves");
const cryptoEcmSeed = document.querySelector("#crypto-ecm-seed");
const cryptoEcmResult = document.querySelector("#crypto-ecm-result");
const clearCryptoEcmButton = document.querySelector("#clear-crypto-ecm");

const cryptoDixonForm = document.querySelector("#crypto-dixon-form");
const cryptoDixonN = document.querySelector("#crypto-dixon-n");
const cryptoDixonB = document.querySelector("#crypto-dixon-b");
const cryptoDixonResult = document.querySelector("#crypto-dixon-result");
const clearCryptoDixonButton = document.querySelector("#clear-crypto-dixon");

const cryptoQsForm = document.querySelector("#crypto-qs-form");
const cryptoQsN = document.querySelector("#crypto-qs-n");
const cryptoQsB = document.querySelector("#crypto-qs-b");
const cryptoQsM = document.querySelector("#crypto-qs-m");
const cryptoQsResult = document.querySelector("#crypto-qs-result");
const clearCryptoQsButton = document.querySelector("#clear-crypto-qs");

const cryptoSqufofForm = document.querySelector("#crypto-squfof-form");
const cryptoSqufofN = document.querySelector("#crypto-squfof-n");
const cryptoSqufofMaxSteps = document.querySelector("#crypto-squfof-max-steps");
const cryptoSqufofResult = document.querySelector("#crypto-squfof-result");
const clearCryptoSqufofButton = document.querySelector("#clear-crypto-squfof");

const cryptoTotientForm = document.querySelector("#crypto-totient-form");
const cryptoTotientN = document.querySelector("#crypto-totient-n");
const cryptoTotientResult = document.querySelector("#crypto-totient-result");
const clearCryptoTotientButton = document.querySelector("#clear-crypto-totient");

const cryptoOrderForm = document.querySelector("#crypto-order-form");
const cryptoOrderA = document.querySelector("#crypto-order-a");
const cryptoOrderM = document.querySelector("#crypto-order-m");
const cryptoOrderResult = document.querySelector("#crypto-order-result");
const clearCryptoOrderButton = document.querySelector("#clear-crypto-order");

const cryptoDlogForm = document.querySelector("#crypto-dlog-form");
const cryptoDlogG = document.querySelector("#crypto-dlog-g");
const cryptoDlogH = document.querySelector("#crypto-dlog-h");
const cryptoDlogP = document.querySelector("#crypto-dlog-p");
const cryptoDlogResult = document.querySelector("#crypto-dlog-result");
const clearCryptoDlogButton = document.querySelector("#clear-crypto-dlog");

const cryptoArithForm = document.querySelector("#crypto-arith-form");
const cryptoArithN = document.querySelector("#crypto-arith-n");
const cryptoArithK = document.querySelector("#crypto-arith-k");
const cryptoArithResult = document.querySelector("#crypto-arith-result");
const clearCryptoArithButton = document.querySelector("#clear-crypto-arith");

const cryptoJacobiForm = document.querySelector("#crypto-jacobi-form");
const cryptoJacobiA = document.querySelector("#crypto-jacobi-a");
const cryptoJacobiN = document.querySelector("#crypto-jacobi-n");
const cryptoJacobiResult = document.querySelector("#crypto-jacobi-result");
const clearCryptoJacobiButton = document.querySelector("#clear-crypto-jacobi");

const cryptoSolovayForm = document.querySelector("#crypto-solovay-form");
const cryptoSolovayN = document.querySelector("#crypto-solovay-n");
const cryptoSolovayRounds = document.querySelector("#crypto-solovay-rounds");
const cryptoSolovayResult = document.querySelector("#crypto-solovay-result");
const clearCryptoSolovayButton = document.querySelector("#clear-crypto-solovay");

const cryptoRsaForm = document.querySelector("#crypto-rsa-form");
const cryptoRsaAction = document.querySelector("#crypto-rsa-action");
const cryptoRsaKeygenGroup = document.querySelector("#crypto-rsa-keygen-group");
const cryptoRsaEncryptGroup = document.querySelector("#crypto-rsa-encrypt-group");
const cryptoRsaDecryptGroup = document.querySelector("#crypto-rsa-decrypt-group");
const cryptoRsaCrackGroup = document.querySelector("#crypto-rsa-crack-group");
const cryptoRsaBits = document.querySelector("#crypto-rsa-bits");
const cryptoRsaEGen = document.querySelector("#crypto-rsa-e-gen");
const cryptoRsaM = document.querySelector("#crypto-rsa-m");
const cryptoRsaEncE = document.querySelector("#crypto-rsa-enc-e");
const cryptoRsaEncN = document.querySelector("#crypto-rsa-enc-n");
const cryptoRsaC = document.querySelector("#crypto-rsa-c");
const cryptoRsaD = document.querySelector("#crypto-rsa-d");
const cryptoRsaDecN = document.querySelector("#crypto-rsa-dec-n");
const cryptoRsaP = document.querySelector("#crypto-rsa-p");
const cryptoRsaQ = document.querySelector("#crypto-rsa-q");
const cryptoRsaCrackN = document.querySelector("#crypto-rsa-crack-n");
const cryptoRsaCrackE = document.querySelector("#crypto-rsa-crack-e");
const cryptoRsaCrackC = document.querySelector("#crypto-rsa-crack-c");
const submitCryptoRsa = document.querySelector("#submit-crypto-rsa");
const clearCryptoRsaButton = document.querySelector("#clear-crypto-rsa");
const cryptoRsaResult = document.querySelector("#crypto-rsa-result");

const cryptoDhForm = document.querySelector("#crypto-dh-form");
const cryptoDhAction = document.querySelector("#crypto-dh-action");
const cryptoDhKeygenGroup = document.querySelector("#crypto-dh-keygen-group");
const cryptoDhDeriveGroup = document.querySelector("#crypto-dh-derive-group");
const cryptoDhCrackGroup = document.querySelector("#crypto-dh-crack-group");
const cryptoDhP = document.querySelector("#crypto-dh-p");
const cryptoDhG = document.querySelector("#crypto-dh-g");
const cryptoDhPriv = document.querySelector("#crypto-dh-priv");
const cryptoDhDerivePriv = document.querySelector("#crypto-dh-derive-priv");
const cryptoDhDerivePub = document.querySelector("#crypto-dh-derive-pub");
const cryptoDhDeriveP = document.querySelector("#crypto-dh-derive-p");
const cryptoDhCrackG = document.querySelector("#crypto-dh-crack-g");
const cryptoDhCrackPub = document.querySelector("#crypto-dh-crack-pub");
const cryptoDhCrackP = document.querySelector("#crypto-dh-crack-p");
const submitCryptoDh = document.querySelector("#submit-crypto-dh");
const clearCryptoDhButton = document.querySelector("#clear-crypto-dh");
const cryptoDhResult = document.querySelector("#crypto-dh-result");

const challengeForm = document.querySelector("#challenge-form");
const challengeTopic = document.querySelector("#challenge-topic");
const challengeSeed = document.querySelector("#challenge-seed");
const challengeResult = document.querySelector("#challenge-result");
const clearChallengeButton = document.querySelector("#clear-challenge");

function endpoint(path) {
  return `${API_BASE.replace(/\/$/, "")}${path}`;
}

function setBusy(button, isBusy, label) {
  button.disabled = isBusy;
  if (isBusy && label) {
    button.dataset.idleLabel ||= button.textContent;
    button.textContent = label;
  } else if (!isBusy && button.dataset.idleLabel) {
    button.textContent = button.dataset.idleLabel;
  }
}

async function fetchJson(path, options = {}, result, curlOptions = {}) {
  return requestJson(
    endpoint(path),
    `/api${path}`,
    options,
    result,
    curlOptions,
  );
}

async function fetchCryptoJson(path, options = {}, result, curlOptions = {}) {
  return requestJson(
    `${CRYPTO_API_BASE.replace(/\/$/, "")}${path}`,
    `/crypto-api${path}`,
    options,
    result,
    curlOptions,
  );
}

async function requestJson(
  url,
  path,
  options = {},
  result,
  curlOptions = {},
) {
  const startedAt = performance.now();
  const method = (options.method || "GET").toUpperCase();
  let response;

  try {
    response = await fetch(url, {
      headers: {
        Accept: "application/json",
        ...options.headers,
      },
      ...options,
    });
  } catch (error) {
    renderTelemetry(
      result,
      method,
      path,
      null,
      performance.now() - startedAt,
      curlOptions,
    );
    throw error;
  }

  const text = await response.text();
  let body = null;

  if (text) {
    try {
      // Prevent IEEE 754 precision loss on integers >= 2^53 (e.g. 62-bit RSA moduli)
      // Matches quoted strings to leave them intact, and quotes any 15+ digit raw numbers
      const safeText = text.replace(
        /"(?:\\.|[^"\\])*"|(-?\b\d{15,}\b)/g,
        (match, num) => (num ? `"${num}"` : match),
      );
      body = JSON.parse(safeText);
    } catch {
      try {
        body = JSON.parse(text);
      } catch {
        body = text;
      }
    }
  }

  renderTelemetry(
    result,
    method,
    path,
    response,
    performance.now() - startedAt,
    curlOptions,
  );

  if (!response.ok) {
    const message =
      body && typeof body === "object" && "error" in body
        ? body.error
        : `Request failed with HTTP ${response.status}`;
    throw new Error(message);
  }

  return body;
}

function renderTelemetry(
  result,
  method,
  path,
  response,
  elapsedMs,
  curlOptions = {},
) {
  if (!result) return;
  let telemetry = result.nextElementSibling;
  if (!telemetry?.matches(".lab-telemetry")) {
    telemetry = document.createElement("small");
    telemetry.className = "lab-telemetry";
    result.insertAdjacentElement("afterend", telemetry);
  }

  const latency = `${Math.round(elapsedMs)} ms`;
  telemetry.replaceChildren();
  telemetry.className = "lab-telemetry";
  const metadata = document.createElement("div");
  metadata.className = "telemetry-meta";
  const icon = document.createElement("span");
  icon.className = "telemetry-icon";
  icon.textContent = "⚡";
  const latencyText = document.createElement("span");
  latencyText.textContent = latency;
  const firstSeparator = document.createElement("span");
  firstSeparator.className = "telemetry-separator";
  firstSeparator.textContent = "·";
  const request = document.createElement("span");
  request.className = "telemetry-path";
  request.title = `${method} ${path}`;
  request.textContent = `${method} ${path}`;
  const secondSeparator = document.createElement("span");
  secondSeparator.className = "telemetry-separator";
  secondSeparator.textContent = "·";
  const statusText = document.createElement("span");
  if (response) {
    statusText.textContent = `${response.status} ${response.statusText || ""}`.trim();
  } else {
    statusText.textContent = "Network error";
  }
  metadata.append(
    icon,
    latencyText,
    firstSeparator,
    request,
    secondSeparator,
    statusText,
  );
  telemetry.append(metadata, createCurlButton(method, path, curlOptions));
}

function createCurlButton(method, path, curlOptions) {
  const button = document.createElement("button");
  button.type = "button";
  button.className = "curl-copy-btn";
  button.title = "Copy cURL command";
  button.textContent = "cURL";
  button.addEventListener("click", async (event) => {
    event.preventDefault();
    const originalText = button.textContent;
    try {
      await copyText(buildCurlCommand(method, path, curlOptions));
      button.textContent = "Copied!";
      button.classList.add("curl-copy-btn--copied");
      setTimeout(() => {
        button.textContent = originalText;
        button.classList.remove("curl-copy-btn--copied");
      }, 1500);
    } catch (error) {
      button.textContent = "Copy failed";
      console.error("Clipboard copy failed:", error);
    }
  });
  return button;
}

function buildCurlCommand(method, path, { authUser, body } = {}) {
  const origin =
    window.location.protocol === "file:"
      ? "https://abhrankan.duckdns.org"
      : window.location.origin;
  const parts = [`curl -i -X ${method} '${origin}${path}'`];
  if (authUser) {
    parts.push(`-u '${shellQuote(authUser)}:<password>'`);
  }
  if (body && (method === "POST" || method === "PUT")) {
    parts.push(`-H 'Content-Type: application/json'`);
    parts.push(`-d '${shellQuote(JSON.stringify(body))}'`);
  }
  return parts.join(" ");
}

function shellQuote(value) {
  return String(value).replace(/'/g, "'\"'\"'");
}

async function copyText(text) {
  if (navigator.clipboard?.writeText) {
    await navigator.clipboard.writeText(text);
    return;
  }
  const textarea = document.createElement("textarea");
  textarea.value = text;
  textarea.setAttribute("readonly", "");
  textarea.style.position = "fixed";
  textarea.style.opacity = "0";
  document.body.appendChild(textarea);
  textarea.select();
  const copied = document.execCommand("copy");
  textarea.remove();
  if (!copied) {
    throw new Error("Clipboard access is unavailable.");
  }
}

function initStegoInspector() {
  if (!stegoInput || !stegoResults || !stegoLsbStream) return;
  let byteBuffer = [];
  let baselineBuffer = [];
  const invertButton = document.querySelector("#stego-btn-invert");
  const clearLsbButton = document.querySelector("#stego-btn-clear-lsb");
  const xorMaskButton = document.querySelector("#stego-btn-xor-mask");
  const resetButton = document.querySelector("#stego-btn-reset");
  const hammingWeight = document.querySelector("#stego-hamming-weight");
  const totalBits = document.querySelector("#stego-total-bits");
  const hammingDistance = document.querySelector("#stego-hamming-distance");

  function countSetBits(value) {
    let count = 0;
    while (value > 0) {
      count += value & 1;
      value >>= 1;
    }
    return count;
  }

  function renderMetrics() {
    const weight = byteBuffer.reduce((total, byte) => total + countSetBits(byte), 0);
    const distance = byteBuffer.reduce(
      (total, byte, index) =>
        total + countSetBits(byte ^ (baselineBuffer[index] ?? 0)),
      0,
    );
    if (hammingWeight) hammingWeight.textContent = String(weight);
    if (totalBits) totalBits.textContent = String(byteBuffer.length * 8);
    if (hammingDistance) {
      hammingDistance.textContent = String(distance);
      hammingDistance.style.color = distance > 0 ? "#f59e0b" : "#71717a";
    }
  }

  function render() {
    stegoResults.replaceChildren();

    if (byteBuffer.length === 0) {
      const emptyMessage = document.createElement("span");
      emptyMessage.className = "lab-muted";
      emptyMessage.textContent = "Enter text above to inspect bit breakdown.";
      stegoResults.append(emptyMessage);
      stegoLsbStream.textContent = "—";
      renderMetrics();
      return;
    }

    let lsbStream = "";
    byteBuffer.forEach((byte, index) => {
      const binary = byte.toString(2).padStart(8, "0");
      const row = document.createElement("div");
      row.className = "stego-byte";

      const metadata = document.createElement("div");
      metadata.className = "stego-byte-meta";
      const indexElement = document.createElement("span");
      indexElement.className = "stego-index";
      indexElement.textContent = `[${index}]`;
      const character = document.createElement("span");
      character.className = "stego-character";
      character.textContent =
        byte >= 32 && byte <= 126 ? `'${String.fromCharCode(byte)}'` : "'·'";
      const hex = document.createElement("span");
      hex.className = "stego-hex";
      hex.textContent = `0x${byte.toString(16).toUpperCase().padStart(2, "0")}`;
      const decimal = document.createElement("span");
      decimal.className = "stego-decimal";
      decimal.textContent = `(${byte})`;
      metadata.append(indexElement, character, hex, decimal);

      const bits = document.createElement("div");
      bits.className = "stego-bits";
      binary.split("").forEach((bit, bitIndex) => {
        const bitElement = document.createElement("button");
        bitElement.type = "button";
        bitElement.className = `stego-bit${bitIndex === 7 ? " stego-bit--lsb" : ""}`;
        bitElement.dataset.byte = String(index);
        bitElement.dataset.bit = String(bitIndex);
        bitElement.setAttribute("aria-label", `Flip bit ${7 - bitIndex} of byte ${index}`);
        bitElement.setAttribute("aria-pressed", bit === "1" ? "true" : "false");
        bitElement.title = `Click to flip bit ${7 - bitIndex} (weight: ${1 << (7 - bitIndex)})`;
        bitElement.textContent = bit;
        bits.append(bitElement);
      });

      lsbStream += binary[7];
      row.append(metadata, bits);
      stegoResults.append(row);
    });
    stegoLsbStream.textContent = lsbStream;
    renderMetrics();
  }

  function syncFromInput() {
    byteBuffer = Array.from(new TextEncoder().encode(stegoInput.value));
    baselineBuffer = [...byteBuffer];
    render();
  }

  function syncToInput() {
    const decoder = new TextDecoder("utf-8", { fatal: false });
    stegoInput.value = decoder.decode(new Uint8Array(byteBuffer));
    render();
  }

  stegoInput.addEventListener("input", syncFromInput);
  stegoResults.addEventListener("click", (event) => {
    const button = event.target.closest(".stego-bit");
    if (!button) return;
    const byteIndex = Number(button.dataset.byte);
    const bitIndex = Number(button.dataset.bit);
    byteBuffer[byteIndex] ^= 1 << (7 - bitIndex);
    syncToInput();
  });
  invertButton?.addEventListener("click", () => {
    byteBuffer = byteBuffer.map((byte) => byte ^ 0xff);
    syncToInput();
  });
  clearLsbButton?.addEventListener("click", () => {
    byteBuffer = byteBuffer.map((byte) => byte & 0xfe);
    syncToInput();
  });
  xorMaskButton?.addEventListener("click", () => {
    byteBuffer = byteBuffer.map((byte) => byte ^ 0x20);
    syncToInput();
  });
  resetButton?.addEventListener("click", () => {
    stegoInput.value = "fox";
    syncFromInput();
  });
  syncFromInput();
}

function clearTelemetry(result) {
  result?.nextElementSibling?.matches(".lab-telemetry") &&
    result.nextElementSibling.remove();
}

function basicAuth(username, password) {
  return `Basic ${btoa(`${username}:${password}`)}`;
}

function operationOptions(username, password, payload) {
  return {
    method: "POST",
    headers: {
      Accept: "application/json",
      "Content-Type": "application/json",
      Authorization: basicAuth(username, password),
    },
    body: JSON.stringify(payload),
  };
}

async function runHash(event) {
  event.preventDefault();
  const button = hashForm.querySelector("button");
  const username = hashUsername.value.trim();
  const password = hashPassword.value;

  hashResult.textContent = "Hashing...";
  setBusy(button, true, "Hashing");

  try {
    const data = await fetchCryptoJson(
      "/v1/hash",
      operationOptions(username, password, {
        algorithm: hashAlgorithm.value,
        data: hashData.value,
      }),
      hashResult,
      { authUser: username, body: { algorithm: hashAlgorithm.value, data: hashData.value } },
    );
    hashResult.textContent = data.digest;
  } catch (error) {
    hashResult.textContent = error.message;
  } finally {
    hashPassword.value = "";
    setBusy(button, false, "Hashing");
  }
}

function clearCatalan() {
  catalanInput.value = "5";
  validateCatalanInput();
  catalanResult.textContent = "Ready to calculate.";
  clearTelemetry(catalanResult);
}

function clearHash() {
  hashData.value = "hello";
  hashUsername.value = "";
  hashPassword.value = "";
  hashResult.textContent = "Your digest will appear here.";
  clearTelemetry(hashResult);
}

function validateCatalanInput() {
  return validateBoundedIntegerInput(
    catalanInput,
    0,
    34,
    "Enter an integer from 0 to 34.",
    catalanResult,
  );
}

function validateFibonacciInput() {
  return validateBoundedIntegerInput(
    fibonacciInput,
    0,
    186,
    "Enter an integer from 0 to 186.",
    fibonacciResult,
  );
}

function validateBoundedIntegerInput(input, minimum, maximum, message, result) {
  const value = input.value.trim();
  const number = Number(value);
  const valid =
    value !== "" &&
    Number.isInteger(number) &&
    number >= minimum &&
    number <= maximum;
  input.setCustomValidity(valid ? "" : message);
  if (result) {
    if (!valid) {
      result.textContent = message;
    } else if (result.textContent === message) {
      result.textContent = "Ready to calculate.";
    }
  }
  return valid;
}

async function lookupFibonacci(event) {
  event.preventDefault();

  const n = Number(fibonacciInput.value);
  if (!Number.isInteger(n) || n < 0 || n > 186) {
    fibonacciResult.textContent = "Enter an integer from 0 to 186.";
    return;
  }

  const button = fibonacciForm.querySelector("button[type='submit']");
  fibonacciResult.textContent = "Calculating...";
  setBusy(button, true, "Calculating");

  try {
    const data = await fetchJson(`/v1/math/fibonacci/${n}`, {}, fibonacciResult);
    fibonacciResult.innerHTML = `F<sub>${data.n}</sub> = <strong>${data.value}</strong>`;
  } catch (error) {
    fibonacciResult.textContent = error.message;
  } finally {
    setBusy(button, false, "Calculating");
  }
}

async function lookupGcd(event) {
  event.preventDefault();

  const { a, b } = validateGcdInputs();
  if (a === null || b === null) {
    return;
  }

  const button = gcdForm.querySelector("button[type='submit']");
  gcdResult.textContent = "Calculating...";
  setBusy(button, true, "Calculating");

  try {
    await fetchJson(`/v1/math/gcd/${a}/${b}`, {}, gcdResult);
    let x = a;
    let y = b;
    while (y !== 0n) {
      [x, y] = [y, x % y];
    }
    gcdResult.innerHTML = `gcd(${a}, ${b}) = <strong>${x}</strong>`;
  } catch (error) {
    gcdResult.textContent = error.message;
  } finally {
    setBusy(button, false, "Calculating");
  }
}

function validateGcdInput(input) {
  const value = input.value.trim();
  const message = "Enter an integer from 0 to 18,446,744,073,709,551,615.";
  let parsed = null;

  if (/^\d+$/.test(value)) {
    try {
      const candidate = BigInt(value);
      if (candidate <= 18446744073709551615n) {
        parsed = candidate;
      }
    } catch {
      // The regular expression guarantees a decimal integer, but keep the
      // validation defensive for browsers with unusual BigInt behavior.
    }
  }

  input.setCustomValidity(parsed === null ? message : "");
  return parsed;
}

function validateGcdInputs() {
  const message =
    "Enter two integers from 0 to 18,446,744,073,709,551,615.";
  const a = validateGcdInput(gcdAInput);
  const b = validateGcdInput(gcdBInput);
  if (a === null || b === null) {
    gcdResult.textContent = message;
  } else if (gcdResult.textContent === message) {
    gcdResult.textContent = "Ready to calculate.";
  }
  return { a, b };
}

function clearFibonacci() {
  fibonacciInput.value = "10";
  validateFibonacciInput();
  fibonacciResult.textContent = "Ready to calculate.";
  clearTelemetry(fibonacciResult);
}

function clearGcd() {
  gcdAInput.value = "84";
  gcdBInput.value = "30";
  validateGcdInputs();
  gcdResult.textContent = "Ready to calculate.";
  clearTelemetry(gcdResult);
}

let currentNtData = null;

function toSuperscript(num) {
  const map = {
    "0": "⁰", "1": "¹", "2": "²", "3": "³", "4": "⁴",
    "5": "⁵", "6": "⁶", "7": "⁷", "8": "⁸", "9": "⁹",
  };
  return String(num).split("").map((c) => map[c] || c).join("");
}

function formatNtSummaryText(data) {
  const n = data.n;
  const sigma = Number(data.divisorSum);
  const s = sigma - n;

  // Classifications
  const classifications = [];
  if (n === 1) {
    classifications.push("Unit");
  } else if (data.isPrime) {
    classifications.push("Prime");
  } else {
    classifications.push("Composite");
  }

  if (n === 1) {
    classifications.push("Aliquot sum: 0");
  } else if (s === n) {
    classifications.push(`Perfect (s(${n}) = ${n})`);
  } else if (s > n) {
    classifications.push(`Abundant (abundance +${s - n})`);
  } else {
    classifications.push(`Deficient (deficiency -${n - s})`);
  }

  if (data.mobius !== 0) {
    classifications.push("Square-free");
  } else {
    classifications.push("Not square-free (divisible by p²)");
  }

  // Factorization
  let factorStr = "1 (empty product)";
  let omega = 0;
  let bigOmega = 0;
  if (n > 1 && data.factors && data.factors.length > 0) {
    factorStr = data.factors
      .map((f) => (f.power > 1 ? `${f.prime}${toSuperscript(f.power)}` : `${f.prime}`))
      .join(" × ");
    omega = data.factors.length;
    bigOmega = data.factors.reduce((acc, f) => acc + f.power, 0);
  }

  // Totient
  const totientVal = Number(data.totient);
  const coprimePct = ((totientVal / n) * 100).toFixed(1);

  // Prime counting
  const piVal = Number(data.primePi);
  const piDensity = ((piVal / n) * 100).toFixed(1);
  const gaussEst = n > 1 ? Math.round(n / Math.log(n)) : 0;
  const piLine = n > 1
    ? `${data.primePi} (${piDensity}% prime density ≤ ${n} · PNT est. ~${gaussEst})`
    : `0 (no primes ≤ 1)`;

  // Möbius
  let mobiusDesc = `${data.mobius}`;
  if (data.mobius === 1) mobiusDesc += " (square-free, even parity of prime factors)";
  else if (data.mobius === -1) mobiusDesc += " (square-free, odd parity of prime factors)";
  else mobiusDesc += " (contains at least one square factor p²)";

  // Prime neighbors
  let neighborsLine;
  if (data.prevPrime !== null && data.nextPrime !== null) {
    const prev = Number(data.prevPrime);
    const next = Number(data.nextPrime);
    const gap = next - prev;
    neighborsLine = `${prev} ← ${n} → ${next} (prime gap = ${gap})`;
  } else {
    neighborsLine = `none ← ${n} → ${data.nextPrime} (no smaller prime exists)`;
  }

  // Divisors
  const divisorsStr = (data.divisors || []).join(", ");

  return [
    `Number Theory Explorer: n = ${n}`,
    `Classification: ${classifications.join(", ")}`,
    `Prime Factorization: ${factorStr} (ω = ${omega} distinct, Ω = ${bigOmega} total prime factors)`,
    `Euler's Totient φ(n): ${data.totient} (${coprimePct}% coprime density ≤ ${n})`,
    `Prime Counting π(n): ${piLine}`,
    `Möbius Function μ(n): ${mobiusDesc}`,
    `Divisor Structure: τ(${n}) = ${data.divisorCount}, σ(${n}) = ${data.divisorSum}, proper divisor sum s(${n}) = ${s >= 0 ? s : 0}`,
    `Prime Neighbors & Gap: ${neighborsLine}`,
    `All Positive Divisors (${(data.divisors || []).length}): ${divisorsStr}`,
  ].join("\n");
}

function validateNtExplorerInput() {
  const isValid = validateBoundedIntegerInput(
    ntExplorerInput,
    1,
    1000000,
    "Enter an integer from 1 to 1,000,000.",
    ntExplorerResult,
  );
  if (!isValid) {
    return null;
  }
  const n = Number(ntExplorerInput?.value?.trim());
  return Number.isSafeInteger(n) && n >= 1 && n <= 1000000 ? n : null;
}

function renderNtExplorerResult(data) {
  currentNtData = data;
  const n = data.n;
  const sigma = Number(data.divisorSum);
  const s = sigma - n;

  // Primality badge
  let primeBadge;
  if (n === 1) {
    primeBadge = { cls: "nt-badge--unit", text: "Unit (neither prime nor composite)" };
  } else if (data.isPrime) {
    primeBadge = { cls: "nt-badge--prime", text: "Prime number" };
  } else {
    primeBadge = { cls: "nt-badge--composite", text: "Composite number" };
  }

  // Aliquot badge
  let aliquotBadge;
  if (n === 1) {
    aliquotBadge = { cls: "nt-badge--unit", text: "Aliquot sum: 0" };
  } else if (s === n) {
    aliquotBadge = { cls: "nt-badge--perfect", text: `Perfect number (s(${n}) = ${n})` };
  } else if (s > n) {
    aliquotBadge = { cls: "nt-badge--abundant", text: `Abundant (abundance +${s - n})` };
  } else {
    aliquotBadge = { cls: "nt-badge--deficient", text: `Deficient (deficiency -${n - s})` };
  }

  // Square-free badge
  let sqBadge;
  if (data.mobius !== 0) {
    sqBadge = { cls: "nt-badge--squarefree", text: "Square-free (no repeated prime factors)" };
  } else {
    sqBadge = { cls: "nt-badge--deficient", text: "Not square-free (divisible by p²)" };
  }

  // Factorization
  let factorStr;
  let omega = 0;
  let bigOmega = 0;
  if (n === 1) {
    factorStr = "1 (empty product)";
  } else if (data.factors && data.factors.length > 0) {
    factorStr = data.factors
      .map((f) => (f.power > 1 ? `${f.prime}<sup>${f.power}</sup>` : `${f.prime}`))
      .join(" &times; ");
    omega = data.factors.length;
    bigOmega = data.factors.reduce((acc, f) => acc + f.power, 0);
  } else {
    factorStr = "no prime factors";
  }

  // Totient
  const totientVal = Number(data.totient);
  const coprimePct = ((totientVal / n) * 100).toFixed(1);

  // Prime Counting pi(n)
  const piVal = Number(data.primePi);
  const piDensity = ((piVal / n) * 100).toFixed(1);
  const gaussEst = n > 1 ? Math.round(n / Math.log(n)) : 0;
  const piDesc = n > 1
    ? `${piDensity}% prime density (&le; ${n}) &middot; PNT est. ~${gaussEst}`
    : `No primes &le; 1`;

  // Möbius
  let mobiusDesc;
  if (data.mobius === 1) {
    mobiusDesc = "1 (square-free, even parity of prime factors)";
  } else if (data.mobius === -1) {
    mobiusDesc = "-1 (square-free, odd parity of prime factors)";
  } else {
    mobiusDesc = "0 (contains at least one square factor p²)";
  }

  // Prime neighbors & gap
  let neighborsVal;
  let neighborsDesc;
  if (data.prevPrime !== null && data.nextPrime !== null) {
    const prev = Number(data.prevPrime);
    const next = Number(data.nextPrime);
    const gap = next - prev;
    neighborsVal = `${prev} &larr; <strong style="color: var(--lab-accent);">${n}</strong> &rarr; ${next}`;
    neighborsDesc = `Prime bracket (${prev}, ${next}) &middot; Prime gap = ${gap}`;
  } else {
    neighborsVal = `none &larr; <strong style="color: var(--lab-accent);">${n}</strong> &rarr; ${data.nextPrime}`;
    neighborsDesc = `No smaller prime exists (p &ge; 2) &middot; Next prime is ${data.nextPrime}`;
  }

  // Divisors list
  const divisorChips = (data.divisors || [])
    .map((d) => `<span class="nt-divisor-chip">${d}</span>`)
    .join("");

  ntExplorerResult.innerHTML = `
    <div class="nt-explorer-output">
      <div class="nt-badges-row">
        <span class="nt-badge ${primeBadge.cls}">${primeBadge.text}</span>
        <span class="nt-badge ${aliquotBadge.cls}">${aliquotBadge.text}</span>
        <span class="nt-badge ${sqBadge.cls}">${sqBadge.text}</span>
      </div>
      <div class="nt-grid">
        <div class="nt-card">
          <h3 class="nt-card-title">Prime Factorization</h3>
          <div class="nt-card-val">${factorStr}</div>
          <p class="nt-card-desc">&omega;(n) = ${omega} distinct, &Omega;(n) = ${bigOmega} total prime factors</p>
        </div>
        <div class="nt-card">
          <h3 class="nt-card-title">Euler's Totient &phi;(n)</h3>
          <div class="nt-card-val">${data.totient}</div>
          <p class="nt-card-desc">${coprimePct}% coprime density (&le; ${n})</p>
        </div>
        <div class="nt-card">
          <h3 class="nt-card-title">Prime Counting &pi;(n)</h3>
          <div class="nt-card-val">${data.primePi}</div>
          <p class="nt-card-desc">${piDesc}</p>
        </div>
        <div class="nt-card">
          <h3 class="nt-card-title">M&ouml;bius Function &mu;(n)</h3>
          <div class="nt-card-val">${data.mobius}</div>
          <p class="nt-card-desc">${mobiusDesc}</p>
        </div>
        <div class="nt-card">
          <h3 class="nt-card-title">Divisor Structure &tau;(n), &sigma;(n)</h3>
          <div class="nt-card-val">&tau; = ${data.divisorCount}, &sigma; = ${data.divisorSum}</div>
          <p class="nt-card-desc">Proper divisor sum s(n) = ${s >= 0 ? s : 0}</p>
        </div>
        <div class="nt-card">
          <h3 class="nt-card-title">Prime Neighbors &amp; Gap</h3>
          <div class="nt-card-val">${neighborsVal}</div>
          <p class="nt-card-desc">${neighborsDesc}</p>
        </div>
      </div>
      <div class="nt-divisors-wrapper">
        <div class="nt-card-title">All Positive Divisors of ${n} (&tau; = ${data.divisors.length})</div>
        <div class="nt-divisors-list">
          ${divisorChips}
        </div>
      </div>
    </div>
  `;
}

async function runNtExplorer(event, options = {}) {
  if (event) {
    event.preventDefault();
  }
  const n = validateNtExplorerInput();
  if (n === null) return;
  syncNtExplorerUrl(n, options.historyMode || "push");

  const button = ntExplorerForm?.querySelector("button[type='submit']");
  if (button) setBusy(button, true, "Exploring");
  ntExplorerResult.innerHTML = `<em>Analyzing arithmetic properties of ${n}...</em>`;

  const startedAt = performance.now();

  try {
    const [
      primeData,
      factorData,
      totientData,
      mobiusData,
      divisorCountData,
      divisorSumData,
      divisorsData,
      nextPrimeData,
      prevPrimeData,
      primePiData,
    ] = await Promise.all([
      fetchJson(`/v1/math/is-prime/${n}`),
      fetchJson(`/v1/math/factor/${n}`),
      fetchJson(`/v1/math/totient/${n}`),
      fetchJson(`/v1/math/mobius/${n}`),
      fetchJson(`/v1/math/divisor-count/${n}`),
      fetchJson(`/v1/math/divisor-sum/${n}`),
      fetchJson(`/v1/math/divisors/${n}`),
      fetchJson(`/v1/math/next-prime/${n}`),
      n > 2 ? fetchJson(`/v1/math/previous-prime/${n}`) : Promise.resolve(null),
      fetchJson(`/v1/math/prime-pi/${n}`),
    ]);

    renderNtExplorerResult({
      n,
      isPrime: primeData.prime,
      factors: factorData.factors || [],
      totient: totientData.value,
      mobius: mobiusData.value,
      divisorCount: divisorCountData.value,
      divisorSum: divisorSumData.value,
      divisors: divisorsData.divisors || [],
      nextPrime: nextPrimeData.value,
      prevPrime: prevPrimeData ? prevPrimeData.value : null,
      primePi: primePiData.value,
    });

    renderTelemetry(
      ntExplorerResult,
      "GET",
      `/api/v1/math/factor/${n}`,
      { status: 200, statusText: "OK" },
      performance.now() - startedAt,
      {},
    );
  } catch (error) {
    ntExplorerResult.textContent = error.message;
    renderTelemetry(
      ntExplorerResult,
      "GET",
      `/api/v1/math/factor/${n}`,
      null,
      performance.now() - startedAt,
    );
  } finally {
    if (button) setBusy(button, false, "Exploring");
  }
}

function clearNtExplorer(options = {}) {
  currentNtData = null;
  if (ntExplorerInput) {
    ntExplorerInput.value = "360";
  }
  validateNtExplorerInput();
  if (ntExplorerResult) {
    ntExplorerResult.textContent = "Ready to explore. Enter an integer from 1 to 1,000,000 or choose a preset above.";
    clearTelemetry(ntExplorerResult);
  }
  if (options.updateUrl !== false) {
    syncNtExplorerUrl(null, "push");
  }
}

function syncNtExplorerUrl(n, historyMode = "replace") {
  const url = new URL(window.location.href);
  if (n === null) {
    url.searchParams.delete("explore");
  } else {
    url.searchParams.set("explore", String(n));
  }
  url.hash = "";

  if (url.href !== window.location.href) {
    if (historyMode === "push") {
      window.history.pushState({}, "", url);
    } else {
      window.history.replaceState({}, "", url);
    }
  }
}

async function copyButtonText(button, text, successLabel) {
  if (!button || !text) return;
  const idleLabel = button.textContent;
  try {
    await copyText(text);
    button.textContent = successLabel;
    window.setTimeout(() => {
      button.textContent = idleLabel;
    }, 1400);
  } catch (error) {
    button.textContent = error.message;
    window.setTimeout(() => {
      button.textContent = idleLabel;
    }, 1800);
  }
}

function copyNtExplorerLink() {
  const n = validateNtExplorerInput();
  if (n === null) return;
  const url = new URL(window.location.href);
  url.searchParams.set("explore", String(n));
  url.hash = "";
  copyButtonText(copyNtLinkButton, url.href, "Link copied");
}

function copyNtExplorerResults() {
  if (currentNtData) {
    copyButtonText(copyNtResultsButton, formatNtSummaryText(currentNtData), "Results copied");
    return;
  }
  const output = ntExplorerResult?.querySelector(".nt-explorer-output");
  const fallbackText = output ? output.innerText : ntExplorerResult?.innerText;
  copyButtonText(copyNtResultsButton, fallbackText, "Results copied");
}

function initNtExplorerUrl() {
  const raw = new URL(window.location.href).searchParams.get("explore");
  if (!raw) return;
  if (!/^\d+$/.test(raw)) {
    syncNtExplorerUrl(null, "replace");
    return;
  }
  const n = Number(raw);
  if (!Number.isSafeInteger(n) || n < 1 || n > 1000000) {
    syncNtExplorerUrl(null, "replace");
    return;
  }
  ntExplorerInput.value = String(n);
  runNtExplorer(null, { historyMode: "replace" });
}

async function refreshCryptoHealth() {
  cryptoHealthBadge.textContent = "Checking";
  cryptoHealthBadge.className = "status-badge status-badge--idle";
  cryptoHealthMessage.textContent = "Contacting the API...";
  setBusy(refreshCryptoHealthButton, true, "Checking");

  try {
    const data = await fetchCryptoJson("/health");
    cryptoHealthBadge.textContent = data?.ok ? "Online" : "Unknown";
    cryptoHealthBadge.className = data?.ok
      ? "status-badge status-badge--ok"
      : "status-badge status-badge--idle";
    cryptoHealthMessage.textContent = data?.service
      ? `${data.service} responded successfully.`
      : "The service responded successfully.";
  } catch (error) {
    cryptoHealthBadge.textContent = "Offline";
    cryptoHealthBadge.className = "status-badge status-badge--error";
    cryptoHealthMessage.textContent = error.message;
  } finally {
    setBusy(refreshCryptoHealthButton, false, "Checking");
  }
}

function syncHmacForm() {
  const verifying = hmacOperation.value === "verify";
  hmacMacLabel.hidden = !verifying;
  hmacMac.hidden = !verifying;
  hmacMac.required = verifying;
  hmacForm.querySelector("button").textContent = verifying
    ? "Verify HMAC"
    : "Generate HMAC";
}

async function runHmac(event) {
  event.preventDefault();
  const button = hmacForm.querySelector("button");
  const username = hmacUsername.value.trim();
  const password = hmacPassword.value;
  const verifying = hmacOperation.value === "verify";
  const payload = {
    algorithm: hmacAlgorithm.value,
    key: hmacKey.value,
    data: hmacData.value,
  };

  if (verifying) {
    payload.mac = hmacMac.value;
  }

  hmacResult.textContent = verifying ? "Verifying..." : "Generating...";
  setBusy(button, true, verifying ? "Verifying" : "Generating");

  try {
    const data = await fetchCryptoJson(
      verifying ? "/v1/hmac/verify" : "/v1/hmac",
      operationOptions(username, password, payload),
      hmacResult,
      { authUser: username, body: payload },
    );
    hmacResult.textContent = verifying
      ? data.valid
        ? "Valid MAC"
        : "Invalid MAC"
      : data.mac;
  } catch (error) {
    hmacResult.textContent = error.message;
  } finally {
    hmacKey.value = "";
    hmacPassword.value = "";
    setBusy(button, false, verifying ? "Verifying" : "Generating");
  }
}

function clearHmac() {
  hmacOperation.value = "generate";
  hmacAlgorithm.value = "sha256";
  hmacKey.value = "";
  hmacData.value = "message";
  hmacMac.value = "";
  hmacUsername.value = "";
  hmacPassword.value = "";
  hmacResult.textContent = "Your MAC result will appear here.";
  clearTelemetry(hmacResult);
  syncHmacForm();
}

async function refreshHealth() {
  healthBadge.textContent = "Checking";
  healthBadge.className = "status-badge status-badge--idle";
  healthMessage.textContent = "Contacting the API...";
  setBusy(refreshHealthButton, true, "Checking");

  try {
    const data = await fetchJson("/health");
    healthBadge.textContent = data?.ok ? "Online" : "Unknown";
    healthBadge.className = data?.ok
      ? "status-badge status-badge--ok"
      : "status-badge status-badge--idle";
    healthMessage.textContent = data?.service
      ? `${data.service} responded successfully.`
      : "The service responded successfully.";
  } catch (error) {
    healthBadge.textContent = "Offline";
    healthBadge.className = "status-badge status-badge--error";
    healthMessage.textContent = error.message;
  } finally {
    setBusy(refreshHealthButton, false, "Checking");
  }
}

async function lookupCatalan(event) {
  event.preventDefault();

  const n = Number(catalanInput.value);
  if (!Number.isInteger(n) || n < 0 || n > 34) {
    catalanResult.textContent = "Enter an integer from 0 to 34.";
    return;
  }

  const button = catalanForm.querySelector("button");
  catalanResult.textContent = "Calculating...";
  setBusy(button, true, "Calculating");

  try {
    const data = await fetchJson(`/v1/math/catalan/${n}`, {}, catalanResult);
    catalanResult.innerHTML = `C<sub>${data.n}</sub> = <strong>${data.value}</strong>`;
  } catch (error) {
    catalanResult.textContent = error.message;
  } finally {
    setBusy(button, false, "Calculating");
  }
}

function renderInfo(data) {
  const fields = [
    ["Service", data.service],
    ["API", data.api ?? data.api_version],
    ["Version", data.version ?? data.app_version],
    ["Build profile", data.build_profile],
    ["Environment", data.environment],
    ["Endpoints", Array.isArray(data.endpoints) ? data.endpoints.join(", ") : data.endpoints],
  ];

  infoOutput.replaceChildren(...fields.map(([label, value]) => {
    const row = document.createElement("div");
    const name = document.createElement("dt");
    const result = document.createElement("dd");
    name.textContent = label;
    result.textContent = value ?? "Not provided";
    row.append(name, result);
    return row;
  }));
}

function renderCryptoInfo(data) {
  const fields = [
    ["Service", data.service],
    ["API", data.api],
    ["Version", data.version],
    ["Build profile", data.build_profile],
    ["Environment", data.environment],
    ["Endpoints", Array.isArray(data.endpoints) ? data.endpoints.join(", ") : data.endpoints],
  ];

  cryptoInfoOutput.replaceChildren(...fields.map(([label, value]) => {
    const row = document.createElement("div");
    const name = document.createElement("dt");
    const result = document.createElement("dd");
    name.textContent = label;
    result.textContent = value ?? "Not provided";
    row.append(name, result);
    return row;
  }));
}

async function refreshInfo() {
  infoOutput.replaceChildren();
  const statusRow = document.createElement("div");
  const statusName = document.createElement("dt");
  const statusValue = document.createElement("dd");
  statusName.textContent = "Status";
  statusValue.textContent = "Contacting the API...";
  statusRow.append(statusName, statusValue);
  infoOutput.append(statusRow);
  setBusy(refreshInfoButton, true, "Loading");

  try {
    renderInfo(await fetchJson("/v1/info"));
  } catch (error) {
    infoOutput.replaceChildren();
    const row = document.createElement("div");
    const name = document.createElement("dt");
    const result = document.createElement("dd");
    name.textContent = "Status";
    result.textContent = error.message;
    row.append(name, result);
    infoOutput.append(row);
  } finally {
    setBusy(refreshInfoButton, false, "Loading");
  }
}

async function refreshCryptoInfo() {
  cryptoInfoOutput.replaceChildren();
  const statusRow = document.createElement("div");
  const statusName = document.createElement("dt");
  const statusValue = document.createElement("dd");
  statusName.textContent = "Status";
  statusValue.textContent = "Contacting the API...";
  statusRow.append(statusName, statusValue);
  cryptoInfoOutput.append(statusRow);
  setBusy(refreshCryptoInfoButton, true, "Loading");

  try {
    renderCryptoInfo(await fetchCryptoJson("/v1/info"));
  } catch (error) {
    cryptoInfoOutput.replaceChildren();
    const row = document.createElement("div");
    const name = document.createElement("dt");
    const result = document.createElement("dd");
    name.textContent = "Status";
    result.textContent = error.message;
    row.append(name, result);
    cryptoInfoOutput.append(row);
  } finally {
    setBusy(refreshCryptoInfoButton, false, "Loading");
  }
}

async function loadSnapshot(event) {
  event.preventDefault();

  const username = snapshotUsername.value.trim();
  const password = snapshotPassword.value;

  if (!username || !password) {
    snapshotOutput.textContent = "Enter both username and password.";
    return;
  }

  const button = snapshotForm.querySelector("button[type='submit']");
  snapshotOutput.textContent = "Loading snapshot...";
  setBusy(button, true, "Loading");

  try {
    const data = await fetchJson("/v1/snapshot", {
      headers: {
        Authorization: `Basic ${btoa(`${username}:${password}`)}`,
      },
    });
    snapshotOutput.textContent = JSON.stringify(data, null, 2);
  } catch (error) {
    snapshotOutput.textContent = error.message;
  } finally {
    snapshotPassword.value = "";
    setBusy(button, false, "Loading");
  }
}

function clearSnapshot() {
  snapshotUsername.value = "";
  snapshotPassword.value = "";
  snapshotOutput.textContent =
    "Credentials are sent only with this request and are not stored by this page.";
}

function initLorenzSimulation() {
  const canvas = document.querySelector("#lorenz-canvas");
  if (!canvas) return;

  const context = canvas.getContext("2d");
  const toggleButton = document.querySelector("#lorenz-toggle-btn");
  const resetButton = document.querySelector("#lorenz-reset-btn");
  const stepCounter = document.querySelector("#lorenz-step-counter");
  if (!context || !toggleButton || !resetButton || !stepCounter) return;

  const sigma = 10;
  const rho = 28;
  const beta = 8 / 3;
  const dt = 0.008;
  const stepsPerFrame = 7;
  let x = 0.1;
  let y = 0;
  let z = 0;
  let running = true;
  let totalSteps = 0;
  let yaw = 0.4;
  let pitch = -0.3;
  let dragging = false;
  let lastPointerX = 0;
  let lastPointerY = 0;

  function derivatives(cx, cy, cz) {
    return [
      sigma * (cy - cx),
      cx * (rho - cz) - cy,
      cx * cy - beta * cz,
    ];
  }

  function step() {
    const [dx1, dy1, dz1] = derivatives(x, y, z);
    const [dx2, dy2, dz2] = derivatives(
      x + 0.5 * dt * dx1,
      y + 0.5 * dt * dy1,
      z + 0.5 * dt * dz1,
    );
    const [dx3, dy3, dz3] = derivatives(
      x + 0.5 * dt * dx2,
      y + 0.5 * dt * dy2,
      z + 0.5 * dt * dz2,
    );
    const [dx4, dy4, dz4] = derivatives(
      x + dt * dx3,
      y + dt * dy3,
      z + dt * dz3,
    );
    x += (dt / 6) * (dx1 + 2 * dx2 + 2 * dx3 + dx4);
    y += (dt / 6) * (dy1 + 2 * dy2 + 2 * dy3 + dy4);
    z += (dt / 6) * (dz1 + 2 * dz2 + 2 * dz3 + dz4);
  }

  function project(cx, cy, cz) {
    const centeredZ = cz - 25;
    const cosYaw = Math.cos(yaw);
    const sinYaw = Math.sin(yaw);
    const rotatedX = cx * cosYaw - centeredZ * sinYaw;
    const rotatedZ = cx * sinYaw + centeredZ * cosYaw;
    const cosPitch = Math.cos(pitch);
    const sinPitch = Math.sin(pitch);
    const rotatedY = cy * cosPitch - rotatedZ * sinPitch;
    const depth = cy * sinPitch + rotatedZ * cosPitch;
    const perspective = 380 / (95 + depth);

    return [
      canvas.width / 2 + rotatedX * perspective * 2.2,
      canvas.height / 2 + rotatedY * perspective * 2.2,
    ];
  }

  function reset() {
    x = 0.1;
    y = 0;
    z = 0;
    totalSteps = 0;
    context.fillStyle = "#0a0a0c";
    context.fillRect(0, 0, canvas.width, canvas.height);
    stepCounter.textContent = "Steps: 0";
  }

  function clearTrail(amount = 0.04) {
    context.fillStyle = `rgba(10, 10, 12, ${amount})`;
    context.fillRect(0, 0, canvas.width, canvas.height);
  }

  function render() {
    if (!running) return;
    if (!dragging) yaw += 0.0015;
    clearTrail();

    for (let index = 0; index < stepsPerFrame; index += 1) {
      const [previousX, previousY] = project(x, y, z);
      step();
      const [nextX, nextY] = project(x, y, z);
      totalSteps += 1;
      context.strokeStyle = `hsla(${140 + Math.min(100, Math.floor(z * 2.2))}, 85%, 60%, 0.85)`;
      context.lineWidth = 1.2;
      context.beginPath();
      context.moveTo(previousX, previousY);
      context.lineTo(nextX, nextY);
      context.stroke();
    }

    if (totalSteps % 30 === 0) {
      stepCounter.textContent = `Steps: ${totalSteps.toLocaleString()}`;
    }
    requestAnimationFrame(render);
  }

  canvas.style.cursor = "grab";
  canvas.addEventListener("pointerdown", (event) => {
    dragging = true;
    canvas.setPointerCapture(event.pointerId);
    canvas.style.cursor = "grabbing";
    lastPointerX = event.clientX;
    lastPointerY = event.clientY;
  });

  canvas.addEventListener("pointermove", (event) => {
    if (!dragging) return;
    const deltaX = event.clientX - lastPointerX;
    const deltaY = event.clientY - lastPointerY;
    lastPointerX = event.clientX;
    lastPointerY = event.clientY;
    yaw += deltaX * 0.01;
    pitch = Math.max(-1.4, Math.min(1.4, pitch + deltaY * 0.01));
    clearTrail(0.15);
  });

  function stopDragging(event) {
    if (!dragging) return;
    dragging = false;
    canvas.releasePointerCapture(event.pointerId);
    canvas.style.cursor = "grab";
  }

  canvas.addEventListener("pointerup", stopDragging);
  canvas.addEventListener("pointercancel", stopDragging);

  toggleButton.addEventListener("click", () => {
    running = !running;
    toggleButton.textContent = running ? "Pause" : "Resume";
    if (running) render();
  });
  resetButton.addEventListener("click", reset);
  reset();
  render();
}

function initLabFilters() {
  const filterButtons = document.querySelectorAll(".lab-filter-btn");
  const cards = document.querySelectorAll("[data-lab-category]");

  if (!filterButtons.length || !cards.length) return;

  filterButtons.forEach((button) => {
    button.addEventListener("click", () => {
      const targetCategory = button.dataset.category;

      filterButtons.forEach((filterButton) => {
        const isActive = filterButton === button;
        filterButton.classList.toggle("lab-button--secondary", !isActive);
        filterButton.setAttribute("aria-pressed", String(isActive));
      });

      cards.forEach((card) => {
        const categories = (card.dataset.labCategory || "").split(/\s+/);
        card.hidden =
          targetCategory !== "all" &&
          !categories.includes(targetCategory);
      });
    });
  });
}

async function runSqrtmod(event) {
  event.preventDefault();
  const a = Number(sqrtmodA.value);
  const p = Number(sqrtmodP.value);
  if (!Number.isSafeInteger(a) || !Number.isSafeInteger(p) || p < 3 || p % 2 === 0) {
    sqrtmodResult.textContent = "Enter integer a and an odd prime modulus p ≥ 3.";
    return;
  }
  const button = sqrtmodForm.querySelector("button[type='submit']");
  sqrtmodResult.textContent = "Calculating roots...";
  setBusy(button, true, "Calculating");
  try {
    const data = await fetchCryptoJson(`/v1/math/sqrtmod?a=${encodeURIComponent(a)}&p=${encodeURIComponent(p)}`, {}, sqrtmodResult);
    if (!data.roots || data.roots.length === 0) {
      sqrtmodResult.innerHTML = `No roots exist for ${data.a} mod ${data.p} (quadratic non-residue).`;
    } else {
      sqrtmodResult.innerHTML = `&radic;${data.a} mod ${data.p} = <strong>[&plusmn;${data.roots.join(", ")}]</strong>`;
    }
  } catch (error) {
    sqrtmodResult.textContent = error.message;
  } finally {
    setBusy(button, false, "Calculating");
  }
}

function clearSqrtmod() {
  sqrtmodA.value = "10";
  sqrtmodP.value = "13";
  sqrtmodResult.textContent = "Enter a and odd prime p.";
  clearTelemetry(sqrtmodResult);
}

async function runLegendre(event) {
  event.preventDefault();
  const a = Number(legendreA.value);
  const p = Number(legendreP.value);
  if (!Number.isSafeInteger(a) || !Number.isSafeInteger(p) || p < 3 || p % 2 === 0) {
    legendreResult.textContent = "Enter integer a and an odd prime modulus p ≥ 3.";
    return;
  }
  const button = legendreForm.querySelector("button[type='submit']");
  legendreResult.textContent = "Computing (a/p)...";
  setBusy(button, true, "Computing");
  try {
    const data = await fetchCryptoJson(`/v1/math/legendre?a=${encodeURIComponent(a)}&p=${encodeURIComponent(p)}`, {}, legendreResult);
    const desc = data.value === 1 ? "Quadratic residue" : data.value === -1 ? "Quadratic non-residue" : "Multiple of p";
    legendreResult.innerHTML = `(${data.a}/${data.p}) = <strong>${data.value}</strong> (${desc})`;
  } catch (error) {
    legendreResult.textContent = error.message;
  } finally {
    setBusy(button, false, "Computing");
  }
}

function clearLegendre() {
  legendreA.value = "10";
  legendreP.value = "13";
  legendreResult.textContent = "Enter a and odd prime p.";
  clearTelemetry(legendreResult);
}

async function runEcmul(event) {
  event.preventDefault();
  const curve = ecmulCurve.value;
  const k = Number(ecmulK.value);
  if (!Number.isSafeInteger(k) || k < 0) {
    ecmulResult.textContent = "Scalar multiplier k must be a non-negative integer.";
    return;
  }
  const button = ecmulForm.querySelector("button[type='submit']");
  ecmulResult.textContent = "Multiplying k · G...";
  setBusy(button, true, "Multiplying");
  try {
    const data = await fetchCryptoJson("/v1/math/ecmul", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ curve, k }),
    }, ecmulResult);
    const ptStr = data.result ? `(${data.result[0]}, ${data.result[1]})` : "&infin; (Point at Infinity)";
    ecmulResult.innerHTML = `${data.k} &middot; G = <strong>${ptStr}</strong> on <em>${escapeHtml(data.curve)}</em> ${data.result_on_curve ? "(on curve &check;)" : ""}`;
  } catch (error) {
    ecmulResult.textContent = error.message;
  } finally {
    setBusy(button, false, "Multiplying");
  }
}

function clearEcmul() {
  ecmulCurve.value = "toy193";
  ecmulK.value = "7";
  ecmulResult.textContent = "Select curve and scalar k.";
  clearTelemetry(ecmulResult);
}

function syncEcaddCurve() {
  if (ecaddCurve.value === "toy97") {
    ecaddX1.value = "3";
    ecaddY1.value = "6";
    ecaddX2.value = "3";
    ecaddY2.value = "6";
  } else {
    // toy193
    ecaddX1.value = "1";
    ecaddY1.value = "59";
    ecaddX2.value = "1";
    ecaddY2.value = "59";
  }
}

async function runEcadd(event) {
  event.preventDefault();
  const curve = ecaddCurve.value;
  const x1 = Number(ecaddX1.value);
  const y1 = Number(ecaddY1.value);
  const x2 = Number(ecaddX2.value);
  const y2 = Number(ecaddY2.value);

  if (!Number.isSafeInteger(x1) || !Number.isSafeInteger(y1) || !Number.isSafeInteger(x2) || !Number.isSafeInteger(y2)) {
    ecaddResult.textContent = "Coordinates must be valid integers.";
    return;
  }

  const button = ecaddForm.querySelector("button[type='submit']");
  ecaddResult.textContent = "Adding points...";
  setBusy(button, true, "Adding");

  try {
    const data = await fetchCryptoJson("/v1/math/ecadd", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ curve, x1, y1, x2, y2 }),
    }, ecaddResult);

    const pt1Str = `(${data.p1[0]}, ${data.p1[1]})`;
    const pt2Str = `(${data.p2[0]}, ${data.p2[1]})`;
    const resStr = data.result
      ? `(${data.result[0]}, ${data.result[1]})`
      : "&infin; (Point at Infinity &Omicron;)";
    const onCurveStr = data.result_on_curve !== undefined
      ? (data.result_on_curve ? " <span style='color: var(--lab-success); font-weight: 600;'>(on curve &check;)</span>" : " <span style='color: var(--lab-danger); font-weight: 600;'>(off curve &cross;)</span>")
      : "";

    ecaddResult.innerHTML = `${pt1Str} + ${pt2Str} = <strong>${resStr}</strong> on <em>${escapeHtml(data.curve)}</em>${onCurveStr}`;
  } catch (error) {
    ecaddResult.textContent = error.message;
  } finally {
    setBusy(button, false, "Adding");
  }
}

function clearEcadd() {
  ecaddCurve.value = "toy193";
  syncEcaddCurve();
  ecaddResult.textContent = "Select curve and coordinates for P₁ and P₂.";
  clearTelemetry(ecaddResult);
}

async function runCrt(event) {
  event.preventDefault();
  const rRaw = crtRemainders.value.split(",").map((s) => Number(s.trim()));
  const mRaw = crtModuli.value.split(",").map((s) => Number(s.trim()));
  if (rRaw.some(isNaN) || mRaw.some(isNaN) || rRaw.length !== mRaw.length || rRaw.length === 0) {
    crtResult.textContent = "Enter equal counts of comma-separated integers for remainders and moduli.";
    return;
  }
  const button = crtForm.querySelector("button[type='submit']");
  crtResult.textContent = "Solving congruences...";
  setBusy(button, true, "Solving");
  try {
    const data = await fetchCryptoJson("/v1/math/crt", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ remainders: rRaw, moduli: mRaw }),
    }, crtResult);
    crtResult.innerHTML = `Solution: x &equiv; <strong>${data.x}</strong> (mod ${data.modulus})`;
  } catch (error) {
    crtResult.textContent = error.message;
  } finally {
    setBusy(button, false, "Solving");
  }
}

function clearCrt() {
  crtRemainders.value = "2, 3, 2";
  crtModuli.value = "3, 5, 7";
  crtResult.textContent = "Enter comma-separated r and m.";
  clearTelemetry(crtResult);
}

async function runCf(event) {
  event.preventDefault();
  const num = Number(cfNum.value);
  const den = Number(cfDen.value);

  if (!Number.isSafeInteger(num) || num < 0) {
    cfResult.textContent = "Numerator must be a non-negative integer.";
    return;
  }
  if (!Number.isSafeInteger(den) || den < 1) {
    cfResult.textContent = "Denominator must be a positive integer (den ≥ 1).";
    return;
  }

  const button = cfForm.querySelector("button[type='submit']");
  cfResult.textContent = "Expanding continued fraction...";
  setBusy(button, true, "Expanding");

  try {
    const data = await fetchCryptoJson("/v1/math/cf", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ num, den }),
    }, cfResult);

    const cfNotation = data.cf.length === 1
      ? `[${data.cf[0]}]`
      : `[${data.cf[0]}; ${data.cf.slice(1).join(", ")}]`;

    const convList = data.convergents
      .map(([p, q]) => {
        const dec = (p / q).toFixed(6).replace(/0+$/, "").replace(/\.$/, "");
        return `<strong>${p}/${q}</strong> &approx; ${dec}`;
      })
      .join(" &rarr; ");

    cfResult.innerHTML = `
      <div>
        ${data.num} / ${data.den} = <strong style="color: var(--lab-accent); font-family: ui-monospace, SFMono-Regular, monospace; font-size: 1.05rem;">${cfNotation}</strong>
      </div>
      <div style="margin-top: 6px; font-size: 0.88rem; color: var(--lab-muted);">
        Convergents (${data.convergents.length}): ${convList}
      </div>
    `;
  } catch (error) {
    cfResult.textContent = error.message;
  } finally {
    setBusy(button, false, "Expanding");
  }
}

function clearCf() {
  cfNum.value = "355";
  cfDen.value = "113";
  cfResult.textContent = "Enter numerator and denominator.";
  clearTelemetry(cfResult);
}

async function runCryptoFactor(event) {
  event.preventDefault();
  const nRaw = cryptoFactorN.value.trim();
  if (!/^[1-9]\d*$/.test(nRaw)) {
    cryptoFactorResult.textContent = "Enter a valid positive integer n ≥ 1.";
    return;
  }
  const button = cryptoFactorForm.querySelector("button[type='submit']");
  cryptoFactorResult.textContent = "Factoring integer...";
  setBusy(button, true, "Factoring");
  try {
    const data = await fetchCryptoJson(`/v1/math/factor?n=${encodeURIComponent(nRaw)}`, {}, cryptoFactorResult);
    const status = data.is_prime ? "Prime" : (data.n === 1 ? "Unit" : "Composite");
    cryptoFactorResult.innerHTML = `<strong>${data.n}</strong> = <code>${escapeHtml(data.expression)}</code> (${status})`;
  } catch (error) {
    cryptoFactorResult.textContent = error.message;
  } finally {
    setBusy(button, false, "Factoring");
  }
}

function clearCryptoFactor() {
  cryptoFactorN.value = "104729";
  cryptoFactorResult.textContent = "Enter integer n (up to 2⁶³ - 1).";
  clearTelemetry(cryptoFactorResult);
}

async function runCryptoFermat(event) {
  event.preventDefault();
  const nRaw = cryptoFermatN.value.trim();
  let nBig;
  try {
    nBig = BigInt(nRaw);
  } catch {
    cryptoFermatResult.textContent = "Enter a valid integer n ≥ 3.";
    return;
  }
  if (nBig < 3n) {
    cryptoFermatResult.textContent = "Modulus n must be an odd integer ≥ 3.";
    return;
  }
  if (nBig % 2n === 0n) {
    cryptoFermatResult.textContent = "Fermat's method requires an odd composite integer (n is even).";
    return;
  }

  const button = cryptoFermatForm.querySelector("button[type='submit']");
  cryptoFermatResult.textContent = "Factoring via difference of squares...";
  setBusy(button, true, "Factoring");
  try {
    const data = await fetchCryptoJson(
      `/v1/math/fermat?n=${encodeURIComponent(nRaw)}`,
      {},
      cryptoFermatResult
    );
    if (data.found) {
      cryptoFermatResult.innerHTML = `<strong>${data.n.toLocaleString()}</strong> = <code>${data.p.toLocaleString()} × ${data.q.toLocaleString()}</code><br><span class="lab-muted">x = ${data.x.toLocaleString()}, y = ${data.y.toLocaleString()} (x² - y² = ${data.x}² - ${data.y}²), ${data.steps_count} ${data.steps_count === 1 ? "step" : "steps"} in ${data.elapsed_us.toLocaleString()} µs</span>`;
    } else {
      cryptoFermatResult.innerHTML = `<strong>${data.n.toLocaleString()}</strong>: No non-trivial factors found (${escapeHtml(data.reason)}).<br><span class="lab-muted">Initial x = ${data.initial_x.toLocaleString()}, evaluated ${data.steps_count} ${data.steps_count === 1 ? "step" : "steps"} in ${data.elapsed_us.toLocaleString()} µs</span>`;
    }
  } catch (error) {
    cryptoFermatResult.textContent = error.message;
  } finally {
    setBusy(button, false, "Factoring");
  }
}

function clearCryptoFermat() {
  cryptoFermatN.value = "5959";
  cryptoFermatResult.innerHTML = `Enter an odd composite integer n &ge; 3. For visual step streaming, visit <a href="/chamber.html" style="color: var(--lab-accent); font-weight: 600;">The Chamber of Primes &rsaquo;</a>`;
  clearTelemetry(cryptoFermatResult);
}

function syncMersenneForm() {
  const action = cryptoMersenneAction?.value || "test";
  if (cryptoMersenneTestGroup) cryptoMersenneTestGroup.style.display = action === "test" ? "block" : "none";
  if (cryptoMersenneSeqGroup) cryptoMersenneSeqGroup.style.display = action === "sequence" ? "block" : "none";
  if (submitCryptoMersenne) {
    submitCryptoMersenne.textContent = action === "test" ? "Test via Lucas–Lehmer" : "Enumerate sequence";
  }
}

function renderLucasLehmerTrace(p, isPrime, pIsPrime) {
  if (p === 2) {
    return `<div style="margin-top: 0.5rem; padding: 0.5rem; background: rgba(0,0,0,0.03); border-radius: 4px; font-size: 0.85rem;">` +
      `<strong>Lucas–Lehmer sequence:</strong><br><code>s₀ = 4 ≡ 1 mod 3</code> (M₂ = 3 is prime by definition).</div>`;
  }
  if (!pIsPrime) {
    return `<div style="margin-top: 0.5rem; padding: 0.5rem; background: rgba(0,0,0,0.03); border-radius: 4px; font-size: 0.85rem;">` +
      `<span class="lab-muted">Lucas–Lehmer test skipped: exponent p = ${p} is composite (2<sup>${p}</sup> &minus; 1 cannot be prime).</span></div>`;
  }
  if (p > 500) {
    return `<div style="margin-top: 0.5rem; padding: 0.5rem; background: rgba(0,0,0,0.03); border-radius: 4px; font-size: 0.85rem;">` +
      `<span class="lab-muted">Lucas–Lehmer sequence for p = ${p} evaluated (${p - 2} iterations of s<sub>i</sub> = (s<sub>i-1</sub>² &minus; 2) mod M<sub>${p}</sub>). Final residue s<sub>${p - 2}</sub> ${isPrime ? "≡ 0" : "≠ 0"} mod M<sub>${p}</sub>.</span></div>`;
  }

  const pBig = BigInt(p);
  const mp = (1n << pBig) - 1n;
  let s = 4n;
  const total = p - 2;
  const rows = [];
  rows.push(`<div><code>s₀ = 4</code></div>`);

  for (let i = 1; i <= total; i++) {
    const prev = s;
    s = (s * s - 2n) % mp;
    if (total <= 10 || i <= 4 || i >= total - 1) {
      const badge = (i === total)
        ? (s === 0n ? ` <span style="color: #2ea043; font-weight: bold;">(≡ 0 ✓ PRIME)</span>` : ` <span style="color: #f85149; font-weight: bold;">(≠ 0 ✗ COMPOSITE)</span>`)
        : "";
      const prevStr = prev.toString();
      const prevDisplay = prevStr.length > 25 ? `${prevStr.slice(0, 12)}…${prevStr.slice(-8)}` : prevStr;
      const sStr = s.toString();
      const sDisplay = sStr.length > 35 ? `${sStr.slice(0, 16)}…${sStr.slice(-12)}` : sStr;
      rows.push(`<div><code>s<sub>${i}</sub> = (${prevDisplay}² &minus; 2) mod M<sub>${p}</sub> = <strong>${sDisplay}</strong></code>${badge}</div>`);
    } else if (i === 5) {
      rows.push(`<div style="color: var(--lab-muted); padding: 0.2rem 0;"><em>… (${total - 6} iterations omitted for brevity) …</em></div>`);
    }
  }

  return `<div style="margin-top: 0.65rem; border-top: 1px solid var(--lab-border); padding-top: 0.5rem;">` +
    `<strong style="font-size: 0.85rem;">Lucas–Lehmer Recurrence Trace (s<sub>i</sub> &equiv; s<sub>i&minus;1</sub>&sup2; &minus; 2 mod M<sub>${p}</sub>):</strong>` +
    `<div style="margin-top: 0.35rem; max-height: 200px; overflow-y: auto; font-family: var(--font-mono, monospace); font-size: 0.82rem; line-height: 1.6; background: rgba(0, 0, 0, 0.04); border-radius: 4px; padding: 0.5rem 0.65rem;">` +
    rows.join("") +
    `</div></div>`;
}

async function runCryptoMersenne(event) {
  event?.preventDefault();
  const action = cryptoMersenneAction?.value || "test";
  const button = submitCryptoMersenne || cryptoMersenneForm.querySelector("button[type='submit']");

  if (action === "test") {
    const pRaw = cryptoMersenneP.value.trim();
    const p = parseInt(pRaw, 10);
    if (isNaN(p) || p < 2 || p > 5000) {
      cryptoMersenneResult.textContent = "Please enter an integer exponent p between 2 and 5000.";
      return;
    }

    cryptoMersenneResult.textContent = `Testing Mersenne number M_${p} = 2^${p} - 1 via Lucas–Lehmer test...`;
    setBusy(button, true, "Testing");
    try {
      const data = await fetchCryptoJson(
        `/v1/math/mersenne?p=${encodeURIComponent(p)}`,
        {},
        cryptoMersenneResult
      );
      const traceHtml = renderLucasLehmerTrace(data.p, data.is_prime, data.p_is_prime);
      if (data.is_prime) {
        cryptoMersenneResult.innerHTML = `<strong>M<sub>${data.p}</sub> = 2<sup>${data.p}</sup> &minus; 1 is PRIME!</strong><br>` +
          `<code>${data.mp}</code><br>` +
          `<span class="lab-muted">${data.digits.toLocaleString()} decimal digits (${data.bits} bits).</span><br>` +
          `<span style="color: var(--lab-accent); font-weight: 600;">Euclid–Euler even perfect number 2<sup>${data.p - 1}</sup>(2<sup>${data.p}</sup> &minus; 1):</span><br>` +
          `<code>${data.perfect_number}</code>` +
          traceHtml;
      } else {
        const reason = !data.p_is_prime ? `exponent ${data.p} is composite` : `failed Lucas–Lehmer primality test (s_${data.p - 2} ≠ 0 mod M_${data.p})`;
        cryptoMersenneResult.innerHTML = `<strong>M<sub>${data.p}</sub> = 2<sup>${data.p}</sup> &minus; 1 is COMPOSITE</strong> (${reason}).<br>` +
          `<code>${data.mp}</code><br>` +
          `<span class="lab-muted">${data.digits.toLocaleString()} decimal digits (${data.bits} bits). No even perfect number corresponds to this exponent.</span>` +
          traceHtml;
      }
    } catch (error) {
      cryptoMersenneResult.textContent = error.message;
    } finally {
      setBusy(button, false, "Testing");
    }
  } else {
    // Sequence mode
    const limitRaw = cryptoMersenneLimit?.value.trim() || "127";
    const limit = parseInt(limitRaw, 10);
    if (isNaN(limit) || limit < 2 || limit > 5000) {
      cryptoMersenneResult.textContent = "Please enter an upper bound limit between 2 and 5000.";
      return;
    }

    cryptoMersenneResult.textContent = `Finding Mersenne prime exponents for p ≤ ${limit}...`;
    setBusy(button, true, "Enumerating");
    try {
      const data = await fetchCryptoJson(
        `/v1/math/mersenne?limit=${encodeURIComponent(limit)}`,
        {},
        cryptoMersenneResult
      );
      const primes = data.primes || [];
      let html = `<strong>Found ${primes.length} Mersenne prime ${primes.length === 1 ? "exponent" : "exponents"} for <em>p</em> &le; ${data.limit}:</strong><br>`;
      html += `<div style="margin-top: 0.5rem; display: flex; flex-wrap: wrap; gap: 0.4rem;">`;
      primes.forEach(p => {
        html += `<button type="button" class="lab-button lab-button--secondary lab-button--compact mersenne-chip" data-p="${p}" title="Click to test M_${p}" style="font-weight: 600; padding: 0.2rem 0.5rem; cursor: pointer;">p = ${p}</button>`;
      });
      html += `</div>`;
      html += `<p class="lab-muted" style="margin-top: 0.5rem; font-size: 0.85rem;">Click any exponent pill to inspect its full decimal expansion and Euclid–Euler perfect number.</p>`;
      cryptoMersenneResult.innerHTML = html;

      // Attach click listeners to chips to switch to test mode and run test immediately
      cryptoMersenneResult.querySelectorAll(".mersenne-chip").forEach(chip => {
        chip.addEventListener("click", () => {
          const pVal = chip.getAttribute("data-p");
          if (cryptoMersenneAction) cryptoMersenneAction.value = "test";
          syncMersenneForm();
          if (cryptoMersenneP) cryptoMersenneP.value = pVal;
          runCryptoMersenne();
        });
      });
    } catch (error) {
      cryptoMersenneResult.textContent = error.message;
    } finally {
      setBusy(button, false, "Enumerating");
    }
  }
}

function clearCryptoMersenne() {
  if (cryptoMersenneAction) cryptoMersenneAction.value = "test";
  syncMersenneForm();
  if (cryptoMersenneP) cryptoMersenneP.value = "31";
  if (cryptoMersenneLimit) cryptoMersenneLimit.value = "127";
  cryptoMersenneResult.textContent = "Select an operation and configure parameters.";
  clearTelemetry(cryptoMersenneResult);
}

async function runCryptoPerfect(event) {
  event.preventDefault();
  const nRaw = cryptoPerfectN.value.trim();
  const pRaw = cryptoPerfectP.value.trim();

  if (!nRaw && !pRaw) {
    cryptoPerfectResult.textContent = "Please enter either an integer n (to test if n is perfect) or prime exponent p (to generate a perfect number).";
    return;
  }

  const queryParams = new URLSearchParams();
  if (nRaw) queryParams.set("n", nRaw);
  if (pRaw) queryParams.set("p", pRaw);

  const button = cryptoPerfectForm.querySelector("button[type='submit']");
  cryptoPerfectResult.textContent = "Evaluating perfect number properties...";
  setBusy(button, true, "Evaluating");
  try {
    const data = await fetchCryptoJson(
      `/v1/math/perfect?${queryParams.toString()}`,
      {},
      cryptoPerfectResult
    );
    let html = "";
    if (data.n !== undefined && data.n !== null) {
      const isPerf = data.is_perfect;
      const sigmaVal = data.sigma;
      html += `<strong>n = ${data.n.toLocaleString()}</strong>: ${isPerf ? '<span style="color:#2ea043; font-weight:bold;">PERFECT NUMBER</span>' : '<span style="color:#f85149; font-weight:bold;">NOT PERFECT</span>'}<br>` +
        `<span class="lab-muted">Sum of all divisors &sigma;(${data.n}) = ${sigmaVal !== undefined ? sigmaVal.toLocaleString() : "N/A"} (target: 2n = ${(2 * data.n).toLocaleString()})</span><br>`;
    }
    if (data.p !== undefined && data.p !== null) {
      if (html) html += "<hr style='margin:0.5rem 0; border:0; border-top:1px solid var(--lab-border);'>";
      html += `<strong>Even perfect number for exponent p = ${data.p}:</strong><br>` +
        `<code>${data.perfect_number}</code>`;
    }
    cryptoPerfectResult.innerHTML = html;
  } catch (error) {
    cryptoPerfectResult.textContent = error.message;
  } finally {
    setBusy(button, false, "Evaluating");
  }
}

function clearCryptoPerfect() {
  cryptoPerfectN.value = "";
  cryptoPerfectP.value = "";
  cryptoPerfectResult.innerHTML = "Enter n to test if &sigma;(n) = 2n, or p to generate 2<sup>p&minus;1</sup>(2<sup>p</sup> &minus; 1).";
  clearTelemetry(cryptoPerfectResult);
}

async function runCryptoPm1(event) {
  if (event) event.preventDefault();
  const nRaw = cryptoPm1N.value.trim();
  const b1Raw = cryptoPm1B1.value.trim();
  const b2Raw = cryptoPm1B2.value.trim();

  if (!/^[1-9]\d*$/.test(nRaw)) {
    cryptoPm1Result.textContent = "Enter a valid integer n ≥ 3.";
    return;
  }
  const nVal = BigInt(nRaw);
  if (nVal < 3n) {
    cryptoPm1Result.textContent = "Integer n must be composite and ≥ 3.";
    return;
  }

  const queryParams = new URLSearchParams({ n: nRaw });
  if (b1Raw && /^[1-9]\d*$/.test(b1Raw)) queryParams.set("b1", b1Raw);
  if (b2Raw && /^[1-9]\d*$/.test(b2Raw)) queryParams.set("b2", b2Raw);

  const button = cryptoPm1Form.querySelector("button[type='submit']");
  cryptoPm1Result.textContent = "Factoring via Pollard's p - 1...";
  setBusy(button, true, "Factoring");
  try {
    const data = await fetchCryptoJson(
      `/v1/math/pm1?${queryParams.toString()}`,
      {},
      cryptoPm1Result
    );
    if (data.success && data.factor) {
      const stageLabel = data.stage === 1 ? "Stage 1" : data.stage === 2 ? "Stage 2" : "Initial GCD";
      let html = `<strong>${data.n.toLocaleString()}</strong> = <code>${data.factor.toLocaleString()} &times; ${data.cofactor.toLocaleString()}</code><br>` +
        `<span class="lab-muted">Found in <strong>${stageLabel}</strong> (B1 = ${data.b1.toLocaleString()}, B2 = ${data.b2.toLocaleString()}) &bull; ${data.steps} ${data.steps === 1 ? "step" : "steps"} in ${data.elapsed_us.toLocaleString()} &mu;s</span>`;
      if (data.p_minus_1_expression) {
        html += `<br><span class="lab-muted">Smoothness: p &minus; 1 = ${data.p_minus_1.toLocaleString()} = <code>${escapeHtml(data.p_minus_1_expression)}</code></span>`;
      }
      cryptoPm1Result.innerHTML = html;
    } else {
      cryptoPm1Result.innerHTML = `<strong>${data.n.toLocaleString()}</strong>: ${escapeHtml(data.message)}<br>` +
        `<span class="lab-muted">Evaluated ${data.steps} steps (B1 = ${data.b1.toLocaleString()}, B2 = ${data.b2.toLocaleString()}) in ${data.elapsed_us.toLocaleString()} &mu;s</span>`;
    }
  } catch (error) {
    cryptoPm1Result.textContent = error.message;
  } finally {
    setBusy(button, false, "Factor via p - 1");
  }
}

function clearCryptoPm1() {
  cryptoPm1N.value = "1393429";
  cryptoPm1B1.value = "20";
  cryptoPm1B2.value = "100";
  cryptoPm1Result.textContent = "Enter composite n and smoothness bounds B1, B2.";
  clearTelemetry(cryptoPm1Result);
}

async function runCryptoPp1(event) {
  if (event) event.preventDefault();
  const nRaw = cryptoPp1N.value.trim();
  const b1Raw = cryptoPp1B1.value.trim();
  const pRaw = cryptoPp1P.value.trim();
  const seedsRaw = cryptoPp1Seeds.value.trim();

  if (!/^[1-9]\d*$/.test(nRaw)) {
    cryptoPp1Result.textContent = "Enter a valid integer n ≥ 3.";
    return;
  }
  const nVal = BigInt(nRaw);
  if (nVal < 3n) {
    cryptoPp1Result.textContent = "Integer n must be composite and ≥ 3.";
    return;
  }

  const queryParams = new URLSearchParams({ n: nRaw });
  if (b1Raw && /^[1-9]\d*$/.test(b1Raw)) queryParams.set("b1", b1Raw);
  if (pRaw && /^\d+$/.test(pRaw)) queryParams.set("p", pRaw);
  if (seedsRaw && /^[1-9]\d*$/.test(seedsRaw)) queryParams.set("seeds", seedsRaw);

  const button = cryptoPp1Form.querySelector("button[type='submit']");
  cryptoPp1Result.textContent = "Factoring via Williams's p + 1...";
  setBusy(button, true, "Factoring");
  try {
    const data = await fetchCryptoJson(
      `/v1/math/pp1?${queryParams.toString()}`,
      {},
      cryptoPp1Result
    );
    if (data.success && data.factor) {
      const stageLabel = data.stage === 1 ? "Stage 1" : "Initial GCD";
      let html = `<strong>${data.n.toLocaleString()}</strong> = <code>${data.factor.toLocaleString()} &times; ${data.cofactor.toLocaleString()}</code><br>` +
        `<span class="lab-muted">Found in <strong>${stageLabel}</strong> (B1 = ${data.b1.toLocaleString()}, P = ${data.p_seed.toLocaleString()}, tested ${data.seeds_tested}) &bull; ${data.steps} ${data.steps === 1 ? "step" : "steps"} in ${data.elapsed_us.toLocaleString()} &mu;s</span>`;
      if (data.p_plus_1_expression) {
        html += `<br><span class="lab-muted">Smoothness: p + 1 = ${data.p_plus_1.toLocaleString()} = <code>${escapeHtml(data.p_plus_1_expression)}</code></span>`;
      }
      cryptoPp1Result.innerHTML = html;
    } else {
      cryptoPp1Result.innerHTML = `<strong>${data.n.toLocaleString()}</strong>: ${escapeHtml(data.message)}<br>` +
        `<span class="lab-muted">Evaluated ${data.steps} steps (B1 = ${data.b1.toLocaleString()}, P = ${data.p_seed.toLocaleString()}, tested ${data.seeds_tested}) in ${data.elapsed_us.toLocaleString()} &mu;s</span>`;
    }
  } catch (error) {
    cryptoPp1Result.textContent = error.message;
  } finally {
    setBusy(button, false, "Factor via p + 1");
  }
}

function clearCryptoPp1() {
  cryptoPp1N.value = "100860553";
  cryptoPp1B1.value = "32";
  cryptoPp1P.value = "3";
  cryptoPp1Seeds.value = "10";
  cryptoPp1Result.textContent = "Enter composite n, smoothness bound B1, starting P, and seed count.";
  clearTelemetry(cryptoPp1Result);
}

async function runCryptoEcm(event) {
  if (event) event.preventDefault();
  const nRaw = cryptoEcmN.value.trim();
  const b1Raw = cryptoEcmB1.value.trim();
  const b2Raw = cryptoEcmB2.value.trim();
  const curvesRaw = cryptoEcmCurves.value.trim();
  const seedRaw = cryptoEcmSeed.value.trim();

  if (!/^[1-9]\d*$/.test(nRaw)) {
    cryptoEcmResult.textContent = "Enter a valid integer n ≥ 3.";
    return;
  }
  const nVal = BigInt(nRaw);
  if (nVal < 3n) {
    cryptoEcmResult.textContent = "Integer n must be composite and ≥ 3.";
    return;
  }

  const queryParams = new URLSearchParams({ n: nRaw });
  if (b1Raw && /^[1-9]\d*$/.test(b1Raw)) queryParams.set("b1", b1Raw);
  if (b2Raw && /^[1-9]\d*$/.test(b2Raw)) queryParams.set("b2", b2Raw);
  if (curvesRaw && /^[1-9]\d*$/.test(curvesRaw)) queryParams.set("curves", curvesRaw);
  if (seedRaw && /^\d+$/.test(seedRaw)) queryParams.set("seed", seedRaw);

  const button = cryptoEcmForm.querySelector("button[type='submit']");
  cryptoEcmResult.textContent = "Factoring via Lenstra's ECM...";
  setBusy(button, true, "Factoring");
  try {
    const data = await fetchCryptoJson(
      `/v1/math/ecm?${queryParams.toString()}`,
      {},
      cryptoEcmResult
    );
    if (data.success && data.factor) {
      const stageLabel = data.stage === 1 ? "Stage 1" : data.stage === 2 ? "Stage 2" : "Initial GCD";
      let html = `<strong>${data.n.toLocaleString()}</strong> = <code>${data.factor.toLocaleString()} &times; ${data.cofactor.toLocaleString()}</code><br>` +
        `<span class="lab-muted">Found on curve <strong>${data.curve_index}</strong> (of ${data.curves_tested} tested) in <strong>${stageLabel}</strong> &bull; ${data.steps} point ops in ${data.elapsed_us.toLocaleString()} &mu;s</span>`;
      if (data.a !== null && data.b !== null) {
        html += `<br><span class="lab-muted">Weierstrass curve: <em>y</em><sup>2</sup> = <em>x</em><sup>3</sup> + ${data.a.toLocaleString()}<em>x</em> + ${data.b.toLocaleString()} (mod <em>n</em>)</span>`;
      }
      cryptoEcmResult.innerHTML = html;
    } else {
      cryptoEcmResult.innerHTML = `<strong>${data.n.toLocaleString()}</strong>: ${escapeHtml(data.message)}<br>` +
        `<span class="lab-muted">Tested ${data.curves_tested} curves (${data.steps} point ops, B1 = ${data.b1.toLocaleString()}, B2 = ${data.b2.toLocaleString()}) in ${data.elapsed_us.toLocaleString()} &mu;s</span>`;
    }
  } catch (error) {
    cryptoEcmResult.textContent = error.message;
  } finally {
    setBusy(button, false, "Factor via Lenstra ECM");
  }
}

function clearCryptoEcm() {
  cryptoEcmN.value = "1393429";
  cryptoEcmB1.value = "50";
  cryptoEcmB2.value = "500";
  cryptoEcmCurves.value = "20";
  cryptoEcmSeed.value = "42";
  cryptoEcmResult.textContent = "Enter composite n, bounds B1, B2, and curve count.";
  clearTelemetry(cryptoEcmResult);
}

async function runCryptoDixon(event) {
  if (event) event.preventDefault();
  const nRaw = cryptoDixonN.value.trim();
  const bRaw = cryptoDixonB.value.trim();

  if (!/^[1-9]\d*$/.test(nRaw)) {
    cryptoDixonResult.textContent = "Enter a valid integer n ≥ 4.";
    return;
  }
  const nVal = BigInt(nRaw);
  if (nVal < 4n) {
    cryptoDixonResult.textContent = "Integer n must be composite and ≥ 4.";
    return;
  }

  const queryParams = new URLSearchParams({ n: nRaw });
  if (bRaw && /^[1-9]\d*$/.test(bRaw)) queryParams.set("b", bRaw);

  const button = cryptoDixonForm.querySelector("button[type='submit']");
  cryptoDixonResult.textContent = "Factoring via Dixon's random squares...";
  setBusy(button, true, "Factoring");
  try {
    const data = await fetchCryptoJson(
      `/v1/math/dixon?${queryParams.toString()}`,
      {},
      cryptoDixonResult
    );
    if (data.success && data.factor) {
      let html = `<strong>${data.n.toLocaleString()}</strong> = <code>${data.factor.toLocaleString()} &times; ${data.cofactor.toLocaleString()}</code><br>` +
        `<span class="lab-muted">Congruence: <code>${data.congruence}</code> &bull; Factor base size: ${data.factor_base_size} (B = ${data.b.toLocaleString()})</span><br>` +
        `<span class="lab-muted">Relations: ${data.relations_found} of ${data.relations_needed} needed &bull; ${data.steps} steps in ${data.elapsed_us.toLocaleString()} &mu;s</span>`;
      cryptoDixonResult.innerHTML = html;
    } else {
      cryptoDixonResult.innerHTML = `<strong>${data.n.toLocaleString()}</strong>: ${escapeHtml(data.message)}<br>` +
        `<span class="lab-muted">Factor base size: ${data.factor_base_size} (B = ${data.b.toLocaleString()}) &bull; Relations: ${data.relations_found} of ${data.relations_needed} &bull; ${data.steps} steps in ${data.elapsed_us.toLocaleString()} &mu;s</span>`;
    }
  } catch (error) {
    cryptoDixonResult.textContent = error.message;
  } finally {
    setBusy(button, false, "Factor via Dixon's method");
  }
}

function clearCryptoDixon() {
  cryptoDixonN.value = "84923";
  cryptoDixonB.value = "30";
  cryptoDixonResult.textContent = "Enter composite n and smoothness bound B.";
  clearTelemetry(cryptoDixonResult);
}

async function runCryptoQs(event) {
  if (event) event.preventDefault();
  const nRaw = cryptoQsN.value.trim();
  const bRaw = cryptoQsB.value.trim();
  const mRaw = cryptoQsM.value.trim();

  if (!/^[1-9]\d*$/.test(nRaw)) {
    cryptoQsResult.textContent = "Enter a valid integer n ≥ 4.";
    return;
  }
  const nVal = BigInt(nRaw);
  if (nVal < 4n) {
    cryptoQsResult.textContent = "Integer n must be composite and ≥ 4.";
    return;
  }

  const queryParams = new URLSearchParams({ n: nRaw });
  if (bRaw && /^[1-9]\d*$/.test(bRaw)) queryParams.set("b", bRaw);
  if (mRaw && /^[1-9]\d*$/.test(mRaw)) queryParams.set("m", mRaw);

  const button = cryptoQsForm.querySelector("button[type='submit']");
  cryptoQsResult.textContent = "Factoring via Quadratic Sieve...";
  setBusy(button, true, "Factoring");
  try {
    const data = await fetchCryptoJson(
      `/v1/math/qs?${queryParams.toString()}`,
      {},
      cryptoQsResult
    );
    if (data.success && data.factor) {
      let html = `<strong>${data.n.toLocaleString()}</strong> = <code>${data.factor.toLocaleString()} &times; ${data.cofactor.toLocaleString()}</code><br>` +
        `<span class="lab-muted">Congruence: <code>${data.congruence}</code> &bull; Factor base size: ${data.factor_base_size} (B = ${data.b.toLocaleString()})</span><br>` +
        `<span class="lab-muted">Relations: ${data.relations_found} of ${data.relations_needed} needed &bull; ${data.candidates_checked.toLocaleString()} sieve candidates in ${data.elapsed_us.toLocaleString()} &mu;s</span>`;
      cryptoQsResult.innerHTML = html;
    } else {
      cryptoQsResult.innerHTML = `<strong>${data.n.toLocaleString()}</strong>: ${escapeHtml(data.message)}<br>` +
        `<span class="lab-muted">Factor base size: ${data.factor_base_size} (B = ${data.b.toLocaleString()}) &bull; Relations: ${data.relations_found} of ${data.relations_needed} &bull; ${data.candidates_checked.toLocaleString()} candidates in ${data.elapsed_us.toLocaleString()} &mu;s</span>`;
    }
  } catch (error) {
    cryptoQsResult.textContent = error.message;
  } finally {
    setBusy(button, false, "Factor via Quadratic Sieve");
  }
}

function clearCryptoQs() {
  cryptoQsN.value = "84923";
  cryptoQsB.value = "60";
  cryptoQsM.value = "3000";
  cryptoQsResult.textContent = "Enter composite n, smoothness bound B, and sieve radius M.";
  clearTelemetry(cryptoQsResult);
}

async function runCryptoSqufof(event) {
  if (event) event.preventDefault();
  const nRaw = cryptoSqufofN.value.trim();
  const stepsRaw = cryptoSqufofMaxSteps.value.trim();

  if (!/^[1-9]\d*$/.test(nRaw)) {
    cryptoSqufofResult.textContent = "Enter a valid integer n ≥ 2.";
    return;
  }
  const nVal = BigInt(nRaw);
  if (nVal < 2n) {
    cryptoSqufofResult.textContent = "Integer n must be ≥ 2.";
    return;
  }

  const queryParams = new URLSearchParams({ n: nRaw });
  if (stepsRaw && /^[1-9]\d*$/.test(stepsRaw)) queryParams.set("max_steps", stepsRaw);

  const button = cryptoSqufofForm.querySelector("button[type='submit']");
  cryptoSqufofResult.textContent = "Factoring via SQUFOF...";
  setBusy(button, true, "Factoring");
  try {
    const data = await fetchCryptoJson(
      `/v1/math/squfof?${queryParams.toString()}`,
      {},
      cryptoSqufofResult
    );
    if (data.success && data.factor) {
      let html = `<strong>${data.n.toLocaleString()}</strong> = <code>${data.factor.toLocaleString()} &times; ${data.cofactor.toLocaleString()}</code><br>` +
        `<span class="lab-muted">Multiplier: <em>k</em> = ${data.multiplier} &bull; Cycle 1: ${data.cycle1_steps.toLocaleString()} steps &bull; Cycle 2: ${data.cycle2_steps.toLocaleString()} steps</span><br>` +
        `<span class="lab-muted">${data.square_q ? `Square form: Q = ${data.square_q.toLocaleString()} (&radic;Q = ${data.sqrt_q.toLocaleString()}) &bull; ` : ""}${data.elapsed_us.toLocaleString()} &mu;s</span>`;
      cryptoSqufofResult.innerHTML = html;
    } else {
      cryptoSqufofResult.innerHTML = `<strong>${data.n.toLocaleString()}</strong>: ${escapeHtml(data.message)}<br>` +
        `<span class="lab-muted">${data.elapsed_us.toLocaleString()} &mu;s</span>`;
    }
  } catch (error) {
    cryptoSqufofResult.textContent = error.message;
  } finally {
    setBusy(button, false, "Factor via SQUFOF");
  }
}

function clearCryptoSqufof() {
  cryptoSqufofN.value = "84923";
  cryptoSqufofMaxSteps.value = "50000";
  cryptoSqufofResult.textContent = "Enter composite n and maximum reduction steps.";
  clearTelemetry(cryptoSqufofResult);
}

async function runCryptoTotient(event) {
  event.preventDefault();
  const nRaw = cryptoTotientN.value.trim();
  if (!/^[1-9]\d*$/.test(nRaw)) {
    cryptoTotientResult.textContent = "Enter a valid positive integer n ≥ 1.";
    return;
  }
  const button = cryptoTotientForm.querySelector("button[type='submit']");
  cryptoTotientResult.textContent = "Computing totient & Carmichael functions...";
  setBusy(button, true, "Computing");
  try {
    const data = await fetchCryptoJson(`/v1/math/totient?n=${encodeURIComponent(nRaw)}`, {}, cryptoTotientResult);
    const cyclicText = data.is_cyclic ? "cyclic (primitive roots exist &check;)" : "not cyclic";
    cryptoTotientResult.innerHTML = `&phi;(${data.n}) = <strong>${data.phi}</strong>, &lambda;(${data.n}) = <strong>${data.lambda}</strong> &mdash; <em>${cyclicText}</em>`;
  } catch (error) {
    cryptoTotientResult.textContent = error.message;
  } finally {
    setBusy(button, false, "Computing");
  }
}

function clearCryptoTotient() {
  cryptoTotientN.value = "360";
  cryptoTotientResult.textContent = "Enter positive integer n (up to 2⁶³ - 1).";
  clearTelemetry(cryptoTotientResult);
}

async function runCryptoOrder(event) {
  event.preventDefault();
  const aRaw = cryptoOrderA.value.trim();
  const mRaw = cryptoOrderM.value.trim();
  const a = Number(aRaw);
  const m = Number(mRaw);
  if (!Number.isSafeInteger(a) || !Number.isSafeInteger(m) || m <= 1) {
    cryptoOrderResult.textContent = "Enter an integer base a and modulus m > 1.";
    return;
  }
  const button = cryptoOrderForm.querySelector("button[type='submit']");
  cryptoOrderResult.textContent = "Computing multiplicative order...";
  setBusy(button, true, "Computing");
  try {
    const data = await fetchCryptoJson(`/v1/math/order?a=${encodeURIComponent(a)}&m=${encodeURIComponent(m)}`, {}, cryptoOrderResult);
    const primRootText = data.is_primitive_root ? "primitive root &check;" : "not a primitive root";
    cryptoOrderResult.innerHTML = `ord<sub>${data.m}</sub>(${data.a}) = <strong>${data.order}</strong> &mdash; <em>${primRootText}</em>`;
  } catch (error) {
    cryptoOrderResult.textContent = error.message;
  } finally {
    setBusy(button, false, "Computing");
  }
}

function clearCryptoOrder() {
  cryptoOrderA.value = "3";
  cryptoOrderM.value = "7";
  cryptoOrderResult.textContent = "Enter coprime a and modulus m > 1.";
  clearTelemetry(cryptoOrderResult);
}

async function runCryptoDlog(event) {
  event.preventDefault();
  const gRaw = cryptoDlogG.value.trim();
  const hRaw = cryptoDlogH.value.trim();
  const pRaw = cryptoDlogP.value.trim();
  const g = Number(gRaw);
  const h = Number(hRaw);
  const p = Number(pRaw);
  if (!Number.isSafeInteger(g) || !Number.isSafeInteger(h) || !Number.isSafeInteger(p) || p <= 1) {
    cryptoDlogResult.textContent = "Enter valid integers g, h, and modulus p > 1.";
    return;
  }
  const button = cryptoDlogForm.querySelector("button[type='submit']");
  cryptoDlogResult.textContent = "Solving discrete logarithm...";
  setBusy(button, true, "Solving");
  try {
    const data = await fetchCryptoJson(`/v1/math/dlog?g=${encodeURIComponent(g)}&h=${encodeURIComponent(h)}&p=${encodeURIComponent(p)}`, {}, cryptoDlogResult);
    cryptoDlogResult.innerHTML = `${data.g}<sup>${data.x}</sup> &equiv; ${data.h} (mod ${data.p}) &mdash; <em>ord<sub>${data.p}</sub>(${data.g}) = ${data.order}</em>`;
  } catch (error) {
    cryptoDlogResult.textContent = error.message;
  } finally {
    setBusy(button, false, "Solving");
  }
}

function clearCryptoDlog() {
  cryptoDlogG.value = "2";
  cryptoDlogH.value = "5";
  cryptoDlogP.value = "13";
  cryptoDlogResult.textContent = "Enter base g, target h, and modulus p > 1.";
  clearTelemetry(cryptoDlogResult);
}

async function runCryptoArith(event) {
  event.preventDefault();
  const nRaw = cryptoArithN.value.trim();
  const kRaw = cryptoArithK.value.trim();
  if (!/^[1-9]\d*$/.test(nRaw)) {
    cryptoArithResult.textContent = "Enter a valid positive integer n ≥ 1.";
    return;
  }
  const k = kRaw === "" ? 1 : Number(kRaw);
  if (!Number.isSafeInteger(k) || k < 0) {
    cryptoArithResult.textContent = "Exponent k must be an integer ≥ 0.";
    return;
  }
  const button = cryptoArithForm.querySelector("button[type='submit']");
  cryptoArithResult.textContent = "Evaluating arithmetic functions...";
  setBusy(button, true, "Evaluating");
  try {
    const data = await fetchCryptoJson(
      `/v1/math/arith?n=${encodeURIComponent(nRaw)}&k=${encodeURIComponent(k)}`,
      {},
      cryptoArithResult,
    );
    const sigLabel = data.k === 1 ? "&sigma;" : `&sigma;<sub>${data.k}</sub>`;
    cryptoArithResult.innerHTML = `&mu;(${data.n}) = <strong>${data.mobius}</strong>, ${sigLabel}(${data.n}) = <strong>${data.sigma}</strong>, &tau;(${data.n}) = <strong>${data.tau}</strong>`;
  } catch (error) {
    cryptoArithResult.textContent = error.message;
  } finally {
    setBusy(button, false, "Evaluating");
  }
}

function clearCryptoArith() {
  cryptoArithN.value = "12";
  cryptoArithK.value = "1";
  cryptoArithResult.textContent = "Enter positive integer n (up to 2⁶³ - 1).";
  clearTelemetry(cryptoArithResult);
}

async function runCryptoJacobi(event) {
  event.preventDefault();
  const aRaw = cryptoJacobiA.value.trim();
  const nRaw = cryptoJacobiN.value.trim();
  const a = Number(aRaw);
  const n = Number(nRaw);
  if (!Number.isSafeInteger(a) || !Number.isSafeInteger(n) || n < 1 || n % 2 === 0) {
    cryptoJacobiResult.textContent = "Enter integer a and a positive odd integer n ≥ 1.";
    return;
  }
  const button = cryptoJacobiForm.querySelector("button[type='submit']");
  cryptoJacobiResult.textContent = "Computing (a/n)...";
  setBusy(button, true, "Computing");
  try {
    const data = await fetchCryptoJson(
      `/v1/math/jacobi?a=${encodeURIComponent(a)}&n=${encodeURIComponent(n)}`,
      {},
      cryptoJacobiResult,
    );
    const desc =
      data.value === 1
        ? "Jacobi symbol = 1"
        : data.value === -1
          ? "Jacobi symbol = -1 (quadratic non-residue)"
          : "gcd(a, n) > 1";
    cryptoJacobiResult.innerHTML = `(${data.a}/${data.n}) = <strong>${data.value}</strong> <em>(${desc})</em>`;
  } catch (error) {
    cryptoJacobiResult.textContent = error.message;
  } finally {
    setBusy(button, false, "Computing");
  }
}

function clearCryptoJacobi() {
  cryptoJacobiA.value = "10";
  cryptoJacobiN.value = "21";
  cryptoJacobiResult.textContent = "Enter integer a and positive odd integer n.";
  clearTelemetry(cryptoJacobiResult);
}

async function runCryptoSolovay(event) {
  event.preventDefault();
  const nRaw = cryptoSolovayN.value.trim();
  const roundsRaw = cryptoSolovayRounds.value.trim();
  if (!/^[1-9]\d*$/.test(nRaw) || Number(nRaw) < 2) {
    cryptoSolovayResult.textContent = "Enter a valid integer n ≥ 2.";
    return;
  }
  const rounds = roundsRaw === "" ? 20 : Number(roundsRaw);
  if (!Number.isSafeInteger(rounds) || rounds < 1 || rounds > 100) {
    cryptoSolovayResult.textContent = "Rounds must be an integer between 1 and 100.";
    return;
  }
  const button = cryptoSolovayForm.querySelector("button[type='submit']");
  cryptoSolovayResult.textContent = "Testing primality...";
  setBusy(button, true, "Testing");
  try {
    const data = await fetchCryptoJson(
      `/v1/math/solovay?n=${encodeURIComponent(nRaw)}&rounds=${encodeURIComponent(rounds)}`,
      {},
      cryptoSolovayResult,
    );
    if (data.is_prime) {
      cryptoSolovayResult.innerHTML = `<strong>${data.n}</strong> is <strong>probably prime</strong> (Solovay–Strassen, ${data.rounds} rounds, error &le; 2<sup>-${data.rounds}</sup>)`;
    } else {
      cryptoSolovayResult.innerHTML = `<strong>${data.n}</strong> is <strong>composite</strong> (Euler witness found)`;
    }
  } catch (error) {
    cryptoSolovayResult.textContent = error.message;
  } finally {
    setBusy(button, false, "Testing");
  }
}

function clearCryptoSolovay() {
  cryptoSolovayN.value = "104729";
  cryptoSolovayRounds.value = "20";
  cryptoSolovayResult.textContent = "Enter integer n > 1 and rounds k.";
  clearTelemetry(cryptoSolovayResult);
}

function syncRsaForm() {
  const action = cryptoRsaAction?.value || "keygen";
  if (cryptoRsaKeygenGroup) cryptoRsaKeygenGroup.style.display = action === "keygen" ? "block" : "none";
  if (cryptoRsaEncryptGroup) cryptoRsaEncryptGroup.style.display = action === "encrypt" ? "block" : "none";
  if (cryptoRsaDecryptGroup) cryptoRsaDecryptGroup.style.display = action === "decrypt" ? "block" : "none";
  if (cryptoRsaCrackGroup) cryptoRsaCrackGroup.style.display = action === "crack" ? "block" : "none";

  if (submitCryptoRsa) {
    switch (action) {
      case "keygen":
        submitCryptoRsa.textContent = "Generate keypair";
        break;
      case "encrypt":
        submitCryptoRsa.textContent = "Encrypt message";
        break;
      case "decrypt":
        submitCryptoRsa.textContent = "Decrypt ciphertext";
        break;
      case "crack":
        submitCryptoRsa.textContent = "Crack RSA modulus";
        break;
    }
  }
}

async function runCryptoRsa(event) {
  event.preventDefault();
  const action = cryptoRsaAction.value;
  const button = submitCryptoRsa;

  try {
    if (action === "keygen") {
      const bits = parseInt(cryptoRsaBits.value, 10) || 32;
      const e = parseInt(cryptoRsaEGen.value, 10) || 65537;
      if (bits < 8 || bits > 62) {
        cryptoRsaResult.textContent = "Modulus bit length must be between 8 and 62.";
        return;
      }
      if (e < 3 || e % 2 === 0) {
        cryptoRsaResult.textContent = "Public exponent e must be an odd integer ≥ 3.";
        return;
      }
      cryptoRsaResult.textContent = "Generating RSA keypair...";
      setBusy(button, true, "Generating");

      const data = await fetchCryptoJson(
        `/v1/math/rsa/keygen?bits=${bits}&e=${e}`,
        {},
        cryptoRsaResult,
      );

      // Auto-populate other RSA fields for seamless playground exploration
      if (cryptoRsaEncN) cryptoRsaEncN.value = String(data.n);
      if (cryptoRsaEncE) cryptoRsaEncE.value = String(data.e);
      if (cryptoRsaDecN) cryptoRsaDecN.value = String(data.n);
      if (cryptoRsaD) cryptoRsaD.value = String(data.d);
      if (cryptoRsaP) cryptoRsaP.value = String(data.p);
      if (cryptoRsaQ) cryptoRsaQ.value = String(data.q);
      if (cryptoRsaCrackN) cryptoRsaCrackN.value = String(data.n);
      if (cryptoRsaCrackE) cryptoRsaCrackE.value = String(data.e);

      cryptoRsaResult.innerHTML = `
        <strong>RSA Keypair Generated (${bits}-bit):</strong><br>
        Modulus n: <code>${data.n}</code> (${data.p} &times; ${data.q})<br>
        Public Exponent e: <code>${data.e}</code> | Private Exponent d: <code>${data.d}</code><br>
        Totient &phi;(n): <code>${data.phi}</code> | Carmichael &lambda;(n): <code>${data.lambda}</code><br>
        CRT Components: d<sub>p</sub> = <code>${data.dp}</code>, d<sub>q</sub> = <code>${data.dq}</code>, q<sub>inv</sub> = <code>${data.qinv}</code>
      `;
    } else if (action === "encrypt") {
      const m = cryptoRsaM.value.trim();
      const e = cryptoRsaEncE.value.trim();
      const n = cryptoRsaEncN.value.trim();
      if (!m || !e || !n) {
        cryptoRsaResult.textContent = "Message m, exponent e, and modulus n are required.";
        return;
      }
      cryptoRsaResult.textContent = "Encrypting message...";
      setBusy(button, true, "Encrypting");

      const data = await fetchCryptoJson(
        `/v1/math/rsa/encrypt?m=${encodeURIComponent(m)}&e=${encodeURIComponent(e)}&n=${encodeURIComponent(n)}`,
        {},
        cryptoRsaResult,
      );

      // Auto-populate decrypt & crack ciphertext fields
      if (cryptoRsaC) cryptoRsaC.value = String(data.c);
      if (cryptoRsaCrackC) cryptoRsaCrackC.value = String(data.c);

      cryptoRsaResult.innerHTML = `
        <strong>Ciphertext c:</strong> <code>${data.c}</code><br>
        <em>Calculation: ${data.m}<sup>${data.e}</sup> mod ${data.n} = ${data.c}</em>
      `;
    } else if (action === "decrypt") {
      const c = cryptoRsaC.value.trim();
      const d = cryptoRsaD.value.trim();
      const n = cryptoRsaDecN.value.trim();
      const p = cryptoRsaP.value.trim();
      const q = cryptoRsaQ.value.trim();
      if (!c || !d || !n) {
        cryptoRsaResult.textContent = "Ciphertext c, private exponent d, and modulus n are required.";
        return;
      }
      let query = `/v1/math/rsa/decrypt?c=${encodeURIComponent(c)}&d=${encodeURIComponent(d)}&n=${encodeURIComponent(n)}`;
      if (p && q) {
        query += `&p=${encodeURIComponent(p)}&q=${encodeURIComponent(q)}`;
      }
      cryptoRsaResult.textContent = "Decrypting ciphertext...";
      setBusy(button, true, "Decrypting");

      const data = await fetchCryptoJson(query, {}, cryptoRsaResult);

      cryptoRsaResult.innerHTML = `
        <strong>Plaintext message m:</strong> <code>${data.m}</code><br>
        <em>${data.crt_used ? "Decrypted with Chinese Remainder Theorem (CRT) acceleration." : "Decrypted with direct modular exponentiation (c^d mod n)."}</em>
      `;
    } else if (action === "crack") {
      const n = cryptoRsaCrackN.value.trim();
      const e = cryptoRsaCrackE.value.trim();
      const c = cryptoRsaCrackC.value.trim();
      if (!n || !e) {
        cryptoRsaResult.textContent = "Modulus n and public exponent e are required.";
        return;
      }
      let query = `/v1/math/rsa/crack?n=${encodeURIComponent(n)}&e=${encodeURIComponent(e)}`;
      if (c) {
        query += `&c=${encodeURIComponent(c)}`;
      }
      cryptoRsaResult.textContent = "Factoring modulus and cracking key...";
      setBusy(button, true, "Cracking");

      const data = await fetchCryptoJson(query, {}, cryptoRsaResult);

      let msg = `
        <strong>RSA Modulus Cracked!</strong><br>
        Prime factors: p = <code>${data.p}</code>, q = <code>${data.q}</code><br>
        Private exponent recovered: d = <code>${data.d}</code> (&lambda; = ${data.lambda})
      `;
      if (data.m !== undefined && data.m !== null) {
        msg += `<br>Intercepted ciphertext <code>${data.c}</code> decrypted to m = <strong>${data.m}</strong>`;
      }
      cryptoRsaResult.innerHTML = msg;
    }
  } catch (error) {
    cryptoRsaResult.textContent = error.message;
  } finally {
    setBusy(button, false, submitCryptoRsa.textContent);
  }
}

function clearCryptoRsa() {
  cryptoRsaBits.value = "32";
  cryptoRsaEGen.value = "65537";
  cryptoRsaM.value = "42";
  cryptoRsaEncE.value = "65537";
  cryptoRsaEncN.value = "3233";
  cryptoRsaC.value = "2557";
  cryptoRsaD.value = "2753";
  cryptoRsaDecN.value = "3233";
  cryptoRsaP.value = "";
  cryptoRsaQ.value = "";
  cryptoRsaCrackN.value = "3233";
  cryptoRsaCrackE.value = "17";
  cryptoRsaCrackC.value = "2557";
  cryptoRsaResult.textContent = "Select an operation and configure parameters.";
  clearTelemetry(cryptoRsaResult);
}

function syncDhForm() {
  const action = cryptoDhAction?.value || "keygen";
  if (cryptoDhKeygenGroup) cryptoDhKeygenGroup.style.display = action === "keygen" ? "block" : "none";
  if (cryptoDhDeriveGroup) cryptoDhDeriveGroup.style.display = action === "derive" ? "block" : "none";
  if (cryptoDhCrackGroup) cryptoDhCrackGroup.style.display = action === "crack" ? "block" : "none";

  if (submitCryptoDh) {
    switch (action) {
      case "keygen":
        submitCryptoDh.textContent = "Generate key";
        break;
      case "derive":
        submitCryptoDh.textContent = "Derive shared secret";
        break;
      case "crack":
        submitCryptoDh.textContent = "Crack private key";
        break;
    }
  }
}

async function runCryptoDh(event) {
  event.preventDefault();
  const action = cryptoDhAction.value;
  const button = submitCryptoDh;

  try {
    if (action === "keygen") {
      const p = cryptoDhP.value.trim();
      const g = cryptoDhG.value.trim();
      const priv = cryptoDhPriv.value.trim();
      if (!p || !g) {
        cryptoDhResult.textContent = "Prime modulus p and generator g are required.";
        return;
      }
      let query = `/v1/math/dh/keygen?p=${encodeURIComponent(p)}&g=${encodeURIComponent(g)}`;
      if (priv) {
        query += `&private_key=${encodeURIComponent(priv)}`;
      }
      cryptoDhResult.textContent = "Generating DH keypair...";
      setBusy(button, true, "Generating");

      const data = await fetchCryptoJson(query, {}, cryptoDhResult);

      // Auto-populate derive and crack fields
      if (cryptoDhDerivePriv) cryptoDhDerivePriv.value = String(data.private_key);
      if (cryptoDhDeriveP) cryptoDhDeriveP.value = String(data.p);
      if (cryptoDhCrackG) cryptoDhCrackG.value = String(data.g);
      if (cryptoDhCrackPub) cryptoDhCrackPub.value = String(data.public_key);
      if (cryptoDhCrackP) cryptoDhCrackP.value = String(data.p);

      cryptoDhResult.innerHTML = `
        <strong>Diffie–Hellman Keypair Generated:</strong><br>
        Public Key A: <code>${data.public_key}</code> (${data.g}<sup>${data.private_key}</sup> mod ${data.p})<br>
        Private Key a: <code>${data.private_key}</code>
      `;
    } else if (action === "derive") {
      const priv = cryptoDhDerivePriv.value.trim();
      const pub = cryptoDhDerivePub.value.trim();
      const p = cryptoDhDeriveP.value.trim();
      if (!priv || !pub || !p) {
        cryptoDhResult.textContent = "Private key a, peer public key B, and modulus p are required.";
        return;
      }
      cryptoDhResult.textContent = "Deriving shared secret...";
      setBusy(button, true, "Deriving");

      const data = await fetchCryptoJson(
        `/v1/math/dh/derive?private_key=${encodeURIComponent(priv)}&peer_public_key=${encodeURIComponent(pub)}&p=${encodeURIComponent(p)}`,
        {},
        cryptoDhResult,
      );

      cryptoDhResult.innerHTML = `
        <strong>Shared Secret S:</strong> <code>${data.shared_secret}</code><br>
        <em>Calculation: ${data.peer_public_key}<sup>${data.private_key}</sup> mod ${data.p} = ${data.shared_secret}</em>
      `;
    } else if (action === "crack") {
      const g = cryptoDhCrackG.value.trim();
      const pub = cryptoDhCrackPub.value.trim();
      const p = cryptoDhCrackP.value.trim();
      if (!g || !pub || !p) {
        cryptoDhResult.textContent = "Generator g, public key A, and modulus p are required.";
        return;
      }
      cryptoDhResult.textContent = "Solving discrete logarithm...";
      setBusy(button, true, "Cracking");

      const data = await fetchCryptoJson(
        `/v1/math/dh/crack?g=${encodeURIComponent(g)}&public_key=${encodeURIComponent(pub)}&p=${encodeURIComponent(p)}`,
        {},
        cryptoDhResult,
      );

      cryptoDhResult.innerHTML = `
        <strong>Private Key Recovered via BSGS:</strong> a = <code>${data.private_key}</code><br>
        <em>Verification: ${data.g}<sup>${data.private_key}</sup> mod ${data.p} = ${data.public_key}</em>
      `;
    }
  } catch (error) {
    cryptoDhResult.textContent = error.message;
  } finally {
    setBusy(button, false, submitCryptoDh.textContent);
  }
}

function clearCryptoDh() {
  cryptoDhP.value = "23";
  cryptoDhG.value = "5";
  cryptoDhPriv.value = "6";
  cryptoDhDerivePriv.value = "6";
  cryptoDhDerivePub.value = "19";
  cryptoDhDeriveP.value = "23";
  cryptoDhCrackG.value = "5";
  cryptoDhCrackPub.value = "8";
  cryptoDhCrackP.value = "23";
  cryptoDhResult.textContent = "Select an operation and configure parameters.";
  clearTelemetry(cryptoDhResult);
}

async function runChallenge(event) {
  event.preventDefault();
  const topic = challengeTopic.value;
  const seedVal = challengeSeed.value.trim();
  let query = `/v1/math/challenge?topic=${encodeURIComponent(topic)}&count=1`;
  if (seedVal) {
    query += `&seed=${encodeURIComponent(seedVal)}`;
  }
  const button = challengeForm.querySelector("button[type='submit']");
  challengeResult.textContent = "Generating problem...";
  setBusy(button, true, "Generating");
  try {
    const data = await fetchCryptoJson(query, {}, challengeResult);
    const prob = data.problems && data.problems[0];
    if (prob) {
      challengeResult.innerHTML = `
        <div style="margin-bottom:0.6rem"><strong>${prob.question}</strong></div>
        <details style="cursor:pointer">
          <summary style="color:var(--lab-accent);font-weight:600">Reveal Answer</summary>
          <div style="margin-top:0.4rem;font-size:1.05em">Answer: <strong>${prob.answer}</strong></div>
        </details>
      `;
    } else {
      challengeResult.textContent = "No challenge returned.";
    }
  } catch (error) {
    challengeResult.textContent = error.message;
  } finally {
    setBusy(button, false, "Generating");
  }
}

function clearChallenge() {
  challengeTopic.value = "mixed";
  challengeSeed.value = "";
  challengeResult.textContent = "Generate a problem to test your math & crypto skills.";
  clearTelemetry(challengeResult);
}

refreshHealthButton.addEventListener("click", refreshHealth);
refreshCryptoHealthButton.addEventListener("click", refreshCryptoHealth);
refreshInfoButton.addEventListener("click", refreshInfo);
refreshCryptoInfoButton.addEventListener("click", refreshCryptoInfo);
catalanForm.addEventListener("submit", lookupCatalan);
catalanInput.addEventListener("input", validateCatalanInput);
clearCatalanButton.addEventListener("click", clearCatalan);
fibonacciForm.addEventListener("submit", lookupFibonacci);
fibonacciInput.addEventListener("input", validateFibonacciInput);
clearFibonacciButton.addEventListener("click", clearFibonacci);
gcdForm.addEventListener("submit", lookupGcd);
gcdAInput.addEventListener("input", validateGcdInputs);
gcdBInput.addEventListener("input", validateGcdInputs);
clearGcdButton.addEventListener("click", clearGcd);
ntExplorerForm?.addEventListener("submit", runNtExplorer);
ntExplorerInput?.addEventListener("input", validateNtExplorerInput);
clearNtExplorerButton?.addEventListener("click", clearNtExplorer);
copyNtLinkButton?.addEventListener("click", copyNtExplorerLink);
copyNtResultsButton?.addEventListener("click", copyNtExplorerResults);
document.querySelectorAll(".nt-preset-btn").forEach((btn) => {
  btn.addEventListener("click", () => {
    if (ntExplorerInput && btn.dataset.n) {
      ntExplorerInput.value = btn.dataset.n;
      runNtExplorer();
    }
  });
});
window.addEventListener("popstate", () => {
  const raw = new URL(window.location.href).searchParams.get("explore");
  if (raw && /^\d+$/.test(raw)) {
    const n = Number(raw);
    if (Number.isSafeInteger(n) && n >= 1 && n <= 1000000) {
      ntExplorerInput.value = String(n);
      runNtExplorer(null, { historyMode: "replace" });
      return;
    }
  }
  syncNtExplorerUrl(null, "replace");
  clearNtExplorer({ updateUrl: false });
});
snapshotForm.addEventListener("submit", loadSnapshot);
clearSnapshotButton.addEventListener("click", clearSnapshot);
hashForm.addEventListener("submit", runHash);
clearHashButton.addEventListener("click", clearHash);
hmacForm.addEventListener("submit", runHmac);
clearHmacButton.addEventListener("click", clearHmac);
hmacOperation.addEventListener("change", syncHmacForm);

sqrtmodForm?.addEventListener("submit", runSqrtmod);
clearSqrtmodButton?.addEventListener("click", clearSqrtmod);
legendreForm?.addEventListener("submit", runLegendre);
clearLegendreButton?.addEventListener("click", clearLegendre);
ecmulForm?.addEventListener("submit", runEcmul);
clearEcmulButton?.addEventListener("click", clearEcmul);
ecaddForm?.addEventListener("submit", runEcadd);
ecaddCurve?.addEventListener("change", syncEcaddCurve);
clearEcaddButton?.addEventListener("click", clearEcadd);
crtForm?.addEventListener("submit", runCrt);
clearCrtButton?.addEventListener("click", clearCrt);
cfForm?.addEventListener("submit", runCf);
clearCfButton?.addEventListener("click", clearCf);
cryptoFactorForm?.addEventListener("submit", runCryptoFactor);
clearCryptoFactorButton?.addEventListener("click", clearCryptoFactor);
cryptoFermatForm?.addEventListener("submit", runCryptoFermat);
clearCryptoFermatButton?.addEventListener("click", clearCryptoFermat);
cryptoMersenneAction?.addEventListener("change", syncMersenneForm);
cryptoMersenneForm?.addEventListener("submit", runCryptoMersenne);
clearCryptoMersenneButton?.addEventListener("click", clearCryptoMersenne);
document.querySelectorAll(".mersenne-preset-btn").forEach(btn => {
  btn.addEventListener("click", () => {
    const pVal = btn.getAttribute("data-p");
    if (cryptoMersenneAction) cryptoMersenneAction.value = "test";
    syncMersenneForm();
    if (cryptoMersenneP) cryptoMersenneP.value = pVal;
    runCryptoMersenne();
  });
});
cryptoPerfectForm?.addEventListener("submit", runCryptoPerfect);
clearCryptoPerfectButton?.addEventListener("click", clearCryptoPerfect);
cryptoPm1Form?.addEventListener("submit", runCryptoPm1);
clearCryptoPm1Button?.addEventListener("click", clearCryptoPm1);
document.querySelectorAll(".pm1-preset-btn").forEach(btn => {
  btn.addEventListener("click", () => {
    if (cryptoPm1N && btn.dataset.n) cryptoPm1N.value = btn.dataset.n;
    if (cryptoPm1B1 && btn.dataset.b1) cryptoPm1B1.value = btn.dataset.b1;
    if (cryptoPm1B2 && btn.dataset.b2) cryptoPm1B2.value = btn.dataset.b2;
    runCryptoPm1();
  });
});
cryptoPp1Form?.addEventListener("submit", runCryptoPp1);
clearCryptoPp1Button?.addEventListener("click", clearCryptoPp1);
document.querySelectorAll(".pp1-preset-btn").forEach(btn => {
  btn.addEventListener("click", () => {
    if (cryptoPp1N && btn.dataset.n) cryptoPp1N.value = btn.dataset.n;
    if (cryptoPp1B1 && btn.dataset.b1) cryptoPp1B1.value = btn.dataset.b1;
    if (cryptoPp1P && btn.dataset.p) cryptoPp1P.value = btn.dataset.p;
    if (cryptoPp1Seeds && btn.dataset.seeds) cryptoPp1Seeds.value = btn.dataset.seeds;
    runCryptoPp1();
  });
});
cryptoEcmForm?.addEventListener("submit", runCryptoEcm);
clearCryptoEcmButton?.addEventListener("click", clearCryptoEcm);
document.querySelectorAll(".ecm-preset-btn").forEach(btn => {
  btn.addEventListener("click", () => {
    if (cryptoEcmN && btn.dataset.n) cryptoEcmN.value = btn.dataset.n;
    if (cryptoEcmB1 && btn.dataset.b1) cryptoEcmB1.value = btn.dataset.b1;
    if (cryptoEcmB2 && btn.dataset.b2) cryptoEcmB2.value = btn.dataset.b2;
    if (cryptoEcmCurves && btn.dataset.curves) cryptoEcmCurves.value = btn.dataset.curves;
    if (cryptoEcmSeed && btn.dataset.seed) cryptoEcmSeed.value = btn.dataset.seed;
    runCryptoEcm();
  });
});
cryptoDixonForm?.addEventListener("submit", runCryptoDixon);
clearCryptoDixonButton?.addEventListener("click", clearCryptoDixon);
document.querySelectorAll(".dixon-preset-btn").forEach(btn => {
  btn.addEventListener("click", () => {
    if (cryptoDixonN && btn.dataset.n) cryptoDixonN.value = btn.dataset.n;
    if (cryptoDixonB && btn.dataset.b) cryptoDixonB.value = btn.dataset.b;
    runCryptoDixon();
  });
});
cryptoQsForm?.addEventListener("submit", runCryptoQs);
clearCryptoQsButton?.addEventListener("click", clearCryptoQs);
document.querySelectorAll(".qs-preset-btn").forEach(btn => {
  btn.addEventListener("click", () => {
    if (cryptoQsN && btn.dataset.n) cryptoQsN.value = btn.dataset.n;
    if (cryptoQsB && btn.dataset.b) cryptoQsB.value = btn.dataset.b;
    if (cryptoQsM && btn.dataset.m) cryptoQsM.value = btn.dataset.m;
    runCryptoQs();
  });
});

cryptoSqufofForm?.addEventListener("submit", runCryptoSqufof);
clearCryptoSqufofButton?.addEventListener("click", clearCryptoSqufof);
document.querySelectorAll(".squfof-preset-btn").forEach(btn => {
  btn.addEventListener("click", () => {
    if (cryptoSqufofN && btn.dataset.n) cryptoSqufofN.value = btn.dataset.n;
    if (cryptoSqufofMaxSteps && btn.dataset.maxSteps) cryptoSqufofMaxSteps.value = btn.dataset.maxSteps;
    runCryptoSqufof();
  });
});
cryptoTotientForm?.addEventListener("submit", runCryptoTotient);
clearCryptoTotientButton?.addEventListener("click", clearCryptoTotient);
cryptoOrderForm?.addEventListener("submit", runCryptoOrder);
clearCryptoOrderButton?.addEventListener("click", clearCryptoOrder);
cryptoDlogForm?.addEventListener("submit", runCryptoDlog);
clearCryptoDlogButton?.addEventListener("click", clearCryptoDlog);
cryptoArithForm?.addEventListener("submit", runCryptoArith);
clearCryptoArithButton?.addEventListener("click", clearCryptoArith);
cryptoJacobiForm?.addEventListener("submit", runCryptoJacobi);
clearCryptoJacobiButton?.addEventListener("click", clearCryptoJacobi);
cryptoSolovayForm?.addEventListener("submit", runCryptoSolovay);
clearCryptoSolovayButton?.addEventListener("click", clearCryptoSolovay);
cryptoRsaAction?.addEventListener("change", syncRsaForm);
cryptoRsaForm?.addEventListener("submit", runCryptoRsa);
clearCryptoRsaButton?.addEventListener("click", clearCryptoRsa);
cryptoDhAction?.addEventListener("change", syncDhForm);
cryptoDhForm?.addEventListener("submit", runCryptoDh);
clearCryptoDhButton?.addEventListener("click", clearCryptoDh);
challengeForm?.addEventListener("submit", runChallenge);
clearChallengeButton?.addEventListener("click", clearChallenge);

initLorenzSimulation();
initStegoInspector();
initLabFilters();
refreshHealth();
refreshInfo();
refreshCryptoHealth();
refreshCryptoInfo();
syncHmacForm();
syncRsaForm();
syncDhForm();
syncMersenneForm();
validateCatalanInput();
validateFibonacciInput();
validateGcdInputs();
validateNtExplorerInput();
initNtExplorerUrl();

function initZeroTrustLabDemo() {
  const output = document.getElementById("zt-demo-output");
  if (!output) return;
  const defaultMessage = "Click any button above to run live Rust cryptographic verification via lab-api.";

  async function runDemo(path) {
    output.textContent = "Running cryptographic verification on EC2 lab-api...";
    try {
      const res = await fetch(`${API_BASE}${path}`);
      const data = await res.json();
      output.textContent = JSON.stringify(data, null, 2);
    } catch (err) {
      output.textContent = `Request failed: ${err && err.message ? err.message : String(err)}`;
    }
  }

  document.getElementById("run-spdm-valid")?.addEventListener("click", () => runDemo("/v1/security/spdm-demo"));
  document.getElementById("run-spdm-tamper")?.addEventListener("click", () => runDemo("/v1/security/spdm-demo?tamper=true"));
  document.getElementById("run-stverify-valid")?.addEventListener("click", () => runDemo("/v1/security/stverify-demo"));
  document.getElementById("run-stverify-tamper")?.addEventListener("click", () => runDemo("/v1/security/stverify-demo?tamper=true"));
  document.getElementById("clear-zt-demo")?.addEventListener("click", () => {
    output.textContent = defaultMessage;
  });
}

function initResearchGraphExplorer() {
  const form = document.getElementById("graph-explorer-form");
  const statusEl = document.getElementById("graph-status");
  const viewEl = document.getElementById("graph-view");
  if (!form || !statusEl || !viewEl) return;

  const defaultStatus =
    "Choose Catalog, Node neighborhood, or Path finder and click Explore graph to query /crypto-api/v1/factordb/graph.";
  const ssrBase = "https://abhrankan.duckdns.org/crypto-api/factordb";

  const modeTabs = Array.from(document.querySelectorAll("[data-graph-mode]"));
  const levelBtns = Array.from(document.querySelectorAll("[data-graph-level]"));
  const modePanels = {
    catalog: document.getElementById("graph-controls-catalog"),
    node: document.getElementById("graph-controls-node"),
    path: document.getElementById("graph-controls-path"),
  };

  const categorySelect = document.getElementById("graph-category");
  const limitInput = document.getElementById("graph-limit");
  const nodeInput = document.getElementById("graph-node-input");
  const fromInput = document.getElementById("graph-from-input");
  const toInput = document.getElementById("graph-to-input");
  const swapBtn = document.getElementById("graph-swap-btn");
  const runBtn = document.getElementById("graph-run-btn");
  const resetBtn = document.getElementById("graph-reset-btn");
  const ssrLink = document.getElementById("graph-ssr-link");

  const state = {
    mode: "catalog",
    level: "intermediate",
    hasQueried: false,
    requestSeq: 0,
    controller: null,
  };

  function makeEl(tag, className, text) {
    const el = document.createElement(tag);
    if (className) el.className = className;
    if (text !== undefined && text !== null) el.textContent = String(text);
    return el;
  }

  function updateSsrLink() {
    if (!ssrLink) return;
    const params = new URLSearchParams();
    params.set("level", state.level);

    if (state.mode === "path") {
      const fromVal = fromInput?.value.trim() || "";
      const toVal = toInput?.value.trim() || "";
      if (fromVal) params.set("from", fromVal);
      if (toVal) params.set("to", toVal);
      ssrLink.href = `${ssrBase}/graph/path?${params.toString()}`;
      ssrLink.textContent = "Open SVG path";
      return;
    }

    if (state.mode === "node") {
      const nodeVal = nodeInput?.value.trim() || "";
      if (nodeVal) params.set("node", nodeVal);
    } else if (categorySelect?.value && categorySelect.value !== "all") {
      params.set("category", categorySelect.value);
    }
    ssrLink.href = `${ssrBase}/graph?${params.toString()}`;
    ssrLink.textContent = "Open SVG navigator";
  }

  function setMode(nextMode) {
    if (!["catalog", "node", "path"].includes(nextMode)) return;
    state.mode = nextMode;
    for (const tab of modeTabs) {
      const active = tab.dataset.graphMode === nextMode;
      tab.classList.toggle("is-active", active);
      tab.setAttribute("aria-selected", active ? "true" : "false");
    }
    for (const [key, panel] of Object.entries(modePanels)) {
      if (panel) panel.hidden = key !== nextMode;
    }
    updateSsrLink();
  }

  function setLevel(nextLevel, rerun = false) {
    if (!["beginner", "intermediate", "advanced"].includes(nextLevel)) return;
    state.level = nextLevel;
    for (const btn of levelBtns) {
      const active = btn.dataset.graphLevel === nextLevel;
      btn.classList.toggle("is-active", active);
      btn.setAttribute("aria-pressed", active ? "true" : "false");
    }
    updateSsrLink();
    if (rerun && state.hasQueried) {
      runQuery();
    }
  }

  function setStatus(text, statusState = "idle") {
    statusEl.textContent = text;
    if (statusState === "idle") {
      delete statusEl.dataset.state;
    } else {
      statusEl.dataset.state = statusState;
    }
  }

  function buildTargetButton(label, nodeId) {
    if (!nodeId) {
      return makeEl("span", "graph-card-title", label);
    }
    const btn = makeEl("button", "graph-edge-btn", label);
    btn.type = "button";
    btn.dataset.inspectNode = nodeId;
    btn.title = `Inspect ${nodeId}`;
    return btn;
  }

  function renderCatalogView(data) {
    const counts = data.summary?.category_counts || {};
    const countEntries = Object.entries(counts);
    if (countEntries.length > 0) {
      const chipRow = makeEl("div", "graph-chip-row");
      for (const [cat, count] of countEntries) {
        chipRow.append(makeEl("span", "graph-chip", `${cat}: ${count}`));
      }
      viewEl.append(chipRow);
    }

    const nodes = Array.isArray(data.nodes) ? data.nodes : [];
    const nodesHeading = makeEl("h4", "graph-section-heading", `Nodes (${nodes.length})`);
    viewEl.append(nodesHeading);

    if (nodes.length === 0) {
      viewEl.append(makeEl("p", "graph-card-summary", "No nodes matched the selected category filter."));
    } else {
      const grid = makeEl("div", "graph-nodes-grid");
      for (const node of nodes) {
        const cardBtn = makeEl("button", "graph-card graph-node-card-btn");
        cardBtn.type = "button";
        cardBtn.dataset.inspectNode = node.id;

        const top = makeEl("div", "graph-card-top");
        top.append(makeEl("span", "graph-card-title", node.title || node.id));
        top.append(makeEl("span", "graph-chip", node.kind || node.category));

        const idLine = makeEl("span", "graph-node-id", node.id);
        const summaryLine = makeEl("p", "graph-card-summary", node.summary || "");
        cardBtn.append(top, idLine, summaryLine);

        if (Array.isArray(node.facts) && node.facts.length > 0) {
          const factsRow = makeEl("div", "graph-chip-row");
          for (const fact of node.facts.slice(0, 3)) {
            factsRow.append(makeEl("span", "graph-chip", fact));
          }
          cardBtn.append(factsRow);
        }
        grid.append(cardBtn);
      }
      viewEl.append(grid);
    }

    const edges = Array.isArray(data.edges) ? data.edges.slice(0, 12) : [];
    if (edges.length > 0) {
      viewEl.append(makeEl("h4", "graph-section-heading", `Top weighted connections (${edges.length})`));
      const edgeList = makeEl("div", "graph-edge-list");
      for (const edge of edges) {
        const row = makeEl("div", "graph-edge-row");
        const header = makeEl("div", "graph-edge-header");
        const titleGroup = makeEl("div", "graph-chip-row");
        titleGroup.append(buildTargetButton(edge.from, edge.from));
        titleGroup.append(makeEl("span", "graph-card-summary", "→"));
        titleGroup.append(buildTargetButton(`${edge.label} (${edge.to_kind})`, edge.to));
        header.append(titleGroup, makeEl("span", "graph-chip graph-chip--score", `+${edge.score} pts`));
        row.append(header, makeEl("p", "graph-edge-reason", edge.reason || ""));
        edgeList.append(row);
      }
      viewEl.append(edgeList);
    }
  }

  function renderNodeView(data) {
    const active = data.active_node;
    if (active) {
      const hero = makeEl("div", "graph-card");
      const top = makeEl("div", "graph-card-top");
      top.append(makeEl("h4", "graph-card-title", active.title || active.id));
      top.append(makeEl("span", "graph-chip", active.kind || active.category));
      hero.append(
        top,
        makeEl("span", "graph-node-id", active.id),
        makeEl("p", "graph-card-summary", active.summary || ""),
      );
      if (Array.isArray(active.facts) && active.facts.length > 0) {
        const factsRow = makeEl("div", "graph-chip-row");
        for (const fact of active.facts) {
          factsRow.append(makeEl("span", "graph-chip", fact));
        }
        hero.append(factsRow);
      }
      if (active.page_path) {
        const actions = makeEl("div", "lab-actions");
        const pageLink = makeEl("a", "lab-button lab-button--secondary", "Open SSR dossier");
        pageLink.href = `https://abhrankan.duckdns.org/crypto-api${active.page_path}`;
        pageLink.target = "_blank";
        pageLink.rel = "noopener noreferrer";
        actions.append(pageLink);
        hero.append(actions);
      }
      viewEl.append(hero);
    }

    const edges = Array.isArray(data.edges) ? data.edges : [];
    viewEl.append(makeEl("h4", "graph-section-heading", `Scored connections (${edges.length})`));
    if (edges.length === 0) {
      viewEl.append(makeEl("p", "graph-card-summary", "No outgoing edges returned for this node."));
    } else {
      const edgeList = makeEl("div", "graph-edge-list");
      for (const edge of edges) {
        const row = makeEl("div", "graph-edge-row");
        const header = makeEl("div", "graph-edge-header");
        header.append(
          buildTargetButton(`${edge.label} (${edge.to_kind})`, edge.to),
          makeEl("span", "graph-chip graph-chip--score", `+${edge.score} pts`),
        );
        row.append(header);
        if (edge.to) row.append(makeEl("span", "graph-node-id", edge.to));
        row.append(makeEl("p", "graph-edge-reason", edge.reason || ""));
        edgeList.append(row);
      }
      viewEl.append(edgeList);
    }

    const trails = Array.isArray(data.trails) ? data.trails : [];
    if (trails.length > 0) {
      viewEl.append(makeEl("h4", "graph-section-heading", `Suggested research trails (${trails.length})`));
      const trailList = makeEl("div", "graph-trail-list");
      for (const trail of trails) {
        const card = makeEl("div", "graph-trail-card");
        card.append(
          makeEl("h5", "graph-card-title", trail.title),
          makeEl("p", "graph-card-summary", trail.summary),
        );
        if (Array.isArray(trail.steps) && trail.steps.length > 0) {
          const ol = makeEl("ol", "graph-trail-steps");
          for (const step of trail.steps) {
            const li = document.createElement("li");
            const line = makeEl("div", "graph-chip-row");
            line.append(buildTargetButton(`${step.label} (${step.kind})`, step.node_id));
            li.append(line);
            if (step.note) li.append(makeEl("div", "graph-trail-step-note", step.note));
            ol.append(li);
          }
          card.append(ol);
        }
        trailList.append(card);
      }
      viewEl.append(trailList);
    }
  }

  function renderPathView(data) {
    const path = data.path;
    if (!path) {
      viewEl.append(makeEl("p", "graph-card-summary", "Path metadata was missing from the API response."));
      return;
    }
    const headerCard = makeEl("div", "graph-card");
    const top = makeEl("div", "graph-card-top");
    top.append(
      makeEl(
        "h4",
        "graph-card-title",
        path.found
          ? `Route found (${path.hop_count} hop${path.hop_count === 1 ? "" : "s"})`
          : "No connecting route found",
      ),
      makeEl("span", "graph-chip graph-chip--score", `Total score: ${path.total_score}`),
    );
    headerCard.append(top, makeEl("span", "graph-node-id", `${path.from} → ${path.to}`));
    viewEl.append(headerCard);

    const hops = Array.isArray(path.hops) ? path.hops : [];
    if (hops.length > 0) {
      const hopList = makeEl("div", "graph-hop-list");
      hops.forEach((hop, idx) => {
        const card = makeEl("div", "graph-hop-card");
        const hopHeader = makeEl("div", "graph-edge-header");
        const titleRow = makeEl("div", "graph-chip-row");
        titleRow.append(makeEl("span", "graph-chip", `Hop ${idx + 1}`));
        titleRow.append(buildTargetButton(hop.from, hop.from));
        titleRow.append(makeEl("span", "graph-card-summary", "→"));
        titleRow.append(buildTargetButton(`${hop.to_label} (${hop.to_kind})`, hop.to));
        hopHeader.append(titleRow, makeEl("span", "graph-chip graph-chip--score", `+${hop.score} pts`));
        card.append(hopHeader, makeEl("span", "graph-node-id", hop.to), makeEl("p", "graph-edge-reason", hop.reason || ""));
        hopList.append(card);
      });
      viewEl.append(hopList);
    }
  }

  function renderGraphResponse(data) {
    viewEl.replaceChildren();
    if (!data || typeof data !== "object" || !data.mode || !data.summary) {
      setStatus("Received an unexpected Research Graph response format.", "error");
      return;
    }

    const totalNodes = data.summary.total_catalog_nodes ?? 0;
    const returnedNodes = data.summary.returned_nodes ?? 0;
    const returnedEdges = data.summary.returned_edges ?? 0;
    const categoryNote = data.category_filter ? ` · category=${data.category_filter}` : "";
    setStatus(
      `Loaded ${data.mode} view (level=${data.level}${categoryNote}): ${returnedNodes}/${totalNodes} nodes, ${returnedEdges} edges.`,
      "ready",
    );

    if (data.mode === "node") {
      renderNodeView(data);
    } else if (data.mode === "path") {
      renderPathView(data);
    } else {
      renderCatalogView(data);
    }
  }

  async function runQuery() {
    const params = new URLSearchParams();
    params.set("level", state.level);

    if (state.mode === "node") {
      const nodeVal = nodeInput?.value.trim() || "";
      if (!nodeVal) {
        clearTelemetry(statusEl);
        viewEl.replaceChildren();
        setStatus("Enter a node ID (for example workbench:gnfs) before exploring.", "error");
        nodeInput?.focus();
        return;
      }
      params.set("node", nodeVal);
    } else if (state.mode === "path") {
      const fromVal = fromInput?.value.trim() || "";
      const toVal = toInput?.value.trim() || "";
      if (!fromVal || !toVal) {
        clearTelemetry(statusEl);
        viewEl.replaceChildren();
        setStatus("Enter both From node ID and To node ID to solve a research path.", "error");
        (fromVal ? toInput : fromInput)?.focus();
        return;
      }
      params.set("from", fromVal);
      params.set("to", toVal);
    } else {
      const catVal = categorySelect?.value.trim() || "";
      if (catVal) params.set("category", catVal);
      const limitVal = limitInput?.value.trim() || "";
      if (limitVal) params.set("limit", limitVal);
    }

    updateSsrLink();

    if (state.controller) {
      state.controller.abort();
    }
    const controller = new AbortController();
    state.controller = controller;
    const seq = ++state.requestSeq;
    let timedOut = false;
    const timeoutId = setTimeout(() => {
      timedOut = true;
      controller.abort();
    }, 10000);

    state.hasQueried = true;
    setBusy(runBtn, true, "Loading...");
    setStatus(`Querying Research Graph (${state.mode}, level=${state.level})...`, "loading");

    try {
      const data = await fetchCryptoJson(
        `/v1/factordb/graph?${params.toString()}`,
        { signal: controller.signal },
        statusEl,
      );
      if (seq !== state.requestSeq) return;
      renderGraphResponse(data);
    } catch (err) {
      if (seq !== state.requestSeq) return;
      viewEl.replaceChildren();
      if (err && err.name === "AbortError") {
        if (!timedOut) return;
        setStatus("Research Graph request timed out after 10 seconds. Try again or open the SSR navigator.", "error");
        return;
      }
      setStatus(err && err.message ? err.message : "Research Graph request failed.", "error");
    } finally {
      clearTimeout(timeoutId);
      if (seq === state.requestSeq) {
        state.controller = null;
        setBusy(runBtn, false);
      }
    }
  }

  for (const tab of modeTabs) {
    tab.addEventListener("click", () => {
      setMode(tab.dataset.graphMode);
    });
  }

  for (const btn of levelBtns) {
    btn.addEventListener("click", () => {
      setLevel(btn.dataset.graphLevel, true);
    });
  }

  form.addEventListener("submit", (event) => {
    event.preventDefault();
    runQuery();
  });

  swapBtn?.addEventListener("click", () => {
    if (!fromInput || !toInput) return;
    const tmp = fromInput.value;
    fromInput.value = toInput.value;
    toInput.value = tmp;
    updateSsrLink();
  });

  resetBtn?.addEventListener("click", () => {
    if (state.controller) {
      state.controller.abort();
      state.controller = null;
    }
    state.requestSeq += 1;
    state.hasQueried = false;
    setBusy(runBtn, false);
    if (categorySelect) categorySelect.value = "workbench";
    if (limitInput) limitInput.value = "12";
    if (nodeInput) nodeInput.value = "";
    if (fromInput) fromInput.value = "";
    if (toInput) toInput.value = "";
    setMode("catalog");
    setLevel("intermediate", false);
    clearTelemetry(statusEl);
    viewEl.replaceChildren();
    setStatus(defaultStatus, "idle");
  });

  for (const btn of document.querySelectorAll("[data-graph-preset-node]")) {
    btn.addEventListener("click", () => {
      if (nodeInput) nodeInput.value = btn.dataset.graphPresetNode || "";
      setMode("node");
      runQuery();
    });
  }

  for (const btn of document.querySelectorAll("[data-graph-preset-from]")) {
    btn.addEventListener("click", () => {
      if (fromInput) fromInput.value = btn.dataset.graphPresetFrom || "";
      if (toInput) toInput.value = btn.dataset.graphPresetTo || "";
      setMode("path");
      runQuery();
    });
  }

  viewEl.addEventListener("click", (event) => {
    const target = event.target instanceof Element ? event.target.closest("[data-inspect-node]") : null;
    if (!target) return;
    const nextNodeId = target.getAttribute("data-inspect-node");
    if (!nextNodeId) return;
    if (nodeInput) nodeInput.value = nextNodeId;
    setMode("node");
    runQuery();
  });

  categorySelect?.addEventListener("change", updateSsrLink);
  nodeInput?.addEventListener("input", updateSsrLink);
  fromInput?.addEventListener("input", updateSsrLink);
  toInput?.addEventListener("input", updateSsrLink);

  updateSsrLink();
}

initZeroTrustLabDemo();
initResearchGraphExplorer();
