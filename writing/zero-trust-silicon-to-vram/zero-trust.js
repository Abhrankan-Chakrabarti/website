
        (function () {
            const DATA = {
                l1: {
                    heading: "Layer 1 & 2: Silicon RoT & PCIe SPDM 1.2/1.3 Attestation",
                    repo: "https://github.com/foxhackerzdevs/spdm-attest",
                    perf: "Criterion: 761.45 ns SPDM parse · 6.18 ms full P-384 + DICE verify",
                    normal: {
                        verdict: "ATTESTATION PASSED (EXIT 0)",
                        ok: true,
                        desc: "GPU DICE certificate chain validates up to Manufacturer Root CA. Fresh 32-byte nonce and 4 firmware/VBIOS PCR blocks match golden manifest; KMS releases volume key.",
                        log: "SPDM Version : 0x12 (ECDSA-NIST-P384)\nCert Chain   : VALID (Leaf -> Root CA)\nReplay Nonce : MATCH\nMeasurements : [ROM: OK] [Microcode: OK] [PCIe-CC: OK] [VBIOS: OK]"
                    },
                    attack: {
                        verdict: "KMS KEY RELEASE BLOCKED (EXIT 1)",
                        ok: false,
                        desc: "Simulated attack: Host attempts to boot with downgraded VBIOS or replayed quote. spdm-attest rejects the quote before KMS unwraps any tenant decryption keys.",
                        log: "[FAIL] MeasurementIntegrityFailure: [Block 4] VBIOS Firmware MISMATCH\n  Actual  : 99a4...e810 (downgraded / unsigned)\n  Expected: 700d...40f5 (golden_h100.json)\nAction: Aborting KMS key release."
                    }
                },
                l3: {
                    heading: "Layer 3: Driver-Level eBPF/XDP Fabric & RoCEv2 Guard",
                    repo: "https://github.com/foxhackerzdevs/enclave-xdp",
                    perf: "Go Bench: 16.61 ns/op RoCEv2 BTH opcode check · Kernel BPF_MAP_TYPE_LPM_TRIE",
                    normal: {
                        verdict: "XDP_PASS (LINE-RATE FABRIC)",
                        ok: true,
                        desc: "East-west RoCEv2 (UDP/4791) tensor traffic originates from allowlisted cluster subnet. Kernel XDP returns XDP_PASS at driver level with zero userspace copy.",
                        log: "NIC Hook     : enclave_xdp_guard (XDP_DRV)\nFlow         : 10.24.1.12:45000 -> 10.24.1.18:4791 (RoCEv2 BTH 0x0A)\nLPM Trie     : 10.24.0.0/16 -> TRUSTED\nVerdict      : XDP_PASS (0 ringbuf alerts)"
                    },
                    attack: {
                        verdict: "XDP_DROP (ALERT STREAMED)",
                        ok: false,
                        desc: "Simulated attack: Compromised inference pod attempts external model exfiltration or cross-tenant RDMA Write. Dropped at NIC driver before hitting kernel TCP/IP stack.",
                        log: "{\"severity\":\"HIGH\",\"type\":\"ROCEV2_UNAUTHORIZED_RDMA_OPCODE\",\n \"action\":\"XDP_DROP\",\"src_ip\":\"198.51.100.42\",\"dst_ip\":\"10.24.1.18\",\n \"dst_port\":4791,\"roce_opcode\":\"RC_RDMA_WRITE_ONLY (0x0a)\"}"
                    }
                },
                l4: {
                    heading: "Layer 4: Parallel .safetensors Pre-Load Artifact Gate",
                    repo: "https://github.com/foxhackerzdevs/stverify",
                    perf: "Criterion: 2.00 GiB/s parallel verify (Rayon) · ~1.5 MB FROM scratch",
                    normal: {
                        verdict: "VERIFIED ALL SHARDS (EXIT 0)",
                        ok: true,
                        desc: "Ed25519 signature over canonical manifest verified. Rayon streams all .safetensors shards in 64 KB buffers across CPU cores; vLLM mounts weights read-only into VRAM.",
                        log: "Manifest Sig : Ed25519 VALID (UID 65532 FROM scratch gate)\nFraming Check: 8-byte LE header <= 100 MB cap OK\n[OK] VERIFIED ALL 30 SHARDS IN /models/llama-3-70b-instruct/ (2.00 GiB/s)"
                    },
                    attack: {
                        verdict: "POD STARTUP ABORTED (EXIT 2)",
                        ok: false,
                        desc: "Simulated attack: Supply-chain tampering modifies 1 byte in shard 14 or injects an unmanifested rogue file. InitContainer exits 2; GPU VRAM is never allocated.",
                        log: "[FAIL] SHARD MISMATCH IN /models/llama-3-70b-instruct:\n  model-00014-of-00030.safetensors: SHA-256 digest mismatch\nAction: InitContainer stverify-gate exited 2. vLLM blocked."
                    }
                },
                k8s: {
                    heading: "Unified Deployment: sovereign-ai-guard Helm v3 Stack",
                    repo: "https://github.com/foxhackerzdevs/sovereign-ai-guard",
                    perf: "OCI Chart: oci://ghcr.io/foxhackerzdevs/sovereign-ai-guard:0.2.0 · Mutating Webhook",
                    normal: {
                        verdict: "POD READY (ALL 4 LAYERS ENFORCED)",
                        ok: true,
                        desc: "Sequential initContainers gate boot (spdm-attest -> stverify) while enclave-xdp runs continuously on every GPU node, exporting Prometheus metrics on :9090.",
                        log: "1. DaemonSet     : enclave-xdp (Running on eth0, :9090/metrics)\n2. InitContainer : spdm-attest-gate  -> Completed (Exit 0)\n3. InitContainer : stverify-gate     -> Completed (Exit 0)\n4. Container     : vllm-inference    -> Running (4x NVIDIA GPU)"
                    },
                    attack: {
                        verdict: "INIT:ERROR (ZERO-TRUST FAIL-CLOSED)",
                        ok: false,
                        desc: "Fail-closed enforcement: If any hardware quote, cert chain, or tensor shard fails verification, Kubernetes holds the Pod in Init:Error and never schedules GPU inference.",
                        log: "1. DaemonSet     : enclave-xdp       -> Dropping rogue egress (XDP_DROP)\n2. InitContainer : spdm-attest-gate  -> Completed (Exit 0)\n3. InitContainer : stverify-gate     -> Error (Exit 2)\n4. Container     : vllm-inference    -> PodInitializing (BLOCKED)"
                    }
                }
            };

            let currentLayer = "l1";
            let currentMode = "normal";

            const layerBtns = document.querySelectorAll(".zt-layer-btn");
            const modeBtns = document.querySelectorAll(".zt-mode-btn");
            const elHeading = document.getElementById("zt-heading");
            const elVerdict = document.getElementById("zt-verdict");
            const elDesc = document.getElementById("zt-desc");
            const elTelemetry = document.getElementById("zt-telemetry");
            const elPerf = document.getElementById("zt-perf");
            const elLink = document.getElementById("zt-link");

            function render() {
                const layer = DATA[currentLayer];
                const state = layer[currentMode];
                elHeading.textContent = layer.heading;
                elVerdict.textContent = state.verdict;
                elVerdict.className = "zt-verdict " + (state.ok ? "ok" : "block");
                elDesc.textContent = state.desc;
                elTelemetry.textContent = state.log;
                elPerf.textContent = layer.perf;
                elLink.href = layer.repo;

                layerBtns.forEach(function (b) {
                    b.setAttribute("aria-selected", b.dataset.layer === currentLayer ? "true" : "false");
                });
                modeBtns.forEach(function (b) {
                    b.setAttribute("aria-pressed", b.dataset.mode === currentMode ? "true" : "false");
                });
            }

            layerBtns.forEach(function (btn) {
                btn.addEventListener("click", function () {
                    currentLayer = btn.dataset.layer;
                    render();
                });
            });

            modeBtns.forEach(function (btn) {
                btn.addEventListener("click", function () {
                    currentMode = btn.dataset.mode;
                    render();
                });
            });

            render();
        })();
    