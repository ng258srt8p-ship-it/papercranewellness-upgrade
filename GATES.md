# Gates: client QA feedback — Papercrane Wellness copy/layout sweep

Scope: implement the 54 settled client-QA copy/layout changes (the 25 numbered annotations, the footer email-overflow fix, the second annotation batch: hero credentials, help cards, modality removal, CTA copy, footer policies/badges, the third batch: footer contact/centering/labels, hero image and eyebrow, the welcome-section photo removal, and the fourth batch: home name-card removal, welcome intro, and the About-page sweep) plus a clean production build, each verified by one observable outcome in tests/qa-feedback.spec.ts against the :5174 preview build.

Notes:
- Every change gate runs its one Playwright test from tests/qa-feedback.spec.ts (`-g "change N:"`) against the built site served at http://localhost:5174. The spec blocks the live CMS API so the bundled src/data/site.ts copy is what renders (the CMS still serves pre-QA content).
- Run `npm run build` before verifying so dist/ is current; G26 re-runs the build as the build gate.
- gate ids G1..G25 map 1:1 to the numbered changes; G26 is the build gate; G27 covers the follow-up footer email-overflow annotation (Dec 5); G28–G32 cover the second annotation batch (Dec 5); G33–G37 cover the third annotation batch (Dec 5); G38 covers the welcome-section photo removal (Dec 5); G39–G55 cover the fourth batch (Dec 5).

- [x] G1: hero paragraph swaps the video-game sentence for the running-in-place copy
  CHECK: BASE_URL=http://localhost:5174 npx playwright test tests/qa-feedback.spec.ts -g "change 1:"
  EXPECT: 1 passed
  EVIDENCE: automatic-evidence=v1; definition-sha256=6aa547eb8e01a9eeb9d33e068e9b3262597f35036a784dd61aaea7ff5aea7c4d; exit=0; EXPECT=matched; output-sha256=8764dfc43aa95120cdabd63fcc73e11ec406daf600fb291fe79a56384ae381d6; output-bytes=189; shell=/bin/sh; cwd=/Users/georgetozer/Development/Papercrane Wellness; path=9f8a23314abf/24 entries

- [x] G2: hero CTA text link reads "Explore Areas of Interest"
  CHECK: BASE_URL=http://localhost:5174 npx playwright test tests/qa-feedback.spec.ts -g "change 2:"
  EXPECT: 1 passed
  EVIDENCE: automatic-evidence=v1; definition-sha256=f2b2021a1a20a3e9d1327a12bf009070433dbe32d7316c52a111a7b2e9a4e9b2; exit=0; EXPECT=matched; output-sha256=995ef23bcc6aa8094089b3ec16e22e68f02283d223ff97df63851483d5322b0c; output-bytes=167; shell=/bin/sh; cwd=/Users/georgetozer/Development/Papercrane Wellness; path=9f8a23314abf/24 entries

- [x] G3: home section heading reads "Life can be better."
  CHECK: BASE_URL=http://localhost:5174 npx playwright test tests/qa-feedback.spec.ts -g "change 3:"
  EXPECT: 1 passed
  EVIDENCE: automatic-evidence=v1; definition-sha256=25a6a4e652cd5720ba2a8f7a5e2477d997d56b62607601a0c877fec728f75683; exit=0; EXPECT=matched; output-sha256=8c5bec26e7e3d9b4056e4a38d846789ed8f4c87a6e20c02a893bee0729e8368f; output-bytes=163; shell=/bin/sh; cwd=/Users/georgetozer/Development/Papercrane Wellness; path=9f8a23314abf/24 entries

- [x] G4: welcome paragraph drops "relax completely" and "level-up"
  CHECK: BASE_URL=http://localhost:5174 npx playwright test tests/qa-feedback.spec.ts -g "change 4:"
  EXPECT: 1 passed
  EVIDENCE: automatic-evidence=v1; definition-sha256=42d96d6ad89bc0d44836908d36981932431c4bf38361016bf2f7c8a3b727b041; exit=0; EXPECT=matched; output-sha256=c3318404344467ee09c6ca2a22b951517f09eaa7aba0a29ae8d8d9224f37a55d; output-bytes=172; shell=/bin/sh; cwd=/Users/georgetozer/Development/Papercrane Wellness; path=9f8a23314abf/24 entries

- [x] G5: specialties heading reads "How can I help?"
  CHECK: BASE_URL=http://localhost:5174 npx playwright test tests/qa-feedback.spec.ts -g "change 5:"
  EXPECT: 1 passed
  EVIDENCE: automatic-evidence=v1; definition-sha256=0ceadcb96faa1aa5e2886601b2e40e6fd6ac313c5afb5bc37368897a592a27c6; exit=0; EXPECT=matched; output-sha256=66d5ccba70a7e4519a8d6d37bf1ea174fd5196f8895a6e6d8c1df093687c5042; output-bytes=158; shell=/bin/sh; cwd=/Users/georgetozer/Development/Papercrane Wellness; path=9f8a23314abf/24 entries

- [x] G6: specialties subtitle paragraph is removed from home
  CHECK: BASE_URL=http://localhost:5174 npx playwright test tests/qa-feedback.spec.ts -g "change 6:"
  EXPECT: 1 passed
  EVIDENCE: automatic-evidence=v1; definition-sha256=19dd79def9e30a71fc24b2306c06c7555df905f65b7aafde4f247f7f6ad442d2; exit=0; EXPECT=matched; output-sha256=399b193b9d82868795fcea3d354400e9f66b97d235e0cf49d68ae398152efaf4; output-bytes=166; shell=/bin/sh; cwd=/Users/georgetozer/Development/Papercrane Wellness; path=9f8a23314abf/24 entries

- [x] G7: home specialties grid drops the Neurodivergent and Individual cards
  CHECK: BASE_URL=http://localhost:5174 npx playwright test tests/qa-feedback.spec.ts -g "change 7:"
  EXPECT: 1 passed
  EVIDENCE: automatic-evidence=v1; definition-sha256=a4354200a3ab864ee2ed1d14c0f71912069329c3e5531561646fcbbf6879076f; exit=0; EXPECT=matched; output-sha256=5c8e02853e4b428987456bb884b8146935f9d2ea8598bd9fafa190f5a61bfd6c; output-bytes=181; shell=/bin/sh; cwd=/Users/georgetozer/Development/Papercrane Wellness; path=9f8a23314abf/24 entries

- [x] G8: home modalities list drops Trauma-Informed Yoga
  CHECK: BASE_URL=http://localhost:5174 npx playwright test tests/qa-feedback.spec.ts -g "change 8:"
  EXPECT: 1 passed
  EVIDENCE: automatic-evidence=v1; definition-sha256=11f153f6a49b94826bb9fa613e5306b636a689aab4dea727ca45b335f3ce3753; exit=0; EXPECT=matched; output-sha256=1cf4f963abd4a1666372a783f94ec214e7236b3dcfd481edf574ea9916c04e70; output-bytes=161; shell=/bin/sh; cwd=/Users/georgetozer/Development/Papercrane Wellness; path=9f8a23314abf/24 entries

- [x] G9: MeetRebekah section drops portrait, heading and intro paragraph; link reads "About Rebekah"
  CHECK: BASE_URL=http://localhost:5174 npx playwright test tests/qa-feedback.spec.ts -g "change 9:"
  EXPECT: 1 passed
  EVIDENCE: automatic-evidence=v1; definition-sha256=a30178f7ff2bb8acc8996a613cec060656e18121d709b29094c073a345641255; exit=0; EXPECT=matched; output-sha256=4c21d275903bc902208d93a81513bc1e080b801d68afc050f6ca62e1b136ee8e; output-bytes=199; shell=/bin/sh; cwd=/Users/georgetozer/Development/Papercrane Wellness; path=9f8a23314abf/24 entries

- [x] G10: home "As seen on" press strip is removed
  CHECK: BASE_URL=http://localhost:5174 npx playwright test tests/qa-feedback.spec.ts -g "change 10:"
  EXPECT: 1 passed
  EVIDENCE: automatic-evidence=v1; definition-sha256=a9f3b8899ea0effa9e3f781e5319e1bb3e728e017476ec82b0aa38bad7141702; exit=0; EXPECT=matched; output-sha256=ecde76ad02b349a16139fdf63d4a8b95abda8bb68ee2fa76c3f877937d179679; output-bytes=157; shell=/bin/sh; cwd=/Users/georgetozer/Development/Papercrane Wellness; path=9f8a23314abf/24 entries

- [x] G11: site-wide CTA default title reads "You don't have to do this alone."
  CHECK: BASE_URL=http://localhost:5174 npx playwright test tests/qa-feedback.spec.ts -g "change 11:"
  EXPECT: 1 passed
  EVIDENCE: automatic-evidence=v1; definition-sha256=726e40bae5e635c4bbb75473a935e736ee9369dc253e4b6879427074ca77c19b; exit=0; EXPECT=matched; output-sha256=f6b863e88c32f2d6bae6d1403148eaa65003c62cc9f571b0a6ea1bf544764a27; output-bytes=185; shell=/bin/sh; cwd=/Users/georgetozer/Development/Papercrane Wellness; path=9f8a23314abf/24 entries

- [x] G12: footer drops the crane-mark heading blurb and Book button column
  CHECK: BASE_URL=http://localhost:5174 npx playwright test tests/qa-feedback.spec.ts -g "change 12:"
  EXPECT: 1 passed
  EVIDENCE: automatic-evidence=v1; definition-sha256=648959e4368e5f88db6c7cfaf6c05834dd70e5d08efb1980dcc9d9db8f9e67d5; exit=0; EXPECT=matched; output-sha256=a80515c8eb37c9c09a49354ff1e60aeccbbab37d4f575d958c2786abf48dcf0a; output-bytes=181; shell=/bin/sh; cwd=/Users/georgetozer/Development/Papercrane Wellness; path=9f8a23314abf/24 entries

- [x] G13: footer Services column lists Individual Therapy and Clinical Supervision
  CHECK: BASE_URL=http://localhost:5174 npx playwright test tests/qa-feedback.spec.ts -g "change 13:"
  EXPECT: 1 passed
  EVIDENCE: automatic-evidence=v1; definition-sha256=35543e506e54708f3fd77c0d63623aff60e2eed0783e28af921c1e4880e45f54; exit=0; EXPECT=matched; output-sha256=53015d7ca96d6f88725a9f73d771507a16267061d2ccea9aa303275a51abaeb6; output-bytes=189; shell=/bin/sh; cwd=/Users/georgetozer/Development/Papercrane Wellness; path=9f8a23314abf/24 entries

- [x] G14: footer Reach column drops the virtual-therapy line
  CHECK: BASE_URL=http://localhost:5174 npx playwright test tests/qa-feedback.spec.ts -g "change 14:"
  EXPECT: 1 passed
  EVIDENCE: automatic-evidence=v1; definition-sha256=7e6bb5de6ea2d5048861227d17d8cd59057f0d26dc21558dadbfb15a8c1ee54c; exit=0; EXPECT=matched; output-sha256=b67b4f17bb75aeb3d0ac18c7029bb6efb75e1e61ed7a751576c745e6fed75c8d; output-bytes=167; shell=/bin/sh; cwd=/Users/georgetozer/Development/Papercrane Wellness; path=9f8a23314abf/24 entries

- [x] G15: site email is concierge@papercranewellness.com
  CHECK: BASE_URL=http://localhost:5174 npx playwright test tests/qa-feedback.spec.ts -g "change 15:"
  EXPECT: 1 passed
  EVIDENCE: automatic-evidence=v1; definition-sha256=0b91f3ef17277293d1de1b2b211ba6fe9e2cd1052d57346f84a48c3d8a2bf738; exit=0; EXPECT=matched; output-sha256=4d6227abe1ab85f8e829efbff22307e74d2540edaa640f72936f9b5fa6684c4f; output-bytes=163; shell=/bin/sh; cwd=/Users/georgetozer/Development/Papercrane Wellness; path=9f8a23314abf/24 entries

- [x] G16: office address reads Suite #106 in site data and the FAQ answer
  CHECK: BASE_URL=http://localhost:5174 npx playwright test tests/qa-feedback.spec.ts -g "change 16:"
  EXPECT: 1 passed
  EVIDENCE: automatic-evidence=v1; definition-sha256=ba7498fd44a2a229064ebfd952c5a1aa45c40e06de9dc9fb55b96990257c2185; exit=0; EXPECT=matched; output-sha256=d62270914176d2a268bb1cb08dbc819dc3b3103b2f4235e3b2a34eb4310dcbb7; output-bytes=180; shell=/bin/sh; cwd=/Users/georgetozer/Development/Papercrane Wellness; path=9f8a23314abf/24 entries

- [x] G17: footer REACH lists phone and fax instead of the insurance line
  CHECK: BASE_URL=http://localhost:5174 npx playwright test tests/qa-feedback.spec.ts -g "change 17:"
  EXPECT: 1 passed
  EVIDENCE: automatic-evidence=v1; definition-sha256=80392d56c4842b2f7e1d5af4eba8f81677540c102d0867eed1575f623228a813; exit=0; EXPECT=matched; output-sha256=a5ad3843a24f59fabd9725e1612cc3688af6be0bb48c455f048e0aabaab2564e; output-bytes=179; shell=/bin/sh; cwd=/Users/georgetozer/Development/Papercrane Wellness; path=9f8a23314abf/24 entries

- [x] G18: trauma specialty title reads "Trauma and PTSD treatment"
  CHECK: BASE_URL=http://localhost:5174 npx playwright test tests/qa-feedback.spec.ts -g "change 18:"
  EXPECT: 1 passed
  EVIDENCE: automatic-evidence=v1; definition-sha256=3bd18d955688805e6b916ff5366bd7720150fde68e652e8d0b59148cf41d1c09; exit=0; EXPECT=matched; output-sha256=e7b8eb03f453efd3f506d328ba52887bef1bc64c1dc72a76fe06c2d54c4ac29f; output-bytes=172; shell=/bin/sh; cwd=/Users/georgetozer/Development/Papercrane Wellness; path=9f8a23314abf/24 entries

- [x] G19: trauma specialty short copy lists Cognitive Processing Therapy
  CHECK: BASE_URL=http://localhost:5174 npx playwright test tests/qa-feedback.spec.ts -g "change 19:"
  EXPECT: 1 passed
  EVIDENCE: automatic-evidence=v1; definition-sha256=15ad446aa2820ba55654e1e488939bf7a8469652fa64977757a8bd6763e3e510; exit=0; EXPECT=matched; output-sha256=c9a28d07bb3b9ff5b4cb40e33b3ce9a8a7bfc61205a37572ad2c0101b11f03f3; output-bytes=179; shell=/bin/sh; cwd=/Users/georgetozer/Development/Papercrane Wellness; path=9f8a23314abf/24 entries

- [x] G20: shared nav label reads "Areas of Interest"
  CHECK: BASE_URL=http://localhost:5174 npx playwright test tests/qa-feedback.spec.ts -g "change 20:"
  EXPECT: 1 passed
  EVIDENCE: automatic-evidence=v1; definition-sha256=518d2ee2d686000bacf0e29619586ea53e4c97d47da548caff0a557e0b2aeda1; exit=0; EXPECT=matched; output-sha256=840893df9dcc25e40fd5d0c3dc4d391f02f95e96070a20512c2f5460dfb2c219; output-bytes=159; shell=/bin/sh; cwd=/Users/georgetozer/Development/Papercrane Wellness; path=9f8a23314abf/24 entries

- [x] G21: FAQ insurance answer lists all five carriers
  CHECK: BASE_URL=http://localhost:5174 npx playwright test tests/qa-feedback.spec.ts -g "change 21:"
  EXPECT: 1 passed
  EVIDENCE: automatic-evidence=v1; definition-sha256=fb5ae169c3bee9ce3931f84f38ef4d400fd2c8ecc2978761ac825ec21614372e; exit=0; EXPECT=matched; output-sha256=77aaba973a7770f98c5469851b451c5bbf988033f1ab670b381b6d8033c7ff88; output-bytes=161; shell=/bin/sh; cwd=/Users/georgetozer/Development/Papercrane Wellness; path=9f8a23314abf/24 entries

- [x] G22: /faq meta description lists all five carriers
  CHECK: BASE_URL=http://localhost:5174 npx playwright test tests/qa-feedback.spec.ts -g "change 22:"
  EXPECT: 1 passed
  EVIDENCE: automatic-evidence=v1; definition-sha256=67d56afce0b5816a509b9a7e307b437d1615f906e5fbd00b9b1d997d76a0e98c; exit=0; EXPECT=matched; output-sha256=1a3f3f964abbc0353cf306b5ed59c8229be8c14a2049faf8a2179d52e1df69eb; output-bytes=162; shell=/bin/sh; cwd=/Users/georgetozer/Development/Papercrane Wellness; path=9f8a23314abf/24 entries

- [x] G23: Contact booking card insurance lists all five carriers
  CHECK: BASE_URL=http://localhost:5174 npx playwright test tests/qa-feedback.spec.ts -g "change 23:"
  EXPECT: 1 passed
  EVIDENCE: automatic-evidence=v1; definition-sha256=7b6836cf04febbde7987bd22ebbe261ff663c6830f24292d67ce6a9d37a8656e; exit=0; EXPECT=matched; output-sha256=3adc8b1197038d0fb840937dc13edb0bde16d84b4bcb45cafb5c9458f5c7addb; output-bytes=171; shell=/bin/sh; cwd=/Users/georgetozer/Development/Papercrane Wellness; path=9f8a23314abf/24 entries

- [x] G24: FAQ hero meta lists all five carriers
  CHECK: BASE_URL=http://localhost:5174 npx playwright test tests/qa-feedback.spec.ts -g "change 24:"
  EXPECT: 1 passed
  EVIDENCE: automatic-evidence=v1; definition-sha256=bf4d71c414f81c8776921fc34182f9f0bca6d517a6a68d8fdbbe8a05d9016b0c; exit=0; EXPECT=matched; output-sha256=1b4f50b4590b2341ae025fbdffff0e2b7d0d7a14f9fecdec03fc85d07a9f0121; output-bytes=154; shell=/bin/sh; cwd=/Users/georgetozer/Development/Papercrane Wellness; path=9f8a23314abf/24 entries

- [x] G25: insurance copy lists all five carriers (contact page)
  CHECK: BASE_URL=http://localhost:5174 npx playwright test tests/qa-feedback.spec.ts -g "change 25:"
  EXPECT: 1 passed
  EVIDENCE: automatic-evidence=v1; definition-sha256=0502bb979801c9902472c47b282036677b4658aa599045743855e9e973ede5eb; exit=0; EXPECT=matched; output-sha256=5a41f2a6166a62c75b6049b5b534500d3b8b531d9f17d172b3b8ed68bced83e5; output-bytes=170; shell=/bin/sh; cwd=/Users/georgetozer/Development/Papercrane Wellness; path=9f8a23314abf/24 entries

- [x] G26: production build succeeds with the compliance check clean
  CHECK: npm run build
  EXPECT: compliance-check: dist/ clean
  EVIDENCE: automatic-evidence=v1; definition-sha256=6da67725654100baecdadd41137b0a7dd44367316dcad01ae30046f2bfa93e13; exit=0; EXPECT=matched; output-sha256=3c16acb864d186c2b19219a7fda3fe50a4077b78eb4a40137e6d7de7b5f0bde4; output-bytes=638; shell=/bin/sh; cwd=/Users/georgetozer/Development/Papercrane Wellness; path=9f8a23314abf/24 entries

- [x] G27: footer email link wraps inside its column at narrow widths
  CHECK: BASE_URL=http://localhost:5174 npx playwright test tests/qa-feedback.spec.ts -g "change 26:"
  EXPECT: 1 passed
  EVIDENCE: automatic-evidence=v1; definition-sha256=652be9fb60244c2eb8e2cd7c55ad97ee1409fde6fd0a26954fdcfd69b8bbf4e3; exit=0; EXPECT=matched; output-sha256=62702738e7db660a989a8471bcd0166da3b547ef334558b2081bda493329c7c4; output-bytes=175; shell=/bin/sh; cwd=/Users/georgetozer/Development/Papercrane Wellness; path=9f8a23314abf/24 entries

- [x] G28: old hero credential line is gone (card removed in change 38)
  CHECK: BASE_URL=http://localhost:5174 npx playwright test tests/qa-feedback.spec.ts -g "change 27:"
  EXPECT: 1 passed
  EVIDENCE: automatic-evidence=v1; definition-sha256=ba649bcca50aa8bc8e7e418e0d4a3270c4158ab0658070393e15516b61065826; exit=0; EXPECT=matched; output-sha256=fd55030c73391a0516d9705ec93d843377f89e4f8e7b50a8d9d4492fceeb9d30; output-bytes=149; shell=/bin/sh; cwd=/Users/georgetozer/Development/Papercrane Wellness; path=9f8a23314abf/24 entries

- [x] G29: help section adds depression/anxiety and life-challenges cards
  CHECK: BASE_URL=http://localhost:5174 npx playwright test tests/qa-feedback.spec.ts -g "change 28:"
  EXPECT: 1 passed
  EVIDENCE: automatic-evidence=v1; definition-sha256=4d61106767f266324818e56303978bd642205420587b95c87962c7fb3a48656b; exit=0; EXPECT=matched; output-sha256=c389d4385e377ef8c1fbed64a60990181ccbea6db14cb1b32b592d8ed618edf2; output-bytes=179; shell=/bin/sh; cwd=/Users/georgetozer/Development/Papercrane Wellness; path=9f8a23314abf/24 entries

- [x] G30: home no longer renders the modalities section
  CHECK: BASE_URL=http://localhost:5174 npx playwright test tests/qa-feedback.spec.ts -g "change 29:"
  EXPECT: 1 passed
  EVIDENCE: automatic-evidence=v1; definition-sha256=bb1f4abcea446aa01b367e5b1877032b95e64702c1b3be38b7c9f10c132077ee; exit=0; EXPECT=matched; output-sha256=fe1ad9add760e381f2e0e3e45a980bd4f1ebc5491db2c274ae2d6561c3b0ab29; output-bytes=162; shell=/bin/sh; cwd=/Users/georgetozer/Development/Papercrane Wellness; path=9f8a23314abf/24 entries

- [x] G31: CTA paragraph drops "no paperwork"
  CHECK: BASE_URL=http://localhost:5174 npx playwright test tests/qa-feedback.spec.ts -g "change 30:"
  EXPECT: 1 passed
  EVIDENCE: automatic-evidence=v1; definition-sha256=bddea6e09f830571f9835601a166686482e2fa27736bb9ac72a9ead7bf15c7cb; exit=0; EXPECT=matched; output-sha256=fbfa72d47558c2e5a637ba107d5bf5a92af981c67e20bb1c568c3fad858fc2b4; output-bytes=151; shell=/bin/sh; cwd=/Users/georgetozer/Development/Papercrane Wellness; path=9f8a23314abf/24 entries

- [x] G32: footer carries policy links, good-faith-estimate notice and badges on every page
  CHECK: BASE_URL=http://localhost:5174 npx playwright test tests/qa-feedback.spec.ts -g "change 31:"
  EXPECT: 1 passed
  EVIDENCE: automatic-evidence=v1; definition-sha256=e53927990286f609b312324204d53f77d838a252cd7fe6429d851725d70d3f2d; exit=0; EXPECT=matched; output-sha256=427243546f94a3a62e5a80c408082c79598745e3eb7527d0fe6cc775b11ff2db; output-bytes=183; shell=/bin/sh; cwd=/Users/georgetozer/Development/Papercrane Wellness; path=9f8a23314abf/24 entries

- [x] G33: footer crisis box is removed
  CHECK: BASE_URL=http://localhost:5174 npx playwright test tests/qa-feedback.spec.ts -g "change 32:"
  EXPECT: 1 passed
  EVIDENCE: automatic-evidence=v1; definition-sha256=fc642302a44c3360aedc115a7a062cf0f57282e33aea22a48efc0f9876564819; exit=0; EXPECT=matched; output-sha256=80120771d48019321d1ec3609a681028bc9cd995f6bfa0f37fc38d7df44983bd; output-bytes=145; shell=/bin/sh; cwd=/Users/georgetozer/Development/Papercrane Wellness; path=9f8a23314abf/24 entries

- [x] G34: footer policy block is centered
  CHECK: BASE_URL=http://localhost:5174 npx playwright test tests/qa-feedback.spec.ts -g "change 33:"
  EXPECT: 1 passed
  EVIDENCE: automatic-evidence=v1; definition-sha256=80caa8e4fa49cbcd1d9bd7e64d3df2e2b3a0835714ebc6e27443316ecd96bd79; exit=0; EXPECT=matched; output-sha256=7f7be09de979cd1fadf94f20bfb5a82f1b0c120d68cddba1fcf2ae5ad84b02a6; output-bytes=148; shell=/bin/sh; cwd=/Users/georgetozer/Development/Papercrane Wellness; path=9f8a23314abf/24 entries

- [x] G35: footer practice link reads "Clinical Focus"
  CHECK: BASE_URL=http://localhost:5174 npx playwright test tests/qa-feedback.spec.ts -g "change 34:"
  EXPECT: 1 passed
  EVIDENCE: automatic-evidence=v1; definition-sha256=47ba5a4fee14d19f3fcf03c3c1926fb9f265f1e9584da9cdae46696db8f78b47; exit=0; EXPECT=matched; output-sha256=2b8000c645fe92f53d71a3a034d0941d015d75470adac7416e96569b50a4c430; output-bytes=160; shell=/bin/sh; cwd=/Users/georgetozer/Development/Papercrane Wellness; path=9f8a23314abf/24 entries

- [x] G36: home hero shows the therapy-space image, not the portrait
  CHECK: BASE_URL=http://localhost:5174 npx playwright test tests/qa-feedback.spec.ts -g "change 35:"
  EXPECT: 1 passed
  EVIDENCE: automatic-evidence=v1; definition-sha256=045641f86e61b9e75ab85d6bb0d16bae07bbf36a10e1d69b55e6f4fc89c76b83; exit=0; EXPECT=matched; output-sha256=bed854f0bf54bc175f01fa3e4a04614003f9db87efab22207c0ef2e71ef80932; output-bytes=174; shell=/bin/sh; cwd=/Users/georgetozer/Development/Papercrane Wellness; path=9f8a23314abf/24 entries

- [x] G37: hero eyebrow reads "Counseling in Mount Pleasant, SC"
  CHECK: BASE_URL=http://localhost:5174 npx playwright test tests/qa-feedback.spec.ts -g "change 36:"
  EXPECT: 1 passed
  EVIDENCE: automatic-evidence=v1; definition-sha256=49c9b612986e104806533ae841cecebd2969306d4c9617fa8fb086378af1e8ca; exit=0; EXPECT=matched; output-sha256=51f4a95cb92bd2992231f6ea4dee1d70b30592b02c51472f6bcfb9ce88957710; output-bytes=170; shell=/bin/sh; cwd=/Users/georgetozer/Development/Papercrane Wellness; path=9f8a23314abf/24 entries

- [x] G38: therapy-space photo appears once on home (hero only)
  CHECK: BASE_URL=http://localhost:5174 npx playwright test tests/qa-feedback.spec.ts -g "change 37:"
  EXPECT: 1 passed
  EVIDENCE: automatic-evidence=v1; definition-sha256=f58ebbf63db46c35c050b7d45bdc54d81ac225242efd11014ce7d6cd14a01bfe; exit=0; EXPECT=matched; output-sha256=6fdea2202fc4cb8b85e306d744907fde1f2c861fc004398966304605119a2789; output-bytes=169; shell=/bin/sh; cwd=/Users/georgetozer/Development/Papercrane Wellness; path=9f8a23314abf/24 entries

- [x] G39: home hero name-card block is removed
  CHECK: BASE_URL=http://localhost:5174 npx playwright test tests/qa-feedback.spec.ts -g "change 38:"
  EXPECT: 1 passed
  EVIDENCE: automatic-evidence=v1; definition-sha256=2b8c74a756191347041784e2ad9ee83eb92cf83699525220edb31ef4b96a1388; exit=0; EXPECT=matched; output-sha256=e4788d5c46c6cd9454dc497b6e5fc6087f52aa10fb1bf5307f7c190dee2b46d7; output-bytes=153; shell=/bin/sh; cwd=/Users/georgetozer/Development/Papercrane Wellness; path=9f8a23314abf/24 entries

- [x] G40: welcome paragraph introduces Rebekah as owner and therapist
  CHECK: BASE_URL=http://localhost:5174 npx playwright test tests/qa-feedback.spec.ts -g "change 39:"
  EXPECT: 1 passed
  EVIDENCE: automatic-evidence=v1; definition-sha256=ae25ca1b763b2c0913c052546cb0458947b70bb3099e92d13d9e940e220feb2b; exit=0; EXPECT=matched; output-sha256=c67af1032f3319b9ab6f536d9bab14fe7b8c6db5a8e18b0bc802f14ebaae4d03; output-bytes=176; shell=/bin/sh; cwd=/Users/georgetozer/Development/Papercrane Wellness; path=9f8a23314abf/24 entries

- [x] G41: about hero meta list is removed
  CHECK: BASE_URL=http://localhost:5174 npx playwright test tests/qa-feedback.spec.ts -g "change 40:"
  EXPECT: 1 passed
  EVIDENCE: automatic-evidence=v1; definition-sha256=a707c4561146cb3c8bedeffdcbe55a648853659f76fed85ddaf9825f56d98b8f; exit=0; EXPECT=matched; output-sha256=9624508d45a38bed25370ed7db8b2f17f517266736e8da8cd9bb3d0498a68f2b; output-bytes=148; shell=/bin/sh; cwd=/Users/georgetozer/Development/Papercrane Wellness; path=9f8a23314abf/24 entries

- [x] G42: about lede is rewritten around patient care and Game of Thrones
  CHECK: BASE_URL=http://localhost:5174 npx playwright test tests/qa-feedback.spec.ts -g "change 41:"
  EXPECT: 1 passed
  EVIDENCE: automatic-evidence=v1; definition-sha256=7409fbe6d5402af6f87f90dd6b6aa56d53805e320bbc658d6d9ecfb26d579d13; exit=0; EXPECT=matched; output-sha256=678a29ca306dddd11b1db0aca286b732d498e303dc9492cbcdffd3bf844e187f; output-bytes=180; shell=/bin/sh; cwd=/Users/georgetozer/Development/Papercrane Wellness; path=9f8a23314abf/24 entries

- [x] G43: about h1 credential reads LISW-CP/S
  CHECK: BASE_URL=http://localhost:5174 npx playwright test tests/qa-feedback.spec.ts -g "change 42:"
  EXPECT: 1 passed
  EVIDENCE: automatic-evidence=v1; definition-sha256=feba5aeee769775852574fa398b1ce351e70c3de8490b61701512c459f8359d2; exit=0; EXPECT=matched; output-sha256=d9126f949559c73c23ebf5cc07f2350aff32d6a472ae7e50270ed8212d953f0b; output-bytes=152; shell=/bin/sh; cwd=/Users/georgetozer/Development/Papercrane Wellness; path=9f8a23314abf/24 entries

- [x] G44: about sidebar name reads LISW-CP/S
  CHECK: BASE_URL=http://localhost:5174 npx playwright test tests/qa-feedback.spec.ts -g "change 43:"
  EXPECT: 1 passed
  EVIDENCE: automatic-evidence=v1; definition-sha256=c222938b04da049c6a8c05171682594389b5eefa48342943e9e2ac49594bfd36; exit=0; EXPECT=matched; output-sha256=69dae84a0f987d5676331dc2914552bff2cca54a7f35ff0584b45e17de6eced4; output-bytes=151; shell=/bin/sh; cwd=/Users/georgetozer/Development/Papercrane Wellness; path=9f8a23314abf/24 entries

- [x] G45: about blockquote is removed
  CHECK: BASE_URL=http://localhost:5174 npx playwright test tests/qa-feedback.spec.ts -g "change 44:"
  EXPECT: 1 passed
  EVIDENCE: automatic-evidence=v1; definition-sha256=faff5903d247ef3951ce6da9d0a63963d32e90164bd86150407caabdcd8f2d84; exit=0; EXPECT=matched; output-sha256=955d21093bf6488c5f0b808f7b8ea0ef558468077da3c12f372059b807741748; output-bytes=144; shell=/bin/sh; cwd=/Users/georgetozer/Development/Papercrane Wellness; path=9f8a23314abf/24 entries

- [x] G46: about drops the "Therapy you'll actually look forward to" heading, keeps its paragraphs
  CHECK: BASE_URL=http://localhost:5174 npx playwright test tests/qa-feedback.spec.ts -g "change 45:"
  EXPECT: 1 passed
  EVIDENCE: automatic-evidence=v1; definition-sha256=8aa103cc44e3ff1633ae6390c6fa3cfbd5f8fb887bfc5ea594503895f81cfba8; exit=0; EXPECT=matched; output-sha256=ae7e99565256baac40c7f76058cf9260fbc6f77efd9f00bdd40f2f94f2ebfc99; output-bytes=204; shell=/bin/sh; cwd=/Users/georgetozer/Development/Papercrane Wellness; path=9f8a23314abf/24 entries

- [x] G47: about drops the neurodivergent block
  CHECK: BASE_URL=http://localhost:5174 npx playwright test tests/qa-feedback.spec.ts -g "change 46:"
  EXPECT: 1 passed
  EVIDENCE: automatic-evidence=v1; definition-sha256=8ea59c9544a338959c98e7c92a19b2e6cf5944be24ba4c0f8a34c59eddb517bc; exit=0; EXPECT=matched; output-sha256=5dd4eaf0436c18af62618cca4bdde1760005e3661163bcdd015042e9b40e8de9; output-bytes=153; shell=/bin/sh; cwd=/Users/georgetozer/Development/Papercrane Wellness; path=9f8a23314abf/24 entries

- [x] G48: about qualifications card reads LISW-CP/S
  CHECK: BASE_URL=http://localhost:5174 npx playwright test tests/qa-feedback.spec.ts -g "change 47:"
  EXPECT: 1 passed
  EVIDENCE: automatic-evidence=v1; definition-sha256=643d97a28a905775c6c54e07b28c678befec7b712d0b9ca2029cdbb53c9714bb; exit=0; EXPECT=matched; output-sha256=415c03dc5665e9900b1fa0814fe312a53c3d39a6e0b650aca5d06debecf544fe; output-bytes=158; shell=/bin/sh; cwd=/Users/georgetozer/Development/Papercrane Wellness; path=9f8a23314abf/24 entries

- [x] G49: about drops the EMDR qualifications card
  CHECK: BASE_URL=http://localhost:5174 npx playwright test tests/qa-feedback.spec.ts -g "change 48:"
  EXPECT: 1 passed
  EVIDENCE: automatic-evidence=v1; definition-sha256=770e476008fd9116d254ccbc9cb1b419767c46252be8b36ba99c4db894c6a019; exit=0; EXPECT=matched; output-sha256=291290603cbff425b044d23fb6da18046a4e11642731c677311a0c14d32f1154; output-bytes=157; shell=/bin/sh; cwd=/Users/georgetozer/Development/Papercrane Wellness; path=9f8a23314abf/24 entries

- [x] G50: first about endorsement is attributed to Melissa Milanak
  CHECK: BASE_URL=http://localhost:5174 npx playwright test tests/qa-feedback.spec.ts -g "change 49:"
  EXPECT: 1 passed
  EVIDENCE: automatic-evidence=v1; definition-sha256=a435c5ddfdc9520b11a1d4d02762dc644e6eea84134e16a6f7d88e46fd909e3a; exit=0; EXPECT=matched; output-sha256=1b4fd49e743ec290e706083797704de55d5ab669a0359b0b5e2ec1e559387a1d; output-bytes=173; shell=/bin/sh; cwd=/Users/georgetozer/Development/Papercrane Wellness; path=9f8a23314abf/24 entries

- [x] G51: fun-fact row reads "Game of Thrones House"
  CHECK: BASE_URL=http://localhost:5174 npx playwright test tests/qa-feedback.spec.ts -g "change 50:"
  EXPECT: 1 passed
  EVIDENCE: automatic-evidence=v1; definition-sha256=e7a6605f096e10d58f03b88cd5b6e76499d9b2f8ded1a5288544af800548c3e8; exit=0; EXPECT=matched; output-sha256=63bfe43bb28567bb34e1a3bb2ba37d860bb4721a94027252275825f184807d94; output-bytes=159; shell=/bin/sh; cwd=/Users/georgetozer/Development/Papercrane Wellness; path=9f8a23314abf/24 entries

- [x] G52: fun-fact row for favorite animal is added
  CHECK: BASE_URL=http://localhost:5174 npx playwright test tests/qa-feedback.spec.ts -g "change 51:"
  EXPECT: 1 passed
  EVIDENCE: automatic-evidence=v1; definition-sha256=ca5c9f097ea482a6c175c7e2a50bcee8bbca156f27cd23ed57fb2dc8ce65331c; exit=0; EXPECT=matched; output-sha256=a6e9e271911a9a925654e9c1d6fdb4488c57ed403cf7bf5f1300356e997a3886; output-bytes=158; shell=/bin/sh; cwd=/Users/georgetozer/Development/Papercrane Wellness; path=9f8a23314abf/24 entries

- [x] G53: about drops the "As seen on" press section
  CHECK: BASE_URL=http://localhost:5174 npx playwright test tests/qa-feedback.spec.ts -g "change 52:"
  EXPECT: 1 passed
  EVIDENCE: automatic-evidence=v1; definition-sha256=c8689d9402f7dbf9c1d243cf1dcb0df97c73b8638be1eb1d414bee3b5515c356; exit=0; EXPECT=matched; output-sha256=4aa4c937162fb72132d3ece888cd6cf911e36573a9ccb320bfeff80c0498ece4; output-bytes=159; shell=/bin/sh; cwd=/Users/georgetozer/Development/Papercrane Wellness; path=9f8a23314abf/24 entries

- [x] G54: about CTA title reads "Let's chat."
  CHECK: BASE_URL=http://localhost:5174 npx playwright test tests/qa-feedback.spec.ts -g "change 53:"
  EXPECT: 1 passed
  EVIDENCE: automatic-evidence=v1; definition-sha256=bd34c138f1e36f0958786b64ed9876480d8b148d253e53a12d06ce43c4f65a20; exit=0; EXPECT=matched; output-sha256=3d130a9d101cff46d99d4c1e05d831f0a66ea2e57135e14ea88983b6eae515b6; output-bytes=152; shell=/bin/sh; cwd=/Users/georgetozer/Development/Papercrane Wellness; path=9f8a23314abf/24 entries

- [x] G55: about CTA body invites scheduling a free consultation
  CHECK: BASE_URL=http://localhost:5174 npx playwright test tests/qa-feedback.spec.ts -g "change 54:"
  EXPECT: 1 passed
  EVIDENCE: automatic-evidence=v1; definition-sha256=71d30631c210e68ea4cfc9c8084d46dc3b5edb85502fe823b2437b401f703c4f; exit=0; EXPECT=matched; output-sha256=1d744b134d62d90fa518e607df5c98ea191b14978f7e24c67aebe9a4ab64ab91; output-bytes=170; shell=/bin/sh; cwd=/Users/georgetozer/Development/Papercrane Wellness; path=9f8a23314abf/24 entries