const STORAGE_KEY = "contracts-generation-drafts";

const contractDefaults = {
  seller: "Max L McKinnon",
  sampleBuyer: "Tra My Land, LLC",
  propertyAddress: "2033 NW 9th TER, Cape Coral, FL 33993",
  legalDescription: "CAPE CORAL UNIT 52 BLK 3795 PB 19 PG 51 LOTS 17 + 18",
  section: "04",
  township: "44",
  range: "23",
  county: "Lee",
  sectionTownshipRange: "SEC 04 / TWP 44 / RNG 23 of Lee County, Florida",
  propertyId: "04-44-23-C4-03795.0170",
  escrowName: "Landsel Title Agency, Inc.",
  escrowContact: "Amanda Wilkins",
  escrowAddress: "3208 Chiquita Blvd S #215, Cape Coral, FL 33914",
  escrowPhone: "239.205.6373 Ext. 105",
  escrowEmail: "awilkins@landsel.com",
  initialDeposit: 2000,
  depositDueDays: 3
};

const escrowPresets = [
  {
    label: "Landsel Title Agency, Inc.",
    name: "Landsel Title Agency, Inc.",
    contact: "Amanda Wilkins",
    address: "3208 Chiquita Blvd S #215, Cape Coral, FL 33914",
    phone: "239.205.6373 Ext. 105",
    email: "awilkins@landsel.com"
  }
];

const contractTemplate = {
  url: "assets/vacant-land-contract-2026.pdf",
  fields: {
    seller: "text_1enan",
    buyer: "text_2dgam",
    propertyAddress: "text_3mnym",
    legalDescription: "text_4hpgt",
    legalDescription2: "text_5uwht",
    legalDescription3: "text_6uxzp",
    legalDescription4: "text_7rnlw",
    legalDescription5: "text_8ivmr",
    section: "text_9trdb",
    township: "text_10xcwb",
    range: "text_11kdus",
    county: "text_12xjvp",
    propertyId: "text_13gsqo",
    purchasePrice: "text_16grdw",
    escrowName: "text_17mjev",
    escrowContact: "text_18ezjq",
    escrowAddress: "text_19arbb",
    escrowPhone: "text_20oxyx",
    escrowEmail: "text_21el",
    depositDueDays: "text_22dgln",
    initialDeposit: "text_28ezwn",
    balanceToClose: "text_32uwyq",
    acceptanceDate: "text_34yeni",
    closingDate: "text_35brqq",
    initialDepositToEscrow: "checkbox_185cimt",
    unitLot: "checkbox_181meaq",
    checkboxes: {
      financingCash: "checkbox_177tvld",
      financingContingent: "checkbox_176prqq",
      newFinancing: "checkbox_175secp",
      fixedRate: "checkbox_174eeiw",
      adjustableRate: "checkbox_173hjds",
      sellerFinancing: "checkbox_172eazw",
      sellerFinancingFirst: "checkbox_171pvzi",
      sellerFinancingSecond: "checkbox_170swhk",
      mortgageAssumption: "checkbox_169claa",
      taxesInsurance: "checkbox_168otlv",
      assumptionFixed: "checkbox_167fksk",
      assumptionOther: "checkbox_166stjl",
      assumptionWillEscalate: "checkbox_165nit",
      assumptionWillNotEscalate: "checkbox_164amxq",
      assignReleased: "checkbox_161zjak",
      assignNotReleased: "checkbox_160dwlp",
      assignNotAllowed: "checkbox_163xyvc",
      statutoryWarrantyDeed: "checkbox_162emgn",
      specialWarrantyDeed: "checkbox_159ztke",
      otherDeed: "checkbox_158vrdw",
      titleEvidenceSeller: "checkbox_155ojkr",
      titleEvidenceBuyer: "checkbox_156vxqy",
      titleEvidenceWithin: "checkbox_154ctjl",
      titleEvidenceAtLeast: "checkbox_157cpro",
      titleCommitment: "checkbox_153woyh",
      abstractTitle: "checkbox_152wwcd",
      dueDiligencePeriod: "checkbox_151jtpd",
      noDueDiligence: "checkbox_150kqfz",
      ccclWaiver: "checkbox_149akxm",
      assessmentSeller: "checkbox_148niog",
      assessmentBuyer: "checkbox_147endp",
      addendaBackup: "checkbox_146yhcp",
      addendaKickOut: "checkbox_145fgwq",
      addendaHoa: "checkbox_144kri",
      addendaOther: "checkbox_143grdt"
    }
  },
  checkedValue: "/Yes_figa"
};

const contractCheckboxGroups = [
  {
    label: "6. Financing",
    options: [
      ["financingCash", "Buyer will pay cash; no financing contingency"],
      ["financingContingent", "Contract is contingent on buyer obtaining financing"]
    ]
  },
  {
    label: "6(1)-(3). Financing type",
    options: [
      ["newFinancing", "New financing"],
      ["sellerFinancing", "Seller financing"],
      ["mortgageAssumption", "Mortgage assumption"]
    ]
  },
  {
    label: "6(1). Interest rate",
    options: [
      ["fixedRate", "Fixed rate"],
      ["adjustableRate", "Adjustable / prevailing interest rate"]
    ]
  },
  {
    label: "6(2). Seller financing priority",
    options: [
      ["sellerFinancingFirst", "First purchase money note and mortgage"],
      ["sellerFinancingSecond", "Second purchase money note and mortgage"]
    ]
  },
  {
    label: "6(3). Mortgage assumption costs",
    options: [["taxesInsurance", "Includes taxes and insurance"]]
  },
  {
    label: "6(3). Assumption rate",
    options: [
      ["assumptionFixed", "Fixed"],
      ["assumptionOther", "Other"]
    ]
  },
  {
    label: "6(3). Escalation",
    options: [
      ["assumptionWillEscalate", "Will escalate"],
      ["assumptionWillNotEscalate", "Will not escalate"]
    ]
  },
  {
    label: "7. Assignability",
    options: [
      ["assignReleased", "May assign and be released from liability"],
      ["assignNotReleased", "May assign but not be released"],
      ["assignNotAllowed", "May not assign"]
    ]
  },
  {
    label: "8. Deed type",
    options: [
      ["statutoryWarrantyDeed", "Statutory warranty deed"],
      ["specialWarrantyDeed", "Special warranty deed"],
      ["otherDeed", "Other deed"]
    ]
  },
  {
    label: "8(a). Title evidence expense",
    options: [
      ["titleEvidenceSeller", "Seller's expense"],
      ["titleEvidenceBuyer", "Buyer's expense"]
    ]
  },
  {
    label: "8(a). Title evidence timing",
    options: [
      ["titleEvidenceWithin", "Within set days after effective date"],
      ["titleEvidenceAtLeast", "At least set days before closing"]
    ]
  },
  {
    label: "8(a). Title evidence type",
    options: [
      ["titleCommitment", "Title insurance commitment"],
      ["abstractTitle", "Abstract of title"]
    ]
  },
  {
    label: "9(a). Inspections",
    options: [
      ["dueDiligencePeriod", "Due diligence period"],
      ["noDueDiligence", "No due diligence period"]
    ]
  },
  {
    label: "9(d). Coastal construction control line",
    options: [["ccclWaiver", "Buyer waives CCCL affidavit or survey"]]
  },
  {
    label: "10(d). Special assessment installments",
    options: [
      ["assessmentSeller", "Seller pays installments due after closing"],
      ["assessmentBuyer", "Buyer pays installments due after closing"]
    ]
  },
  {
    label: "22. Addenda",
    options: [
      ["addendaBackup", "A. Back-up Contract"],
      ["addendaKickOut", "B. Kick Out Clause"],
      ["addendaHoa", "C. HOA Addendum"],
      ["addendaOther", "D. Other"]
    ]
  }
];

const executedContractCheckboxDefaults = [
  "financingCash",
  "assignNotAllowed",
  "statutoryWarrantyDeed",
  "titleEvidenceBuyer",
  "titleEvidenceAtLeast",
  "titleCommitment",
  "dueDiligencePeriod"
];

const seedDraft = {
  buyer: contractDefaults.sampleBuyer,
  price: 31000,
  propertyAddress: contractDefaults.propertyAddress,
  legalDescription: contractDefaults.legalDescription,
  section: contractDefaults.section,
  township: contractDefaults.township,
  range: contractDefaults.range,
  county: contractDefaults.county,
  sectionTownshipRange: contractDefaults.sectionTownshipRange,
  propertyId: contractDefaults.propertyId,
  initialDeposit: contractDefaults.initialDeposit,
  acceptanceDate: todayInputValue(),
  closingDate: addDaysInputValue(21),
  escrowName: contractDefaults.escrowName,
  escrowContact: contractDefaults.escrowContact,
  escrowAddress: contractDefaults.escrowAddress,
  escrowPhone: contractDefaults.escrowPhone,
  escrowEmail: contractDefaults.escrowEmail,
  checkboxChoices: executedContractCheckboxDefaults,
  createdAt: todayInputValue()
};

let draft = loadDraft();
const contentArea = document.querySelector("#contentArea");

function loadDraft() {
  const stored = localStorage.getItem(STORAGE_KEY);
  if (!stored) return { ...seedDraft };

  try {
    return { ...seedDraft, ...JSON.parse(stored) };
  } catch {
    return { ...seedDraft };
  }
}

function saveDraft() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(draft));
}

function render() {
  contentArea.innerHTML = `
    <div class="contract-builder">
      <section class="contract-panel">
        <form class="contract-form" id="contractForm">
          <div class="form-grid">
            <div class="field">
              <label for="contractBuyer">Buyer name</label>
              <input id="contractBuyer" name="buyer" type="text" value="${escapeHtml(draft.buyer)}" required>
            </div>
            <div class="field">
              <label for="contractPrice">Purchase price</label>
              <input id="contractPrice" name="price" type="number" min="0" step="100" value="${escapeHtml(draft.price)}" required>
            </div>
            <div class="field full">
              <label for="contractPropertyAddress">Contract property address</label>
              <input id="contractPropertyAddress" name="propertyAddress" type="text" value="${escapeHtml(contractValue(draft, "propertyAddress"))}" required>
            </div>
            <div class="field">
              <label for="contractPropertyId">Real Property ID</label>
              <input id="contractPropertyId" name="propertyId" type="text" value="${escapeHtml(contractValue(draft, "propertyId"))}">
              <span class="field-help">Use this for MLS or county lookup when connected to a property data source.</span>
            </div>
            <div class="field full">
              <label for="contractLegalDescription">Legal description</label>
              <textarea id="contractLegalDescription" name="legalDescription">${escapeHtml(contractValue(draft, "legalDescription"))}</textarea>
            </div>
            <div class="field">
              <label for="contractSection">Section</label>
              <input id="contractSection" name="section" type="text" value="${escapeHtml(contractValue(draft, "section"))}">
            </div>
            <div class="field">
              <label for="contractTownship">Township</label>
              <input id="contractTownship" name="township" type="text" value="${escapeHtml(contractValue(draft, "township"))}">
            </div>
            <div class="field">
              <label for="contractRange">Range</label>
              <input id="contractRange" name="range" type="text" value="${escapeHtml(contractValue(draft, "range"))}">
            </div>
            <div class="field">
              <label for="contractCounty">County</label>
              <input id="contractCounty" name="county" type="text" value="${escapeHtml(contractValue(draft, "county"))}">
            </div>
            <div class="field full">
              <label for="contractLocation">Location summary</label>
              <input id="contractLocation" name="sectionTownshipRange" type="text" value="${escapeHtml(locationSummary(draft))}">
            </div>
            <div class="field">
              <label for="contractDeposit">Initial deposit</label>
              <input id="contractDeposit" name="initialDeposit" type="number" min="0" step="100" value="${escapeHtml(draft.initialDeposit || contractDefaults.initialDeposit)}">
            </div>
            <div class="field">
              <label for="contractAcceptance">Acceptance deadline</label>
              <input id="contractAcceptance" name="acceptanceDate" type="date" value="${escapeHtml(draft.acceptanceDate || todayInputValue())}">
            </div>
            <div class="field">
              <label for="contractClosing">Closing date</label>
              <input id="contractClosing" name="closingDate" type="date" value="${escapeHtml(draft.closingDate || addDaysInputValue(21))}">
            </div>
            <div class="field full">
              <label for="escrowPreset">Escrow agent</label>
              <input id="escrowPreset" name="escrowName" list="escrowAgentOptions" value="${escapeHtml(contractEscrowValue(draft, "escrowName"))}">
              <datalist id="escrowAgentOptions">
                ${escrowPresets.map((preset) => `<option value="${escapeHtml(preset.name)}">${escapeHtml(preset.label)}</option>`).join("")}
              </datalist>
              <span class="field-help">Choose Landsel or type a custom escrow agent.</span>
            </div>
            <div class="field">
              <label for="escrowContact">Escrow contact</label>
              <input id="escrowContact" name="escrowContact" type="text" value="${escapeHtml(contractEscrowValue(draft, "escrowContact"))}">
            </div>
            <div class="field">
              <label for="escrowPhone">Escrow phone</label>
              <input id="escrowPhone" name="escrowPhone" type="text" value="${escapeHtml(contractEscrowValue(draft, "escrowPhone"))}">
            </div>
            <div class="field full">
              <label for="escrowAddress">Escrow address</label>
              <input id="escrowAddress" name="escrowAddress" type="text" value="${escapeHtml(contractEscrowValue(draft, "escrowAddress"))}">
            </div>
            <div class="field full">
              <label for="escrowEmail">Escrow email</label>
              <input id="escrowEmail" name="escrowEmail" type="email" value="${escapeHtml(contractEscrowValue(draft, "escrowEmail"))}">
            </div>
          </div>

          <section class="template-options">
            <h3>Template checkbox choices</h3>
            <div class="form-grid">
              ${contractCheckboxGroups.map((group) => checkboxChoiceControl(group, draft)).join("")}
            </div>
          </section>

          <div class="contract-actions">
            <button class="ghost-button" type="submit">
              <svg class="icon" aria-hidden="true"><use href="#icon-file"></use></svg>
              Update draft
            </button>
            <button class="ghost-button" type="button" data-action="print-contract">
              <svg class="icon" aria-hidden="true"><use href="#icon-printer"></use></svg>
              Print / Save PDF
            </button>
            <button class="primary-button" type="button" data-action="download-template-contract">
              <svg class="icon" aria-hidden="true"><use href="#icon-file"></use></svg>
              Download Contract PDF
            </button>
          </div>
        </form>

        <div class="default-box">
          <h3>Defaults from sample</h3>
          <div class="detail-list">
            <div class="detail-row"><span>Seller</span><span>${escapeHtml(contractDefaults.seller)}</span></div>
            <div class="detail-row"><span>Sample property</span><span>${escapeHtml(contractDefaults.propertyAddress)}</span></div>
            <div class="detail-row"><span>Escrow agent</span><span>${escapeHtml(contractDefaults.escrowName)}</span></div>
            <div class="detail-row"><span>Escrow contact</span><span>${escapeHtml(contractDefaults.escrowContact)}</span></div>
          </div>
        </div>
      </section>

      <section class="contract-preview-wrap">
        ${contractDraft(draft)}
      </section>
    </div>
  `;
}

function checkboxChoiceControl(group, contract) {
  const selected = selectedCheckboxChoices(contract);

  return `
    <fieldset class="checkbox-group">
      <legend>${escapeHtml(group.label)}</legend>
      ${group.options.map(([value, label]) => `
        <label class="checkbox-option">
          <input type="checkbox" name="checkboxChoices" value="${escapeHtml(value)}" ${selected.has(value) ? "checked" : ""}>
          <span>${escapeHtml(label)}</span>
        </label>
      `).join("")}
    </fieldset>
  `;
}

function applyEscrowPresetFromName(name) {
  const preset = escrowPresets.find((item) => item.name === name);
  if (!preset) return;

  const updates = {
    escrowContact: preset.contact,
    escrowPhone: preset.phone,
    escrowAddress: preset.address,
    escrowEmail: preset.email
  };

  Object.entries(updates).forEach(([fieldName, value]) => {
    const field = document.querySelector(`[name="${fieldName}"]`);
    if (field) field.value = value;
  });
}

function saveContractDraft(event) {
  event.preventDefault();
  draft = draftFromContractForm(event.target);
  saveDraft();
  render();
}

function draftFromContractForm(form) {
  const data = Object.fromEntries(new FormData(form).entries());
  const section = data.section.trim() || contractDefaults.section;
  const township = data.township.trim() || contractDefaults.township;
  const range = data.range.trim() || contractDefaults.range;
  const county = data.county.trim() || contractDefaults.county;

  return {
    buyer: data.buyer.trim(),
    price: Number(data.price || 0),
    propertyAddress: data.propertyAddress.trim() || contractDefaults.propertyAddress,
    legalDescription: data.legalDescription.trim() || contractDefaults.legalDescription,
    section,
    township,
    range,
    county,
    sectionTownshipRange: data.sectionTownshipRange.trim() || makeLocationSummary(section, township, range, county),
    propertyId: data.propertyId.trim() || contractDefaults.propertyId,
    initialDeposit: Number(data.initialDeposit || contractDefaults.initialDeposit),
    acceptanceDate: data.acceptanceDate || todayInputValue(),
    closingDate: data.closingDate || addDaysInputValue(21),
    escrowName: data.escrowName.trim() || contractDefaults.escrowName,
    escrowContact: data.escrowContact.trim() || contractDefaults.escrowContact,
    escrowAddress: data.escrowAddress.trim() || contractDefaults.escrowAddress,
    escrowPhone: data.escrowPhone.trim() || contractDefaults.escrowPhone,
    escrowEmail: data.escrowEmail.trim() || contractDefaults.escrowEmail,
    checkboxChoices: new FormData(form).getAll("checkboxChoices"),
    createdAt: todayInputValue()
  };
}

function contractDraft(contract) {
  const price = Number(contract.price || 0);
  const deposit = Number(contract.initialDeposit || contractDefaults.initialDeposit);
  const balance = Math.max(price - deposit, 0);
  const buyer = contract.buyer || "[Buyer name]";
  const propertyAddress = contractValue(contract, "propertyAddress");
  const legalDescription = contractValue(contract, "legalDescription");
  const sectionTownshipRange = locationSummary(contract);
  const propertyId = contractValue(contract, "propertyId");
  const escrowName = contractEscrowValue(contract, "escrowName");
  const escrowContact = contractEscrowValue(contract, "escrowContact");
  const escrowAddress = contractEscrowValue(contract, "escrowAddress");
  const escrowPhone = contractEscrowValue(contract, "escrowPhone");
  const escrowEmail = contractEscrowValue(contract, "escrowEmail");

  return `
    <article class="contract-preview" id="contractPreview">
      <div class="contract-watermark">Draft for review</div>
      <header class="contract-doc-head">
        <div>
          <p class="eyebrow">Vacant land contract draft</p>
          <h2>${escapeHtml(propertyAddress)}</h2>
        </div>
        <div class="contract-id">Generated ${dateLabel(contract.createdAt || todayInputValue())}</div>
      </header>

      <p class="contract-disclaimer">
        This draft uses defaults read from the provided sample contract. It is intended for preparation and review, not as legal advice or a substitute for the official form.
      </p>

      <div class="contract-clause">
        <strong>1. Sale and purchase.</strong>
        <p>${escapeHtml(contractDefaults.seller)} ("Seller") and ${escapeHtml(buyer)} ("Buyer") agree to sell and buy the property described below on the terms in this draft.</p>
      </div>

      <div class="contract-grid">
        <div><span>Property address</span><strong>${escapeHtml(propertyAddress)}</strong></div>
        <div><span>Legal description</span><strong>${escapeHtml(legalDescription)}</strong></div>
        <div><span>Location</span><strong>${escapeHtml(sectionTownshipRange)}</strong></div>
        <div><span>Real Property ID</span><strong>${escapeHtml(propertyId)}</strong></div>
      </div>

      <div class="contract-clause">
        <strong>2. Purchase price and deposit.</strong>
        <table class="contract-table">
          <tbody>
            <tr><th>Purchase price</th><td>${money(price)}</td></tr>
            <tr><th>Initial deposit due within ${contractDefaults.depositDueDays} days after effective date</th><td>${money(deposit)}</td></tr>
            <tr><th>Balance to close, excluding buyer closing costs and prorations</th><td>${money(balance)}</td></tr>
          </tbody>
        </table>
      </div>

      <div class="contract-clause">
        <strong>3. Escrow agent.</strong>
        <div class="contract-grid">
          <div><span>Name</span><strong>${escapeHtml(escrowName)}</strong></div>
          <div><span>Contact</span><strong>${escapeHtml(escrowContact)}</strong></div>
          <div><span>Address</span><strong>${escapeHtml(escrowAddress)}</strong></div>
          <div><span>Phone</span><strong>${escapeHtml(escrowPhone)}</strong></div>
          <div><span>Email</span><strong>${escapeHtml(escrowEmail)}</strong></div>
        </div>
      </div>

      <div class="contract-clause">
        <strong>4. Key dates.</strong>
        <table class="contract-table">
          <tbody>
            <tr><th>Acceptance deadline</th><td>${dateLabel(contract.acceptanceDate)}</td></tr>
            <tr><th>Closing date</th><td>${dateLabel(contract.closingDate)}</td></tr>
          </tbody>
        </table>
      </div>

      <div class="signature-grid">
        <div>
          <span>Buyer</span>
          <strong>${escapeHtml(buyer)}</strong>
          <div class="signature-line"></div>
          <small>Signature / Date</small>
        </div>
        <div>
          <span>Seller</span>
          <strong>${escapeHtml(contractDefaults.seller)}</strong>
          <div class="signature-line"></div>
          <small>Signature / Date</small>
        </div>
      </div>
    </article>
  `;
}

async function downloadTemplateContract() {
  const form = document.querySelector("#contractForm");
  if (!form) return;
  if (!window.PDFLib) {
    alert("The PDF generator did not load. Refresh the page and try again.");
    return;
  }

  draft = draftFromContractForm(form);
  saveDraft();
  const bytes = await fillTemplatePdf(draft);
  const blob = new Blob([bytes], { type: "application/pdf" });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = safeFileName(`${draft.propertyAddress} - vacant land contract.pdf`);
  document.body.append(link);
  link.click();
  link.remove();
  URL.revokeObjectURL(url);
}

async function fillTemplatePdf(contract) {
  const { PDFDocument } = window.PDFLib;
  const templateBytes = await fetch(contractTemplate.url).then((response) => {
    if (!response.ok) throw new Error("Unable to load contract template PDF.");
    return response.arrayBuffer();
  });
  const pdfDoc = await PDFDocument.load(templateBytes);
  const form = pdfDoc.getForm();
  const price = Number(contract.price || 0);
  const deposit = Number(contract.initialDeposit || contractDefaults.initialDeposit);
  const balance = Math.max(price - deposit, 0);

  setPdfText(form, contractTemplate.fields.seller, contractDefaults.seller);
  setPdfText(form, contractTemplate.fields.buyer, contract.buyer);
  setPdfText(form, contractTemplate.fields.propertyAddress, contract.propertyAddress);
  setLongLegalDescription(form, contract.legalDescription);
  setPdfText(form, contractTemplate.fields.section, contract.section);
  setPdfText(form, contractTemplate.fields.township, contract.township);
  setPdfText(form, contractTemplate.fields.range, contract.range);
  setPdfText(form, contractTemplate.fields.county, contract.county);
  setPdfText(form, contractTemplate.fields.propertyId, contract.propertyId);
  setPdfText(form, contractTemplate.fields.purchasePrice, moneyWithCents(price));
  setPdfText(form, contractTemplate.fields.escrowName, contractEscrowValue(contract, "escrowName"));
  setPdfText(form, contractTemplate.fields.escrowContact, contractEscrowValue(contract, "escrowContact"));
  setPdfText(form, contractTemplate.fields.escrowAddress, contractEscrowValue(contract, "escrowAddress"));
  setPdfText(form, contractTemplate.fields.escrowPhone, contractEscrowValue(contract, "escrowPhone"));
  setPdfText(form, contractTemplate.fields.escrowEmail, contractEscrowValue(contract, "escrowEmail"));
  setPdfText(form, contractTemplate.fields.depositDueDays, String(contractDefaults.depositDueDays));
  setPdfText(form, contractTemplate.fields.initialDeposit, moneyWithCents(deposit));
  setPdfText(form, contractTemplate.fields.balanceToClose, moneyWithCents(balance));
  setPdfText(form, contractTemplate.fields.acceptanceDate, dateInputToContractDate(contract.acceptanceDate));
  setPdfText(form, contractTemplate.fields.closingDate, `ON OR BEFORE ${dateInputToContractDate(contract.closingDate)}`);
  setPdfRadio(form, contractTemplate.fields.initialDepositToEscrow);
  setPdfRadio(form, contractTemplate.fields.unitLot);
  applyContractCheckboxChoices(form, contract.checkboxChoices);
  form.updateFieldAppearances();
  return pdfDoc.save();
}

function applyContractCheckboxChoices(form, checkboxChoices = {}) {
  const choices = selectedCheckboxChoices({ checkboxChoices });
  choices.forEach((choice) => {
    const fieldName = contractTemplate.fields.checkboxes[choice];
    if (fieldName) setPdfRadio(form, fieldName);
  });
}

function setPdfText(form, fieldName, value) {
  const field = form.getTextField(fieldName);
  field.setText(String(value || ""));
}

function setPdfRadio(form, fieldName) {
  try {
    form.getRadioGroup(fieldName).select(contractTemplate.checkedValue);
  } catch {
    try {
      form.getCheckBox(fieldName).check();
    } catch {
      // Some Form Simplicity checkbox exports are single-option radio groups.
    }
  }
}

function setLongLegalDescription(form, value) {
  const lines = wrapText(String(value || ""), 62, 5);
  const fields = [
    contractTemplate.fields.legalDescription,
    contractTemplate.fields.legalDescription2,
    contractTemplate.fields.legalDescription3,
    contractTemplate.fields.legalDescription4,
    contractTemplate.fields.legalDescription5
  ];

  fields.forEach((fieldName, index) => setPdfText(form, fieldName, lines[index] || ""));
}

function wrapText(value, maxLength, maxLines) {
  const words = value.split(/\s+/).filter(Boolean);
  const lines = [];
  let line = "";

  words.forEach((word) => {
    const next = line ? `${line} ${word}` : word;
    if (next.length > maxLength && line) {
      lines.push(line);
      line = word;
    } else {
      line = next;
    }
  });

  if (line) lines.push(line);
  if (lines.length > maxLines) {
    lines[maxLines - 1] = lines.slice(maxLines - 1).join(" ");
  }
  return lines.slice(0, maxLines);
}

function contractValue(contract, key) {
  return contract?.[key] || contractDefaults[key] || "";
}

function contractEscrowValue(contract, key) {
  return contract?.[key] || contractDefaults[key] || "";
}

function selectedCheckboxChoices(contract) {
  const raw = contract?.checkboxChoices;
  const values = Array.isArray(raw)
    ? raw
    : raw && typeof raw === "object"
      ? Object.values(raw)
      : [];
  const selected = values.filter(Boolean);
  return new Set(selected.length ? selected : executedContractCheckboxDefaults);
}

function locationSummary(contract) {
  return contract?.sectionTownshipRange || makeLocationSummary(
    contractValue(contract, "section"),
    contractValue(contract, "township"),
    contractValue(contract, "range"),
    contractValue(contract, "county")
  );
}

function makeLocationSummary(section, township, range, county) {
  return `SEC ${section} / TWP ${township} / RNG ${range} of ${county} County, Florida`;
}

function money(value) {
  const number = Number(value || 0);
  return new Intl.NumberFormat("en-US", { style: "currency", currency: "USD", maximumFractionDigits: 0 }).format(number);
}

function moneyWithCents(value) {
  const number = Number(value || 0);
  return new Intl.NumberFormat("en-US", { style: "currency", currency: "USD", minimumFractionDigits: 2, maximumFractionDigits: 2 }).format(number);
}

function dateLabel(value) {
  if (!value) return "None";
  const date = new Date(`${value}T00:00:00`);
  return new Intl.DateTimeFormat("en-US", { month: "short", day: "numeric", year: "numeric" }).format(date);
}

function todayInputValue() {
  return new Date().toISOString().slice(0, 10);
}

function addDaysInputValue(days) {
  const date = new Date();
  date.setDate(date.getDate() + days);
  return date.toISOString().slice(0, 10);
}

function dateInputToContractDate(value) {
  if (!value) return "";
  const [year, month, day] = value.split("-");
  return `${month}/${day}/${year}`;
}

function escapeHtml(value) {
  return String(value ?? "")
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#039;");
}

function safeFileName(value) {
  return String(value || "contract.pdf").replace(/[\\/:*?"<>|]+/g, "-").replace(/\s+/g, " ").trim();
}

contentArea.addEventListener("click", (event) => {
  const button = event.target.closest("[data-action]");
  if (!button) return;

  if (button.dataset.action === "print-contract") window.print();
  if (button.dataset.action === "download-template-contract") downloadTemplateContract();
});

contentArea.addEventListener("submit", saveContractDraft);

contentArea.addEventListener("change", (event) => {
  if (event.target.name === "escrowName") {
    applyEscrowPresetFromName(event.target.value);
  }
});

render();
