 // بنك أسئلة ثنائي اللغة (عربي / إنجليزي) + محرك منع التكرار + سؤالين رقميين فقط من فرعين مختلفين
// options[0] = صحيح | options[1] = تمويه قريب | options[2], options[3] = خطأ

const q = (id, level, category, arQ, arOpts, arExp, enQ, enOpts, enExp) => ({
  id, level, category,
  ar: { q: arQ, options: arOpts, exp: arExp },
  en: { q: enQ, options: enOpts, exp: enExp }
});

export const CONCEPT_QUESTIONS = [
  // ==================== المبتدئ (BEGINNER - 20) ====================
  q("c_b01", "beginner", "balance_sheet",
    "ما هي المعادلة المحاسبية الأساسية التي تقوم عليها الميزانية العمومية؟",
    ["الأصول = الالتزامات + حقوق الملكية", "الأصول = الإيرادات - المصروفات", "الأصول + الالتزامات = حقوق الملكية", "حقوق الملكية = الأصول + الالتزامات"],
    "الميزانية تعكس توازن الموارد (الأصول) مع مصادر تمويلها (الالتزامات وحقوق الملكية).",
    "What is the fundamental accounting equation of the Balance Sheet?",
    ["Assets = Liabilities + Equity", "Assets = Revenues - Expenses", "Assets + Liabilities = Equity", "Equity = Assets + Liabilities"],
    "The balance sheet balances resources (Assets) against claims (Liabilities + Equity)."),

  q("c_b02", "beginner", "journal_entries",
    "ما هي الطبيعة المحاسبية لحساب «المبيعات» وحساب «المصروفات» على الترتيب؟",
    ["دائن / مدين", "مدين / دائن", "كلاهما مدين", "كلاهما دائن"],
    "الإيرادات والمبيعات طبيعتها دائنة، بينما المصروفات طبيعتها مدينة.",
    "What are the normal balances of 'Sales Revenue' and 'Expenses' respectively?",
    ["Credit / Debit", "Debit / Credit", "Both Debit", "Both Credit"],
    "Revenues carry a normal credit balance, whereas expenses carry a normal debit balance."),

  q("c_b03", "beginner", "income_statement",
    "أي من الحسابات التالية يظهر ضمن «قائمة الدخل»؟",
    ["مصروف الإيجار وتكلفة البضاعة المباعة", "النقدية بالبنك ورأس المال", "الموردون والأصول الثابتة", "أوراق القبض والمخزون السلعي"],
    "قائمة الدخل تضم الإيرادات والمصروفات فقط، أما الأصول والالتزامات فتظهر في الميزانية.",
    "Which of the following items appear on the Income Statement?",
    ["Rent Expense and Cost of Goods Sold", "Cash at Bank and Share Capital", "Accounts Payable and Fixed Assets", "Notes Receivable and Ending Inventory"],
    "The Income Statement reports revenues and expenses; assets and liabilities appear on the Balance Sheet."),

  q("c_b04", "beginner", "balance_sheet",
    "يصنف حساب «العملاء (المدينون)» في قائمة المركز المالي ضمن:",
    ["الأصول المتداولة", "الالتزامات المتداولة", "الأصول غير المتداولة", "حقوق الملكية"],
    "العملاء يمثلون مبالغ مستحقة للشركة يتوقع تحصيلها خلال دورة التشغيل أو سنة.",
    "Accounts Receivable is classified on the Statement of Financial Position under:",
    ["Current Assets", "Current Liabilities", "Non-Current Assets", "Shareholders' Equity"],
    "Receivables are expected to be collected within one year or the operating cycle."),

  q("c_b05", "beginner", "journal_entries",
    "عند شراء سيارة للشركة بشيك بنكي، ما هو القيد المحاسبي الصحيح؟",
    ["من حـ/ السيارات إلى حـ/ البنك", "من حـ/ المشتريات إلى حـ/ البنك", "من حـ/ البنك إلى حـ/ السيارات", "من حـ/ مصروف السيارات إلى حـ/ الصندوق"],
    "السيارة أصل ثابت زاد فيصبح مديناً، والبنك أصل متداول نقص فيصبح دائناً.",
    "When purchasing a company vehicle by bank check, what is the correct journal entry?",
    ["Dr. Vehicles / Cr. Bank", "Dr. Purchases / Cr. Bank", "Dr. Bank / Cr. Vehicles", "Dr. Vehicle Expense / Cr. Cash"],
    "Vehicles (Fixed Asset) increases (Debit) and Bank (Cash) decreases (Credit)."),

  q("c_b06", "beginner", "cost_inventory",
    "أي من الأصول التالية لا يُحسب له إهلاك وفقاً للمعايير المحاسبية؟",
    ["الأراضي", "المباني الإدارية", "الآلات والمعدات", "أجهزة الحاسب الآلي"],
    "الأراضي لها عمر إنتاجي غير محدود غالباً ولا تتعرض للإهلاك بعكس المباني والآلات.",
    "Which of the following fixed assets is generally NOT depreciated?",
    ["Land", "Administrative Buildings", "Machinery and Equipment", "Computer Hardware"],
    "Land typically has an indefinite useful life and is not depreciated."),

  q("c_b07", "beginner", "balance_sheet",
    "«المصروفات المستحقة» التي تخص الفترة ولم تُدفع بعد تُصنف في الميزانية ضمن:",
    ["الالتزامات المتداولة", "الأصول المتداولة", "حقوق الملكية", "الإيرادات المؤجلة"],
    "المصروف المستحق يمثل التزاماً على الشركة يجب سداده لاحقاً، بينما المصروف المقدم أصل متداول.",
    "Accrued Expenses (incurred but unpaid at period-end) are classified on the Balance Sheet as:",
    ["Current Liabilities", "Current Assets", "Equity", "Deferred Revenue"],
    "Accrued expenses represent obligations owed by the company, whereas prepaid expenses are assets."),

  q("c_b08", "beginner", "journal_entries",
    "ما الغرض الرئيسي من إعداد «ميزان المراجعة»؟",
    ["التحقق من تساوي إجمالي الأرصدة المدينة والدائنة بعد الترحيل", "تحديد صافي الربح النهائي بدلاً من قائمة الدخل", "حصر التدفقات النقدية الداخلة والخارجة", "حساب ضريبة القيمة المضافة المستحقة"],
    "ميزان المراجعة يختبر التوازن الحسابي لدفتر الأستاذ قبل إعداد القوائم المالية.",
    "What is the primary purpose of preparing a Trial Balance?",
    ["To verify that total debit balances equal total credit balances", "To determine Net Profit instead of the Income Statement", "To track cash inflows and outflows", "To calculate VAT payable"],
    "A trial balance checks the mathematical equality of debits and credits in the general ledger."),

  q("c_b09", "beginner", "income_statement",
    "كيف يُحسب «مجمل الربح» في الشركات التجارية؟",
    ["صافي المبيعات - تكلفة البضاعة المباعة", "صافي المبيعات - جميع المصروفات التشغيلية", "إجمالي المبيعات - الضرائب", "صافي الربح + تكلفة البضاعة المباعة"],
    "مجمل الربح هو الفرق بين صافي المبيعات وتكلفة البضاعة المباعة فقط قبل المصروفات التشغيلية.",
    "How is Gross Profit calculated for a merchandising company?",
    ["Net Sales - Cost of Goods Sold", "Net Sales - Total Operating Expenses", "Gross Sales - Income Taxes", "Net Income + Cost of Goods Sold"],
    "Gross Profit equals Net Sales minus Cost of Goods Sold before deducting operating expenses."),

  q("c_b10", "beginner", "cash_flow",
    "تُقسم قائمة التدفقات النقدية إلى ثلاثة أنشطة رئيسية هي:",
    ["التشغيلية، الاستثمارية، والتمويلية", "الجارية، الرأسمالية، والضريبية", "الإيرادية، المصروفية، والبنكية", "التشغيلية، التسويقية، والإدارية"],
    "تصنف التدفقات النقدية وفق المعيار إلى أنشطة تشغيلية واستثمارية وتمويلية.",
    "The Statement of Cash Flows is divided into three main sections:",
    ["Operating, Investing, and Financing activities", "Current, Capital, and Tax activities", "Revenue, Expense, and Banking activities", "Operating, Marketing, and Administrative activities"],
    "Cash flows are categorized into Operating, Investing, and Financing activities."),

  q("c_b11", "beginner", "tax_audit",
    "في نظام ضريبة القيمة المضافة، الضريبة التي تدفعها الشركة على مشترياتها من الموردين تُسمى:",
    ["ضريبة المدخلات (تُخصم من ضريبة المبيعات)", "ضريبة المخرجات (تُضاف على العميل)", "ضريبة الدخل السنوية", "ضريبة الدمغة النسبية"],
    "ضريبة المشتريات هي ضريبة مدخلات يحق للمسجل خصمها من ضريبة المخرجات المحصلة من العملاء.",
    "Under a VAT system, the VAT paid by a business on its purchases from suppliers is called:",
    ["Input VAT (deductible against Output VAT)", "Output VAT (charged to customers)", "Corporate Income Tax", "Withholding Tax"],
    "VAT on purchases is Input VAT, which is offset against Output VAT collected on sales."),

  q("c_b12", "beginner", "cost_inventory",
    "في نظام الجرد الدوري، يُحدد مخزون آخر المدة عن طريق:",
    ["الجرد الفعلي في نهاية الفترة", "الحساب التلقائي بعد كل فاتورة بيع", "طرح المبيعات من رأس المال", "قسمة المشتريات على عدد الفواتير"],
    "الجرد الدوري يعتمد على الجرد الفعلي نهاية الفترة، بخلاف الجرد المستمر الذي يحدث المخزون مع كل حركة.",
    "Under a Periodic Inventory system, ending inventory is determined by:",
    ["A physical inventory count at period-end", "Automatic deduction after each sales invoice", "Subtracting sales from share capital", "Dividing purchases by invoice count"],
    "Periodic systems rely on physical counts at period-end, unlike perpetual systems."),

  q("c_b13", "beginner", "journal_entries",
    "ما هو القيد الصحيح عند تحصيل مبلغ نقدي من أحد العملاء سداداً لرصيده السابق؟",
    ["من حـ/ الصندوق إلى حـ/ العملاء", "من حـ/ الصندوق إلى حـ/ المبيعات", "من حـ/ العملاء إلى حـ/ الصندوق", "من حـ/ المبيعات إلى حـ/ العملاء"],
    "الصندوق زاد فيصبح مديناً، ورصيد العميل نقص فيصبح دائناً (المبيعات أُثبتت وقت البيع الآجل).",
    "What is the correct entry when collecting cash from a customer for a prior credit sale?",
    ["Dr. Cash / Cr. Accounts Receivable", "Dr. Cash / Cr. Sales Revenue", "Dr. Accounts Receivable / Cr. Cash", "Dr. Sales Revenue / Cr. Accounts Receivable"],
    "Cash increases (Debit) and Accounts Receivable decreases (Credit); revenue was already recorded at sale."),

  q("c_b14", "beginner", "income_statement",
    "أي من الحسابات التالية يُعد «مخفضاً لإجمالي المبيعات» (Contra-Revenue)؟",
    ["مردودات المبيعات والخصم المسموح به", "مردودات المشتريات والخصم المكتسب", "تكلفة البضاعة المباعة", "مصاريف الشحن للخارج"],
    "مردودات المبيعات والخصم المسموح به يُطرحان من إجمالي المبيعات للوصول إلى صافي المبيعات.",
    "Which of the following is classified as a Contra-Revenue account?",
    ["Sales Returns and Sales Discounts", "Purchase Returns and Purchase Discounts", "Cost of Goods Sold", "Freight-Out Expense"],
    "Sales Returns & Allowances and Sales Discounts are deducted from Gross Sales to reach Net Sales."),

  q("c_b15", "beginner", "balance_sheet",
    "«الإيرادات المحصلة مقدماً» من العملاء قبل تقديم الخدمة تُصنف في الميزانية كـ:",
    ["التزام متداول (إيراد غير مكتسب)", "أصل متداول", "إيراد مكتسب في قائمة الدخل فوراً", "احتياطي قانوني"],
    "تظل التزاماً على الشركة حتى تؤدي الخدمة أو تسلم البضاعة للعميل.",
    "Cash received in advance from customers before delivering goods/services is classified as:",
    ["Current Liability (Unearned Revenue)", "Current Asset", "Immediate Revenue on Income Statement", "Legal Reserve"],
    "Unearned revenue represents an obligation to deliver goods or services in the future."),

  q("c_b16", "beginner", "cash_flow",
    "أي مما يلي يمثل «تدفقاً نقدياً داخلاً من نشاط استثماري»؟",
    ["بيع مبنى أو معدة قديمة نقداً", "بيع بضاعة للعملاء نقداً", "الحصول على قرض بنكي طويل الأجل", "سداد مستحقات الموردين نقداً"],
    "بيع وشراء الأصول الثابتة يندرج ضمن الأنشطة الاستثمارية، أما بيع البضاعة وسداد الموردين فتشغيلي.",
    "Which of the following is a cash inflow from Investing Activities?",
    ["Cash proceeds from selling old equipment", "Cash sales to customers", "Obtaining a long-term bank loan", "Paying suppliers in cash"],
    "Buying and selling fixed assets are Investing Activities; sales and supplier payments are Operating."),

  q("c_b17", "beginner", "tax_audit",
    "ما هو المستند الأساسي الذي يثبت واقعة الشراء من المورد ويجب مراجعته قبل الصرف؟",
    ["فاتورة المورد المعتمدة مع إذن الاستلام المخزني", "أمر الشراء فقط بدون استلام", "إيصال السداد النقدي فقط", "عرض السعر المبدئي من المورد"],
    "المراجعة السليمة تطابق أمر الشراء مع إذن الاستلام الفعلي وفاتورة المورد (Three-Way Match).",
    "What primary documents verify a purchase before authorizing supplier payment?",
    ["Approved vendor invoice matched with receiving report and PO", "Purchase order alone", "Cash payment receipt alone", "Initial vendor price quotation"],
    "Proper internal control uses Three-Way Matching: PO, Receiving Report, and Vendor Invoice."),

  q("c_b18", "beginner", "journal_entries",
    "في نهاية السنة المالية، أي الحسابات التالية تُقفل في حساب الأرباح والخسائر ولا يُرحل رصيدها للعام الجديد؟",
    ["الإيرادات والمصروفات", "الأصول والالتزامات", "رأس المال والنقدية", "العملاء والموردون"],
    "الحسابات الاسمية (المؤقتة) مثل الإيرادات والمصروفات تُقفل نهاية السنة، أما الحقيقية فتُرحل.",
    "At year-end, which accounts are closed to zero and NOT carried forward to the next year?",
    ["Revenues and Expenses (Temporary Accounts)", "Assets and Liabilities", "Share Capital and Cash", "Receivables and Payables"],
    "Temporary (nominal) accounts are closed at period-end, whereas permanent accounts carry forward."),

  q("c_b19", "beginner", "income_statement",
    "ما هي قاعدة «الحيطة والحذر» (التحفظ) في المحاسبة؟",
    ["الاعتراف بالخسائر المتوقعة فوراً وعدم الاعتراف بالأرباح إلا عند تحققها", "تسجيل الأرباح المتوقعة قبل بيع البضاعة", "تأجيل تسجيل المصروفات للعام القادم", "إظهار الأصول بأعلى قيمة سوقية دائماً"],
    "التحفظ يمنع تضخيم الأرباح أو الأصول ويلزم بتكوين مخصصات للخسائر المحتملة.",
    "What does the Prudence (Conservatism) concept in accounting require?",
    ["Anticipate probable losses immediately, but recognize gains only when realized", "Record expected profits before sales occur", "Defer expenses to future periods", "Always value assets at highest market price"],
    "Conservatism avoids overstating assets/income and provides for probable losses."),

  q("c_b20", "beginner", "cash_flow",
    "سداد أصل قرض بنكي وتوزيعات الأرباح النقدية للمساهمين يُصنفان ضمن:",
    ["الأنشطة التمويلية", "الأنشطة التشغيلية", "الأنشطة الاستثمارية", "مصروفات البيع والتوزيع"],
    "التعاملات مع المقرضين (أصل القرض) والمساهمين (رأس المال والتوزيعات) هي أنشطة تمويلية.",
    "Repaying bank loan principal and paying cash dividends to shareholders are classified under:",
    ["Financing Activities", "Operating Activities", "Investing Activities", "Selling Expenses"],
    "Transactions with debt lenders (principal) and equity owners are Financing Activities."),

  // ==================== المتوسط (INTERMEDIATE - 20) ====================
  q("c_i01", "intermediate", "income_statement",
    "ما هو المبدأ المحاسبي الذي يفرض تسجيل الإيرادات عند تحققها والمصروفات عند حدوثها بغض النظر عن السداد؟",
    ["أساس الاستحقاق ومبدأ المقابلة", "الأساس النقدي", "مبدأ التكلفة التاريخية", "مبدأ الثبات"],
    "أساس الاستحقاق يثبت المعاملات عند نشوئها وليس عند تحصيل أو سداد النقدية.",
    "Which principle requires recognizing revenues when earned and expenses when incurred regardless of cash movement?",
    ["Accrual Basis and Matching Principle", "Cash Basis", "Historical Cost Principle", "Consistency Principle"],
    "Accrual accounting recognizes economic events when they occur, not when cash changes hands."),

  q("c_i02", "intermediate", "balance_sheet",
    "في مذكرة التسوية البنكية، كيف تُعالج «الشيكات الصادرة للموردين ولم تُصرف من البنك بعد»؟",
    ["تُطرح من رصيد كشف حساب البنك", "تُطرح من رصيد البنك في دفاتر الشركة", "تُضاف إلى رصيد كشف حساب البنك", "تُضاف إلى رصيد الدفاتر"],
    "الشيكات الصادرة خصمتها الشركة بالفعل من دفاترها، لذا تُطرح من رصيد البنك للوصول للرصيد الصحيح.",
    "In a bank reconciliation, how are 'Outstanding Checks' (issued but not yet cleared) treated?",
    ["Deducted from the Bank Statement balance", "Deducted from the Book balance", "Added to the Bank Statement balance", "Added to the Book balance"],
    "Outstanding checks are already deducted in the company's books, so they are deducted from bank balance."),

  q("c_i03", "intermediate", "cost_inventory",
    "في فترات ارتفاع الأسعار (التضخم)، أي طريقة تسعير للمخزون تؤدي إلى أعلى صافي ربح وأعلى قيمة لمخزون آخر المدة؟",
    ["طريقة الوارد أولاً صادر أولاً (FIFO)", "طريقة المتوسط المرجح", "طريقة الوارد أخيراً صادر أولاً (LIFO)", "التكلفة المعيارية"],
    "في FIFO البضاعة القديمة الأرخص تدخل في التكلفة فتنخفض تكلفة المبيعات ويرتفع الربح والمخزون.",
    "During periods of rising prices (inflation), which inventory method yields the highest Net Income and Ending Inventory?",
    ["FIFO (First-In, First-Out)", "Weighted Average Cost", "LIFO (Last-In, First-Out)", "Standard Costing"],
    "Under FIFO, older lower costs flow into COGS, leaving higher recent costs in inventory."),

  q("c_i04", "intermediate", "journal_entries",
    "ما هي طبيعة حساب «مجمع الإهلاك» وأين يظهر في القوائم المالية؟",
    ["حساب دائن مقابل للأصل (يُطرح من الأصول الثابتة بالميزانية)", "مصروف مدين يظهر في قائمة الدخل", "التزام طويل الأجل في الميزانية", "أصل غير ملموس"],
    "مجمع الإهلاك حساب مقابل أصل طبيعته دائنة ويُخصم من تكلفة الأصل في الميزانية.",
    "What is the nature of 'Accumulated Depreciation' and where is it presented?",
    ["Credit contra-asset account (deducted from Fixed Assets on the Balance Sheet)", "Debit expense account on the Income Statement", "Long-term liability on the Balance Sheet", "Intangible asset"],
    "Accumulated Depreciation is a contra-asset with a credit balance deducted from gross PP&E."),

  q("c_i05", "intermediate", "cash_flow",
    "عند إعداد التدفقات النقدية بالطريقة غير المباشرة، فإن زيادة رصيد «العملاء» خلال السنة:",
    ["تُطرح من صافي الربح ضمن الأنشطة التشغيلية", "تُضاف إلى صافي الربح ضمن الأنشطة التشغيلية", "تُطرح ضمن الأنشطة الاستثمارية", "لا تؤثر على التدفقات النقدية"],
    "زيادة العملاء تعني أن جزءاً من المبيعات لم يُحصل نقداً بعد، لذا يُطرح من صافي الربح.",
    "Under the indirect method of Cash Flows, an increase in Accounts Receivable during the year is:",
    ["Deducted from Net Income in Operating Activities", "Added to Net Income in Operating Activities", "Deducted in Investing Activities", "Ignored as non-cash"],
    "An increase in receivables means sales were recorded without collecting cash yet, so it is deducted."),

  q("c_i06", "intermediate", "balance_sheet",
    "الفرق الجوهري بين «نسبة التداول» و«نسبة السيولة السريعة» هو استبعاد:",
    ["المخزون والمصروفات المدفوعة مقدماً", "رصيد العملاء وأوراق القبض", "الالتزامات المتداولة", "النقدية بالبنك"],
    "السيولة السريعة تقيس القدرة الفورية على السداد فتستبعد المخزون والمقدمات لصعوبة تسييلها فوراً.",
    "The key difference between the Current Ratio and the Quick Ratio is that the Quick Ratio excludes:",
    ["Inventory and Prepaid Expenses", "Accounts Receivable", "Current Liabilities", "Cash and Equivalents"],
    "The Quick Ratio excludes inventory and prepaids because they are less liquid than cash and receivables."),

  q("c_i07", "intermediate", "tax_audit",
    "ما هو الغرض من تكوين «مخصص الديون المشكوك في تحصيلها»؟",
    ["تقييم العملاء بصافي القيمة القابلة للتحقق ومقابلة الخسائر المتوقعة", "توزيع أرباح إضافية على المساهمين", "إعدام جميع فواتير العملاء تلقائياً", "زيادة قيمة الأصول المتداولة"],
    "المخصص يعكس الخسائر الائتمانية المتوقعة ليظهر رصيد العملاء بقيمته المتوقع تحصيلها فعلاً.",
    "What is the purpose of establishing an Allowance for Doubtful Accounts?",
    ["To report receivables at Net Realizable Value and recognize expected credit losses", "To distribute extra dividends", "To automatically write off all customers", "To inflate Current Assets"],
    "The allowance applies prudence and ensures Accounts Receivable are stated at Net Realizable Value."),

  q("c_i08", "intermediate", "cost_inventory",
    "نقطة التعادل (Break-Even Point) هي مستوى المبيعات الذي عنده:",
    ["إجمالي الإيرادات = إجمالي التكاليف (الربح = صفر)", "هامش المساهمة = صفر", "التكاليف المتغيرة = التكاليف الثابتة", "مجمل الربح = صافي المبيعات"],
    "عند نقطة التعادل يتساوى هامش المساهمة الكلي مع التكاليف الثابتة فيكون صافي الربح صفراً.",
    "The Break-Even Point is the sales volume at which:",
    ["Total Revenues equal Total Costs (Operating Profit = 0)", "Contribution Margin equals zero", "Variable Costs equal Fixed Costs", "Gross Profit equals Net Sales"],
    "At break-even, total contribution margin covers fixed costs exactly, leaving zero profit or loss."),

  q("c_i09", "intermediate", "journal_entries",
    "إذا دُفع إيجار سنوي مقدماً في 1 يوليو، ما هو قيد التسوية الصحيح في 31 ديسمبر؟",
    ["من حـ/ مصروف الإيجار إلى حـ/ الإيجار المقدم (بقيمة 6 أشهر)", "من حـ/ الإيجار المقدم إلى حـ/ الصندوق (بقيمة 12 شهراً)", "من حـ/ مصروف الإيجار إلى حـ/ الإيجار المستحق", "لا يُجرى أي قيد تسوية"],
    "ما يخص الفترة من 1 يوليو لـ 31 ديسمبر (6 أشهر) يُحول من الأصل (المقدم) إلى المصروف.",
    "If 12 months' rent was paid in advance on July 1, what is the Dec 31 adjusting entry?",
    ["Dr. Rent Expense / Cr. Prepaid Rent (for 6 months)", "Dr. Prepaid Rent / Cr. Cash (for 12 months)", "Dr. Rent Expense / Cr. Accrued Rent", "No adjusting entry needed"],
    "Six months (July–Dec) have expired and must be transferred from Prepaid Rent (asset) to Rent Expense."),

  q("c_i10", "intermediate", "income_statement",
    "كيف يتم حساب «الربح التشغيلي (EBIT)» من قائمة الدخل؟",
    ["مجمل الربح - المصروفات البيعية والإدارية والعمومية", "صافي المبيعات - الضرائب والفوائد", "مجمل الربح - تكلفة البضاعة المباعة", "صافي الربح - الإهلاك"],
    "الربح التشغيلي يقيس كفاءة النشاط الأساسي قبل الفوائد التمويلية وضرائب الدخل.",
    "How is Operating Income (EBIT) derived on a multi-step Income Statement?",
    ["Gross Profit minus Selling, General & Administrative Expenses", "Net Sales minus Interest and Taxes", "Gross Profit minus COGS", "Net Income minus Depreciation"],
    "EBIT measures core operating profitability before deducting interest and income taxes."),

  q("c_i11", "intermediate", "balance_sheet",
    "ما هي المعالجة الصحيحة لـ «مصروفات الصيانة الدورية» مقابل «التطوير الجوهري الذي يطيل عمر الآلة»؟",
    ["الصيانة مصروف بقائمة الدخل، والتطوير الجوهري يُرسمل على تكلفة الأصل", "كلاهما يُرسمل على تكلفة الأصل", "كلاهما يُسجل كمصروف جاري", "الصيانة تُخصم من حقوق الملكية"],
    "النفقات الإيرادية تذهب لقائمة الدخل، والرأسمالية التي تزيد الكفاءة أو العمر الإنتاجي تُرسمل.",
    "How are routine repairs treated vs. major overhauls that extend an asset's useful life?",
    ["Routine repairs are expensed; major overhauls are capitalized to the asset", "Both are capitalized to the asset", "Both are expensed immediately", "Repairs are deducted from equity"],
    "Revenue expenditures go to the Income Statement; capital improvements are added to asset carrying cost."),

  q("c_i12", "intermediate", "cash_flow",
    "لماذا يُضاف «مصروف الإهلاك» إلى صافي الربح عند إعداد التدفقات النقدية بالطريقة غير المباشرة؟",
    ["لأنه مصروف غير نقدي خفّض صافي الربح دون خروج نقدية فعلية", "لأنه يمثل تدفقاً نقدياً داخلاً من بيع الأصول", "لأنه ضريبة مستردة من الدولة", "لزيادة رصيد الأصول الثابتة"],
    "الإهلاك قلل صافي الربح دفترياً لكنه لم يسحب نقداً من الخزينة أو البنك.",
    "Why is Depreciation Expense added back to Net Income under the indirect Cash Flow method?",
    ["Because it is a non-cash expense that reduced Net Income without a cash outflow", "Because it represents a cash inflow from asset sales", "Because it is a tax refund", "To increase Fixed Assets"],
    "Depreciation lowered accounting profit without consuming cash, so it must be added back."),

  q("c_i13", "intermediate", "cost_inventory",
    "في محاسبة التكاليف، أي مما يلي يُعد مثالاً على «التكلفة الثابتة» في المدى القصير؟",
    ["إيجار المصنع السنوي ومرتب مدير الإنتاج", "تكلفة المواد الخام المباشرة لكل وحدة", "عمولة المبيعات كنسبة من المبيعات", "تغليف كل منتج مُباع"],
    "التكلفة الثابتة لا تتغير بتغير حجم الإنتاج ضمن المدى الملائم، بخلاف المواد الخام والعمولات.",
    "Which of the following is a Fixed Cost in the short run?",
    ["Annual factory rent and plant manager's salary", "Direct raw materials per unit", "Sales commission per unit sold", "Product packaging per unit"],
    "Fixed costs remain constant in total within the relevant range regardless of production volume."),

  q("c_i14", "intermediate", "tax_audit",
    "في المراجعة الداخلية، «إخفاء عجز نقدي حالي بتغطيته من تحصيلات عملاء لاحقين» يُعرف بعملية:",
    ["التغطية المتتالية أو الترحيل الاحتيالي (Lapping)", "التسوية البنكية الدورية", "المطابقة الثلاثية", "الجرد المفاجئ"],
    "الـ Lapping هو سرقة تحصيل عميل وتغطيته بتحصيل عميل آخر لاحقاً؛ ويكتشفه إرسال مصادقات العملاء.",
    "Concealing a cash shortage by using subsequent customer collections to cover earlier ones is called:",
    ["Lapping", "Bank Reconciliation", "Three-Way Matching", "Surprise Count"],
    "Lapping is a receivables fraud scheme typically detected through customer confirmations and segregation of duties."),

  q("c_i15", "intermediate", "journal_entries",
    "عند شطب (إعدام) دين مؤكد عدم تحصيله في ظل وجود «مخصص ديون مشكوك فيها» كافٍ، ما القيد؟",
    ["من حـ/ مخصص الديون المشكوك فيها إلى حـ/ العملاء", "من حـ/ مصروف الديون المعدومة إلى حـ/ العملاء", "من حـ/ العملاء إلى حـ/ المخصص", "من حـ/ المخصص إلى حـ/ المبيعات"],
    "المصروف أُثبت سابقاً عند تكوين المخصص، لذا عند الإعدام الفعلي يُستخدم المخصص مباشرة.",
    "When writing off an uncollectible account under the Allowance Method, what is the entry?",
    ["Dr. Allowance for Doubtful Accounts / Cr. Accounts Receivable", "Dr. Bad Debt Expense / Cr. Accounts Receivable", "Dr. Accounts Receivable / Cr. Allowance", "Dr. Allowance / Cr. Sales"],
    "The expense was already recognized when the allowance was created; write-off reduces both allowance and AR."),

  q("c_i16", "intermediate", "income_statement",
    "ما هو تأثير إغفال تسجيل «بضاعة آخر المدة» بأقل من قيمتها الحقيقية في نهاية السنة؟",
    ["ارتفاع تكلفة البضاعة المباعة وانخفاض صافي ربح السنة", "انخفاض تكلفة البضاعة المباعة وارتفاع صافي الربح", "ارتفاع قيمة الأصول المتداولة", "لا يوجد أي تأثير على صافي الربح"],
    "لأن تكلفة المبيعات = أول المدة + المشتريات - آخر المدة؛ فنقص آخر المدة يرفع التكلفة ويخفض الربح.",
    "What is the effect of understating Ending Inventory at year-end?",
    ["COGS is overstated and Net Income is understated", "COGS is understated and Net Income is overstated", "Current Assets are overstated", "No effect on Net Income"],
    "Since COGS = Beg Inv + Purchases - End Inv, understating Ending Inventory inflates COGS and lowers Net Income."),

  q("c_i17", "intermediate", "balance_sheet",
    "أي من النسب التالية تقيس قدرة الشركة على سداد التزاماتها المتداولة دون الاعتماد على بيع المخزون؟",
    ["نسبة السيولة السريعة (Quick Ratio)", "نسبة التداول (Current Ratio)", "معدل دوران المخزون", "هامش صافي الربح"],
    "نسبة السيولة السريعة = (النقدية + الاستثمارات قصيرة الأجل + العملاء) ÷ الالتزامات المتداولة.",
    "Which ratio measures ability to pay short-term liabilities without relying on selling inventory?",
    ["Quick Ratio (Acid-Test)", "Current Ratio", "Inventory Turnover", "Net Profit Margin"],
    "Quick Ratio = (Cash + Marketable Securities + Receivables) / Current Liabilities."),

  q("c_i18", "intermediate", "cash_flow",
    "أي مما يلي يمثل «تدفقاً نقدياً خارجاً من نشاط تمويلي»؟",
    ["شراء أسهم خزينة أو سداد توزيعات أرباح للمساهمين", "شراء سندات استثمارية في شركة أخرى", "دفع فواتير الكهرباء والمرتبات", "شراء مخزون بضاعة نقداً"],
    "التوزيعات وأسهم الخزينة وأصل القروض تخص التمويل، أما المرتبات والمخزون فتشغيلي، وشراء السندات استثماري.",
    "Which of the following is a Financing Cash Outflow?",
    ["Repurchasing treasury stock or paying cash dividends", "Buying investment bonds of another company", "Paying salaries and utilities", "Buying inventory for cash"],
    "Dividends and treasury share buybacks are Financing outflows; inventory/salaries are Operating."),

  q("c_i19", "intermediate", "tax_audit",
    "متى تُعد «الضرائب المستقطعة من المنبع (الخصم والتحصيل تحت حساب الضريبة)» المخصومة من فواتير الشركة لدى عملائها:",
    ["أصل متداول (ضريبة خصم مدينة تُخصم من ضريبة الدخل السنوية)", "مصروف تشغيلي نهائي بقائمة الدخل", "التزام متداول على الشركة", "إيراد متنوع"],
    "المبالغ التي يخصمها العملاء ويوردونها للضرائب لصالح الشركة هي دفعة مقدمة من ضريبة دخل الشركة.",
    "Withholding taxes deducted by customers from the company's sales invoices are treated as:",
    ["A current asset (tax credit offset against annual income tax)", "A final operating expense", "A current liability", "Miscellaneous revenue"],
    "Withholding tax credits act as advance tax payments offset against the company's annual income tax liability."),

  q("c_i20", "intermediate", "cost_inventory",
    "إذا انخفضت تكلفة البضاعة المباعة نتيجة خطأ في احتساب الإهلاك الإنتاجي بالزيادة في حساب المخزون، فإن الخطأ يؤثر على:",
    ["تضخيم الأصول (المخزون) وتضخيم صافي الربح", "تخفيض الأصول وتخفيض صافي الربح", "الالتزامات فقط", "التدفقات التمويلية فقط"],
    "بقاء تكلفة زائدة في المخزون يقلل تكلفة المبيعات فيرفع صافي الربح والأصول معاً.",
    "If ending inventory is accidentally overstated due to a costing error, the impact is:",
    ["Both Total Assets and Net Income are overstated", "Both Total Assets and Net Income are understated", "Liabilities only are affected", "Financing cash flows only"],
    "Overstating ending inventory lowers COGS, which artificially increases both Net Income and Assets."),

  // ==================== المحترف (PRO - 20) ====================
  q("c_p01", "pro", "cost_inventory",
    "وفقاً لمعيار المحاسبة الدولي IAS 2، يُقاس المخزون في نهاية الفترة على أساس:",
    ["التكلفة أو صافي القيمة الاستردادية (NRV) أيهما أقل", "التكلفة التاريخية أو القيمة السوقية أيهما أكبر", "سعر البيع المقدر بدون خصم تكاليف البيع", "التكلفة الاستبدالية دائماً"],
    "معيار IAS 2 يلزم بتقييم المخزون بالتكلفة أو صافي القيمة القابلة للتحقق أيهما أقل.",
    "Under IAS 2, Inventories at period-end must be measured at:",
    ["The lower of Cost and Net Realizable Value (NRV)", "The higher of Cost and Market Value", "Estimated selling price before selling costs", "Replacement cost in all cases"],
    "IAS 2 mandates measuring inventory at the lower of cost and NRV."),

  q("c_p02", "pro", "income_statement",
    "طبقاً لمعيار IFRS 15 (الإيراد من العقود مع العملاء)، يتم الاعتراف بالإيراد عند:",
    ["نقل السيطرة على السلعة أو الخدمة للعميل والوفاء بالتزام الأداء", "توقيع العقد واستلام الدفعة المقدمة فوراً", "إصدار أمر التوريد الداخلي", "تحصيل كامل الفاتورة نقداً فقط"],
    "يركز IFRS 15 على نقل السيطرة والوفاء بالتزامات الأداء كمحدد لتوقيت الاعتراف بالإيراد.",
    "Under IFRS 15 (Revenue from Contracts with Customers), revenue is recognized when:",
    ["Control of the good or service is transferred and the performance obligation is satisfied", "The contract is signed and a deposit is received", "An internal purchase order is issued", "Full cash collection occurs regardless of delivery"],
    "IFRS 15 uses transfer of control upon satisfying performance obligations as the recognition trigger."),

  q("c_p03", "pro", "balance_sheet",
    "وفقاً لمعيار عقود الإيجار IFRS 16، كيف يثبت المستأجر عقد الإيجار طويل الأجل في دفاتره؟",
    ["الاعتراف بأصل حق استخدام (ROU) والتزام إيجار في الميزانية", "إثبات قسط الإيجار كمصروف شهري فقط خارج الميزانية", "تسجيل الأصل بالكامل كإيراد مؤجل", "إثبات الالتزام فقط دون أصل مقابل"],
    "معيار IFRS 16 ألغى التمويل خارج الميزانية للمستأجر وألزم بإثبات أصل حق الاستخدام والتزام الإيجار.",
    "Under IFRS 16 (Leases), how does a lessee account for most long-term leases?",
    ["Recognize a Right-of-Use (ROU) asset and a Lease Liability on the Balance Sheet", "Record lease payments strictly as off-balance-sheet rent expense", "Record the asset as deferred revenue", "Recognize only a liability without a corresponding asset"],
    "IFRS 16 requires lessees to recognize both an ROU asset and a lease liability on the balance sheet."),

  q("c_p04", "pro", "tax_audit",
    "متى ينشأ «التزام ضريبي مؤجل» (Deferred Tax Liability) وفق معيار IAS 12؟",
    ["عندما يؤدي فرق مؤقت إلى تأجيل ضريبة للمستقبل (مثل تسريع الإهلاك الضريبي)", "عند وجود خسائر ضريبية مرحلة للمستقبل", "عند دفع الضريبة مقدماً لمصلحة الضرائب", "عند وجود فروق دائمة غير خاضعة للضريبة"],
    "الإهلاك الضريبي المعجل يخفض الضريبة الحالية ولكنه يرفع الضريبة مستقبلاً فينشأ التزام ضريبي مؤجل.",
    "When does a Deferred Tax Liability (DTL) arise under IAS 12?",
    ["When taxable temporary differences defer tax payments to future periods (e.g., accelerated tax depreciation)", "When tax losses are carried forward", "When taxes are prepaid in cash", "From permanent non-taxable differences"],
    "Accelerated tax depreciation reduces current tax now and creates higher future taxable amounts (DTL)."),

  q("c_p05", "pro", "balance_sheet",
    "وفق معيار اضمحلال الأصول IAS 36، تتم مقارنة القيمة الدفترية للأصل مع «القيمة القابلة للاسترداد» والتي تمثل:",
    ["القيمة العادلة مطروحاً منها تكاليف الاستبعاد، أو قيمة الاستخدام أيهما أعلى", "القيمة العادلة مطروحاً منها تكاليف الاستبعاد، أو قيمة الاستخدام أيهما أقل", "التكلفة التاريخية مطروحاً منها الخردة", "القيمة السوقية الإجمالية قبل تكاليف البيع"],
    "الشركة تختار أعلى قيمة تحققها من الأصل سواء ببيعه أو الاستمرار في استخدامه.",
    "Under IAS 36 (Impairment of Assets), Recoverable Amount is defined as:",
    ["The higher of Fair Value less costs of disposal and Value in Use", "The lower of Fair Value less costs of disposal and Value in Use", "Historical cost less residual value", "Gross market value before selling costs"],
    "Recoverable amount reflects the maximum economic benefit obtainable via sale or continued use."),

  q("c_p06", "pro", "cash_flow",
    "وفق معيار IAS 7، كيف تُصنف «توزيعات الأرباح المدفوعة للمساهمين» و«شراء أصول ثابتة نقداً» على الترتيب؟",
    ["نشاط تمويلي / نشاط استثماري", "نشاط تشغيلي / نشاط استثماري", "نشاط استثماري / نشاط تمويلي", "كلاهما نشاط تشغيلي"],
    "توزيعات الأرباح المدفوعة تخص هيكل رأس المال (تمويلي)، وشراء الأصول الثابتة (استثماري).",
    "Under IAS 7, 'Dividends Paid to Shareholders' and 'Cash Purchase of Equipment' are classified respectively as:",
    ["Financing Activity / Investing Activity", "Operating Activity / Investing Activity", "Investing Activity / Financing Activity", "Both Operating Activities"],
    "Dividends paid relate to equity financing, whereas buying PP&E is an investing cash outflow."),

  q("c_p07", "pro", "tax_audit",
    "عند اكتشاف «أحداث بعد فترة التقرير» (IAS 10) تؤكد وجود ظرف كان قائماً بالفعل في تاريخ الميزانية (مثل إفلاس عميل مدين منذ ديسمبر):",
    ["تُعد حدثاً معدلاً يجب تعديل القوائم المالية به", "تُعد حدثاً غير معدل يُكتفى بالإفصاح عنه فقط", "تُرحل للعام القادم دون تعديل أو إفصاح", "تُعالج في حقوق الملكية مباشرة"],
    "الحدث الذي يثبت حالة قائمة عند تاريخ الميزانية هو حدث معدل يتطلب تعديل الأرقام.",
    "Under IAS 10, an event after the reporting period confirming a condition existing at the balance sheet date (e.g., customer bankruptcy) is:",
    ["An Adjusting Event requiring adjustment to the financial statements", "A Non-Adjusting Event requiring disclosure only", "Deferred to next year with no action", "Recorded directly in Equity"],
    "Events providing evidence of conditions existing at the reporting date require adjusting the statements."),

  q("c_p08", "pro", "cost_inventory",
    "في محاسبة التكاليف المعيارية، إذا كان السعر الفعلي للمادة الخام أعلى من السعر المعياري، فإن انحراف السعر يكون:",
    ["انحرافاً غير مفضل (Unfavorable)", "انحرافاً مفضلاً (Favorable)", "انحرافاً صفرياً", "انحراف كفاءة كمية"],
    "ارتفاع التكلفة الفعلية عن المعيار المخطط يعني زيادة العبء على الشركة فهو انحراف غير مفضل.",
    "In standard costing, if actual raw material price exceeds standard price, the Material Price Variance is:",
    ["Unfavorable", "Favorable", "Zero variance", "An efficiency variance"],
    "Paying more per unit than planned increases cost and results in an unfavorable variance."),

  q("c_p09", "pro", "journal_entries",
    "وفق معيار الأصول غير الملموسة IAS 38، كيف تُعالج «تكاليف مرحلة البحث» مقابل «تكاليف مرحلة التطوير» المجدية تقنياً وتجارياً؟",
    ["البحث يُثبت مصروفاً فوراً، والتطوير يُرسمل كأصل غير ملموس إذا تحققت شروطه", "كلاهما يُرسمل كأصل غير ملموس", "كلاهما يُثبت مصروفاً فوراً", "البحث يُرسمل والتطوير يُسجل مصروفاً"],
    "تكاليف البحث لا تضمن منافع اقتصادية بعد فتُصرف، أما التطوير المستوفي للشروط الستة فيُرسمل.",
    "Under IAS 38, how are Research Phase costs treated vs. qualifying Development Phase costs?",
    ["Research is expensed immediately; Development is capitalized if strict criteria are met", "Both are capitalized as intangible assets", "Both are expensed immediately", "Research is capitalized and Development is expensed"],
    "IAS 38 prohibits capitalizing research costs, while development costs meeting all criteria are capitalized."),

  q("c_p10", "pro", "balance_sheet",
    "وفق معيار المخصصات IAS 37، متى يتم الاعتراف بـ «مخصص» في الميزانية مقابل «التزام محتمل» بالإيضاحات؟",
    ["المخصص للالتزامات المرجح خروج موارد لسدادها (أكثر من 50%) ويمكن تقديرها بموثوقية", "المخصص للالتزامات الممكنة أقل من 50%", "يُعترف بكليهما في الميزانية", "المخصص يُثبت في قائمة الدخل الشامل الآخر فقط"],
    "الالتزامات المرجحة والمقدرة بموثوقية تُسجل مخصصاً بالميزانية، والمحتملة فقط يُفصح عنها بالإيضاحات.",
    "Under IAS 37, when is a Provision recognized on the Balance Sheet vs. a Contingent Liability disclosed?",
    ["Recognize a provision when an outflow is probable (>50%) and reliably measurable", "Recognize a provision when an outflow is merely possible (<50%)", "Recognize both on the Balance Sheet", "Record provisions only in OCI"],
    "Probable and reliably measurable present obligations require a provision; possible ones are disclosed only."),

  q("c_p11", "pro", "income_statement",
    "وفق معيار IAS 8، كيف يُعالج «تغيير التقدير المحاسبي» (مثل تغيير العمر الإنتاجي للآلة) مقابل «تصحيح خطأ جوهري سابق»؟",
    ["تغيير التقدير بأثر مستقبلي (Prospective)، وتصحيح الخطأ بأثر رجعي (Retrospective)", "كلاهما بأثر رجعي في الأرباح المرحلة", "كلاهما بأثر مستقبلي فقط", "تغيير التقدير بأثر رجعي وتصحيح الخطأ بأثر مستقبلي"],
    "التقديرات تعدل الفترة الحالية والمستقبلية، أما الأخطاء والسياسات فتُعدل بأثر رجعي.",
    "Under IAS 8, how is a Change in Accounting Estimate treated vs. a Prior Period Material Error?",
    ["Estimate changes are applied prospectively; prior period errors are restated retrospectively", "Both are adjusted retrospectively", "Both are applied prospectively only", "Estimates retrospectively and errors prospectively"],
    "IAS 8 applies estimate changes prospectively and corrects material prior errors via retrospective restatement."),

  q("c_p12", "pro", "journal_entries",
    "عند تطبيق «نموذج إعادة التقييم» في معيار IAS 16 وحدثت زيادة في قيمة الأصل لأول مرة، أين يُثبت فائض إعادة التقييم؟",
    ["في الدخل الشامل الآخر (OCI) ويتراكم في احتياطي إعادة التقييم بحقوق الملكية", "مباشرة في صافي ربح قائمة الدخل", "يُخفض به مصروف الإهلاك السابق", "في الالتزامات طويلة الأجل"],
    "فائض إعادة التقييم لا يدخل الأرباح والخسائر إلا إذا كان يعكس عجزاً سابقاً مُعترفاً به في قائمة الدخل.",
    "Under IAS 16 Revaluation Model, where is an initial upward revaluation surplus recognized?",
    ["In Other Comprehensive Income (OCI) and accumulated in Revaluation Surplus in Equity", "Directly in Profit or Loss", "As a reduction of prior Depreciation Expense", "In Long-Term Liabilities"],
    "Initial revaluation increases go to OCI / Revaluation Surplus unless reversing a prior P&L impairment."),

  q("c_p13", "pro", "cash_flow",
    "وفق معيار IAS 7، هل تُدرج معاملات «الاستثمار والتمويل غير النقدية» (مثل شراء أصل مقابل إصدار أسهم) داخل جسم قائمة التدفقات النقدية؟",
    ["لا، تُستبعد من جسم القائمة ويُفصح عنها في الإيضاحات المتممة", "نعم، تُدرج ضمن الأنشطة الاستثمارية والتمويلية معاً", "تُدرج ضمن الأنشطة التشغيلية", "تُضاف لرصيد النقدية آخر المدة"],
    "القائمة تعرض التدفقات النقدية الفعلية فقط، أما المبادلات غير النقدية فيُفصح عنها بالإيضاحات.",
    "Under IAS 7, are non-cash investing and financing transactions (e.g., acquiring an asset by issuing shares) included inside the Cash Flow Statement?",
    ["No, they are excluded from the statement and disclosed in the notes", "Yes, included in both Investing and Financing sections", "Included in Operating Activities", "Added to ending cash balance"],
    "IAS 7 excludes non-cash transactions from the statement itself and requires note disclosure."),

  q("c_p14", "pro", "tax_audit",
    "في معيار الأدوات المالية IFRS 9، ما هو أساس حساب مخصص خسائر الائتمان للعملاء (الديون المشكوك فيها)؟",
    ["نموذج الخسائر الائتمانية المتوقعة (ECL) بناءً على مخاطر المستقبل والتاريخ", "نموذج الخسارة المتكبدة فعلاً عند الإفلاس فقط", "نسبة ثابتة عشوائية يحددها المراجع", "عدم تكوين مخصص للعملاء مطلقاً"],
    "استبدل IFRS 9 نموذج الخسارة المتكبدة بنموذج الخسائر الائتمانية المتوقعة المستقبلي.",
    "Under IFRS 9, what model is used to recognize credit impairment for trade receivables?",
    ["Expected Credit Loss (ECL) model considering forward-looking and historical data", "Incurred loss model only upon legal default", "Arbitrary fixed percentage", "No allowance permitted"],
    "IFRS 9 replaced the incurred loss model with the forward-looking Expected Credit Loss (ECL) model."),

  q("c_p15", "pro", "balance_sheet",
    "عند الاستحواذ على شركة أخرى (IFRS 3)، كيف تُحسب «الشهرة الموجبة» (Goodwill) وما هي معاملتها اللاحقة؟",
    ["الفرق بين مقابل الاستحواذ وصافي القيمة العادلة للأصول المقتناة، ولا تُستهلك بل يُختبر اضمحلالها سنوياً", "تُستهلك على 10 سنوات بقسط ثابت", "تُثبت فوراً كخسارة في قائمة الدخل", "تُطرح من رأس المال المصدر"],
    "الشهرة لا تُستهلك وفق المعايير الدولية بل تخضع لاختبار الاضمحلال السنوي وفق IAS 36.",
    "Under IFRS 3, how is Goodwill measured and subsequently accounted for?",
    ["Excess of consideration over fair value of net identifiable assets; not amortized, tested annually for impairment", "Amortized straight-line over 10 years", "Expensed immediately in P&L", "Deducted from Share Capital"],
    "Goodwill is not amortized under IFRS; it must be tested for impairment at least annually."),

  q("c_p16", "pro", "income_statement",
    "ما هو تحليل «ديوبونت» (DuPont Analysis) لتفكيك العائد على حقوق الملكية (ROE)؟",
    ["هامش صافي الربح × معدل دوران الأصول × مضاعف الرافعة المالية", "مجمل الربح × نسبة التداول × معدل الدوران", "صافي الربح ÷ إجمالي الالتزامات", "العائد على الأصول ÷ نسبة الديون"],
    "تحليل ديوبونت يربط الربحية (Net Margin) والكفاءة التشغيلية (Asset Turnover) بالهيكل التمويلي (Leverage).",
    "What are the three components of DuPont Analysis for Return on Equity (ROE)?",
    ["Net Profit Margin × Asset Turnover × Financial Leverage (Equity Multiplier)", "Gross Margin × Current Ratio × Turnover", "Net Income / Total Liabilities", "ROA / Debt Ratio"],
    "DuPont decomposes ROE into Profitability (Margin), Efficiency (Turnover), and Leverage."),

  q("c_p17", "pro", "cost_inventory",
    "في قرار تسعير طلبية خاصة (Special Order) في وجود طاقة إنتاجية عاطلة، أي تكلفة تكون «ملائمة للقرار»؟",
    ["التكاليف المتغيرة الإضافية وأي تكلفة ثابتة خاصة بالطلبية فقط", "التكاليف الثابتة الغارقة المخصصة سابقاً", "سعر البيع العادي مضافاً إليه كل التكاليف الثابتة", "الإهلاك التاريخي للمبنى"],
    "التكاليف الثابتة القائمة ستُدفع في كل الأحوال ولا تتغير بالطلبية فهي غير ملائمة (Irrelevant).",
    "When evaluating a Special Order with idle production capacity, which costs are relevant?",
    ["Incremental variable costs and any specific avoidable fixed costs", "Allocated historical sunk fixed costs", "Full absorption cost including existing fixed overhead", "Historical building depreciation"],
    "Only incremental/avoidable costs are relevant; existing fixed costs remain unchanged."),

  q("c_p18", "pro", "journal_entries",
    "عند تطبيق معيار القيمة العادلة IFRS 13، ما هي «مدخلات المستوى الأول (Level 1)» في تسلسل القيمة العادلة؟",
    ["الأسعار المعلنة غير المعدلة في أسواق نشطة لأصول أو التزامات مطابقة", "الأسعار التقديرية باستخدام نماذج التدفقات المخصومة الداخلية", "أسعار لأصول غير متشابهة تماماً", "التكلفة التاريخية المعدلة بالتضخم"],
    "المستوى الأول هو الأعلى موثوقية ويعتمد على أسعار السوق النشط المباشرة مثل البورصة.",
    "Under IFRS 13 Fair Value Hierarchy, what are 'Level 1 Inputs'?",
    ["Quoted unadjusted prices in active markets for identical assets or liabilities", "Internal discounted cash flow (DCF) assumptions", "Observable inputs for dissimilar assets", "Inflation-adjusted historical cost"],
    "Level 1 inputs provide the highest reliability using quoted prices in active markets for identical items."),

  q("c_p19", "pro", "tax_audit",
    "أي من الإجراءات التالية يُعد «اختباراً للتحقق من وجود (Existence)» رصيد العملاء في نهاية العام؟",
    ["إرسال مصادقات مباشرة للعملاء ومطابقة التحصيلات اللاحقة بعد الميزانية", "فحص تسلسل أرقام فواتير المبيعات للتحقق من الاكتمال", "مراجعة حساب مخصص الديون المشكوك فيها فقط", "تتبع فواتير الشراء إلى دفتر المشتريات"],
    "المصادقات المباشرة والتحصيل اللاحق يثبتان الوجود الفعلي للدين، بينما تسلسل الفواتير يثبت الاكتمال.",
    "Which audit procedure best tests the 'Existence' assertion for year-end Accounts Receivable?",
    ["Direct customer confirmations and testing subsequent cash collections", "Checking sales invoice sequence for completeness", "Recalculating bad debt allowance only", "Vouching purchase invoices"],
    "Confirmations and subsequent cash receipts verify existence; invoice sequence tests completeness."),

  q("c_p20", "pro", "cash_flow",
    "في تحليل التدفقات النقدية، كيف يُحسب «التدفق النقدي الحر للشركة (Free Cash Flow - FCF)» بشكل مبسط؟",
    ["التدفق النقدي التشغيلي - النفقات الرأسمالية (CapEx)", "صافي الربح + الإهلاك", "التدفق التشغيلي + التدفق التمويلي", "النقدية آخر المدة - النقدية أول المدة"],
    "التدفق الحر يقيس السيولة المتبقية بعد تمويل التشغيل والصيانة الرأسمالية اللازمة للأصول.",
    "How is Free Cash Flow (FCF) commonly calculated?",
    ["Operating Cash Flow minus Capital Expenditures (CapEx)", "Net Income plus Depreciation", "Operating Cash Flow plus Financing Cash Flow", "Ending Cash minus Beginning Cash"],
    "FCF represents cash generated from operations after funding necessary capital expenditures.")
];

// ========= أدوات مساعدة لتوليد التمارين الرقمية =========
function randInt(min, max, step = 1) {
  const count = Math.floor((max - min) / step) + 1;
  return min + Math.floor(Math.random() * count) * step;
}
function fmt(n) {
  return Number(n).toLocaleString("en-US");
}

// ========= محرك القوالب الرقمية (قوالب متنوعة في فروع مختلفة لكل مستوى) =========
const NUMERIC_TEMPLATES = {
  beginner: [
    () => {
      const sales = randInt(300000, 900000, 25000);
      const cogs = Math.round(sales * (randInt(50, 70, 5) / 100));
      const opex = randInt(30000, 90000, 10000);
      const gross = sales - cogs;
      return {
        category: "income_statement",
        ar: {
          q: `بلغ صافي المبيعات ${fmt(sales)} جنيه، وتكلفة البضاعة المباعة ${fmt(cogs)} جنيه، والمصروفات التشغيلية ${fmt(opex)} جنيه. كم تبلغ قيمة «مجمل الربح»؟`,
          options: [`${fmt(gross)} جنيه`, `${fmt(gross - opex)} جنيه`, `${fmt(sales - opex)} جنيه`, `${fmt(cogs - opex)} جنيه`],
          exp: `مجمل الربح = صافي المبيعات (${fmt(sales)}) - تكلفة البضاعة المباعة (${fmt(cogs)}) = ${fmt(gross)} جنيه.`
        },
        en: {
          q: `Net Sales are ${fmt(sales)} EGP, COGS is ${fmt(cogs)} EGP, and Operating Expenses are ${fmt(opex)} EGP. What is the Gross Profit?`,
          options: [`${fmt(gross)} EGP`, `${fmt(gross - opex)} EGP`, `${fmt(sales - opex)} EGP`, `${fmt(cogs - opex)} EGP`],
          exp: `Gross Profit = Net Sales (${fmt(sales)}) - COGS (${fmt(cogs)}) = ${fmt(gross)} EGP.`
        }
      };
    },
    () => {
      const beg = randInt(40000, 150000, 10000);
      const pur = randInt(200000, 500000, 20000);
      const end = randInt(30000, 120000, 10000);
      const cogs = beg + pur - end;
      return {
        category: "cost_inventory",
        ar: {
          q: `إذا كان مخزون أول المدة ${fmt(beg)} جنيه، والمشتريات الصافية ${fmt(pur)} جنيه، ومخزون آخر المدة ${fmt(end)} جنيه، فإن «تكلفة البضاعة المباعة» تساوي:`,
          options: [`${fmt(cogs)} جنيه`, `${fmt(pur - end)} جنيه`, `${fmt(beg + pur + end)} جنيه`, `${fmt(beg + end)} جنيه`],
          exp: `تكلفة المبيعات = أول المدة (${fmt(beg)}) + المشتريات (${fmt(pur)}) - آخر المدة (${fmt(end)}) = ${fmt(cogs)} جنيه.`
        },
        en: {
          q: `Beginning Inventory is ${fmt(beg)} EGP, Net Purchases are ${fmt(pur)} EGP, and Ending Inventory is ${fmt(end)} EGP. What is Cost of Goods Sold?`,
          options: [`${fmt(cogs)} EGP`, `${fmt(pur - end)} EGP`, `${fmt(beg + pur + end)} EGP`, `${fmt(beg + end)} EGP`],
          exp: `COGS = Beginning Inventory (${fmt(beg)}) + Purchases (${fmt(pur)}) - Ending Inventory (${fmt(end)}) = ${fmt(cogs)} EGP.`
        }
      };
    },
    () => {
      const assets = randInt(500000, 1500000, 50000);
      const liab = randInt(150000, 450000, 25000);
      const equity = assets - liab;
      return {
        category: "balance_sheet",
        ar: {
          q: `إذا بلغ إجمالي أصول الشركة ${fmt(assets)} جنيه وإجمالي الالتزامات ${fmt(liab)} جنيه، فكم تبلغ «حقوق الملكية»؟`,
          options: [`${fmt(equity)} جنيه`, `${fmt(assets + liab)} جنيه`, `${fmt(assets)} جنيه`, `${fmt(liab)} جنيه`],
          exp: `حقوق الملكية = الأصول (${fmt(assets)}) - الالتزامات (${fmt(liab)}) = ${fmt(equity)} جنيه.`
        },
        en: {
          q: `If Total Assets are ${fmt(assets)} EGP and Total Liabilities are ${fmt(liab)} EGP, what is Total Equity?`,
          options: [`${fmt(equity)} EGP`, `${fmt(assets + liab)} EGP`, `${fmt(assets)} EGP`, `${fmt(liab)} EGP`],
          exp: `Equity = Assets (${fmt(assets)}) - Liabilities (${fmt(liab)}) = ${fmt(equity)} EGP.`
        }
      };
    },
    () => {
      const sales = randInt(200000, 600000, 50000);
      const pur = randInt(100000, sales - 50000, 25000);
      const outVat = Math.round(sales * 0.14);
      const inVat = Math.round(pur * 0.14);
      const netVat = outVat - inVat;
      return {
        category: "tax_audit",
        ar: {
          q: `حققت شركة مبيعات خاضعة لضريبة القيمة المضافة (14%) بمبلغ ${fmt(sales)} جنيه، ومشتريات خاضعة بنفس النسبة بمبلغ ${fmt(pur)} جنيه. ما هي «صافي الضريبة المستحقة للتوريد»؟`,
          options: [`${fmt(netVat)} جنيه`, `${fmt(outVat)} جنيه`, `${fmt(inVat)} جنيه`, `${fmt(outVat + inVat)} جنيه`],
          exp: `الضريبة المستحقة = ضريبة المخرجات (${fmt(outVat)}) - ضريبة المدخلات (${fmt(inVat)}) = ${fmt(netVat)} جنيه.`
        },
        en: {
          q: `A company made VAT-taxable sales (14%) of ${fmt(sales)} EGP and taxable purchases of ${fmt(pur)} EGP. What is Net VAT Payable?`,
          options: [`${fmt(netVat)} EGP`, `${fmt(outVat)} EGP`, `${fmt(inVat)} EGP`, `${fmt(outVat + inVat)} EGP`],
          exp: `Net VAT = Output VAT (${fmt(outVat)}) - Input VAT (${fmt(inVat)}) = ${fmt(netVat)} EGP.`
        }
      };
    },
    () => {
      const monthlyRent = randInt(5000, 15000, 1000);
      const paidMonths = 12;
      const usedMonths = randInt(4, 9, 1);
      const totalPaid = monthlyRent * paidMonths;
      const expenseAmt = monthlyRent * usedMonths;
      const prepaidAmt = totalPaid - expenseAmt;
      return {
        category: "journal_entries",
        ar: {
          q: `دفعت الشركة إيجاراً سنوياً مقدماً بمبلغ ${fmt(totalPaid)} جنيه، وانقضى منه حتى نهاية السنة ${usedMonths} أشهر. كم تبلغ قيمة «مصروف الإيجار» الذي يخص السنة؟`,
          options: [`${fmt(expenseAmt)} جنيه`, `${fmt(prepaidAmt)} جنيه`, `${fmt(totalPaid)} جنيه`, `${fmt(monthlyRent)} جنيه`],
          exp: `الإيجار الشهري = ${fmt(monthlyRent)} × ${usedMonths} أشهر = ${fmt(expenseAmt)} جنيه (والباقي ${fmt(prepaidAmt)} إيجار مقدم).`
        },
        en: {
          q: `A company paid ${fmt(totalPaid)} EGP for 12 months' rent in advance, and ${usedMonths} months have expired by year-end. What is Rent Expense for the year?`,
          options: [`${fmt(expenseAmt)} EGP`, `${fmt(prepaidAmt)} EGP`, `${fmt(totalPaid)} EGP`, `${fmt(monthlyRent)} EGP`],
          exp: `Monthly rent = ${fmt(monthlyRent)} × ${usedMonths} months = ${fmt(expenseAmt)} EGP.`
        }
      };
    },
    () => {
      const opCf = randInt(120000, 400000, 20000);
      const invCf = -randInt(50000, 100000, 10000);
      const finCf = randInt(20000, 80000, 10000);
      const netChange = opCf + invCf + finCf;
      return {
        category: "cash_flow",
        ar: {
          q: `بلغ صافي التدفق النقدي التشغيلي +${fmt(opCf)} جنيه، والاستثماري ${fmt(invCf)} جنيه، والتمويلي +${fmt(finCf)} جنيه. ما هو «صافي التغير في النقدية»؟`,
          options: [`${fmt(netChange)} جنيه`, `${fmt(opCf + invCf)} جنيه`, `${fmt(opCf - invCf + finCf)} جنيه`, `${fmt(opCf + finCf)} جنيه`],
          exp: `صافي التغير = ${fmt(opCf)} + (${fmt(invCf)}) + ${fmt(finCf)} = ${fmt(netChange)} جنيه.`
        },
        en: {
          q: `Operating Cash Flow = +${fmt(opCf)}, Investing = ${fmt(invCf)}, Financing = +${fmt(finCf)} EGP. What is the Net Change in Cash?`,
          options: [`${fmt(netChange)} EGP`, `${fmt(opCf + invCf)} EGP`, `${fmt(opCf - invCf + finCf)} EGP`, `${fmt(opCf + finCf)} EGP`],
          exp: `Net Change = ${fmt(opCf)} + (${fmt(invCf)}) + ${fmt(finCf)} = ${fmt(netChange)} EGP.`
        }
      };
    }
  ],

  intermediate: [
    () => {
      const ca = randInt(250000, 700000, 25000);
      const fa = randInt(400000, 900000, 50000);
      const cl = randInt(100000, 220000, 20000);
      const ltd = randInt(150000, 400000, 50000);
      const wc = ca - cl;
      return {
        category: "balance_sheet",
        ar: {
          q: `الأصول المتداولة ${fmt(ca)} جنيه، الأصول الثابتة ${fmt(fa)} جنيه، الالتزامات المتداولة ${fmt(cl)} جنيه، القروض طويلة الأجل ${fmt(ltd)} جنيه. كم يبلغ «صافي رأس المال العامل»؟`,
          options: [`${fmt(wc)} جنيه`, `${fmt((ca + fa) - (cl + ltd))} جنيه`, `${fmt(ca + cl)} جنيه`, `${fmt(fa - ltd)} جنيه`],
          exp: `رأس المال العامل = الأصول المتداولة (${fmt(ca)}) - الالتزامات المتداولة (${fmt(cl)}) = ${fmt(wc)} جنيه.`
        },
        en: {
          q: `Current Assets = ${fmt(ca)}, Fixed Assets = ${fmt(fa)}, Current Liabilities = ${fmt(cl)}, Long-Term Debt = ${fmt(ltd)} EGP. What is Net Working Capital?`,
          options: [`${fmt(wc)} EGP`, `${fmt((ca + fa) - (cl + ltd))} EGP`, `${fmt(ca + cl)} EGP`, `${fmt(fa - ltd)} EGP`],
          exp: `Working Capital = Current Assets (${fmt(ca)}) - Current Liabilities (${fmt(cl)}) = ${fmt(wc)} EGP.`
        }
      };
    },
    () => {
      const fc = randInt(120000, 360000, 20000);
      const vc = randInt(40, 80, 10);
      const cm = randInt(20, 60, 10);
      const price = vc + cm;
      const beUnits = Math.round(fc / cm);
      return {
        category: "cost_inventory",
        ar: {
          q: `التكاليف الثابتة الشهرية ${fmt(fc)} جنيه، سعر بيع الوحدة ${price} جنيهاً، والتكلفة المتغيرة للوحدة ${vc} جنيهاً. ما هي «نقطة التعادل بالوحدات»؟`,
          options: [`${fmt(beUnits)} وحدة`, `${fmt(Math.round(fc / price))} وحدة`, `${fmt(Math.round(fc / vc))} وحدة`, `${fmt(beUnits * 2)} وحدة`],
          exp: `هامش المساهمة للوحدة = ${price} - ${vc} = ${cm} جنيهاً. نقطة التعادل = ${fmt(fc)} ÷ ${cm} = ${fmt(beUnits)} وحدة.`
        },
        en: {
          q: `Fixed Costs = ${fmt(fc)} EGP, Selling Price = ${price} EGP/unit, Variable Cost = ${vc} EGP/unit. What is the Break-Even Point in units?`,
          options: [`${fmt(beUnits)} units`, `${fmt(Math.round(fc / price))} units`, `${fmt(Math.round(fc / vc))} units`, `${fmt(beUnits * 2)} units`],
          exp: `Unit CM = ${price} - ${vc} = ${cm} EGP. Break-Even = ${fmt(fc)} / ${cm} = ${fmt(beUnits)} units.`
        }
      };
    },
    () => {
      const cost = randInt(200000, 500000, 50000);
      const accum = randInt(80000, 160000, 20000);
      const bv = cost - accum;
      const diff = randInt(15000, 45000, 5000);
      const proceeds = bv + diff;
      return {
        category: "journal_entries",
        ar: {
          q: `باعت الشركة معدة تكلفتها الدفترية ${fmt(cost)} جنيه ومجمع إهلاكها ${fmt(accum)} جنيه بمبلغ نقدي قدره ${fmt(proceeds)} جنيه. ما نتيجة البيع؟`,
          options: [`ربح رأسمالي قدره ${fmt(diff)} جنيه`, `خسارة قدرها ${fmt(Math.abs(proceeds - cost))} جنيه`, `ربح رأسمالي قدره ${fmt(proceeds - accum)} جنيه`, `لا يوجد ربح أو خسارة`],
          exp: `القيمة الدفترية = ${fmt(cost)} - ${fmt(accum)} = ${fmt(bv)}. الربح = ${fmt(proceeds)} - ${fmt(bv)} = ${fmt(diff)} جنيه.`
        },
        en: {
          q: `Equipment costing ${fmt(cost)} EGP with accumulated depreciation ${fmt(accum)} EGP was sold for ${fmt(proceeds)} EGP. What is the gain or loss?`,
          options: [`Gain of ${fmt(diff)} EGP`, `Loss of ${fmt(Math.abs(proceeds - cost))} EGP`, `Gain of ${fmt(proceeds - accum)} EGP`, `Zero gain or loss`],
          exp: `Book Value = ${fmt(bv)}. Gain = Proceeds (${fmt(proceeds)}) - BV (${fmt(bv)}) = ${fmt(diff)} EGP.`
        }
      };
    },
    () => {
      const arBal = randInt(300000, 800000, 50000);
      const rate = randInt(3, 6, 1);
      const reqAllow = Math.round(arBal * (rate / 100));
      const oldAllow = randInt(2000, reqAllow - 3000, 1000);
      const expense = reqAllow - oldAllow;
      return {
        category: "tax_audit",
        ar: {
          q: `رصيد العملاء نهاية العام ${fmt(arBal)} جنيه، والمخصص المطلوب ${rate}%، علماً بأن الرصيد الدائن السابق للمخصص يبلغ ${fmt(oldAllow)} جنيه. ما قيمة «مصروف الديون المشكوك فيها»؟`,
          options: [`${fmt(expense)} جنيه`, `${fmt(reqAllow)} جنيه`, `${fmt(reqAllow + oldAllow)} جنيه`, `${fmt(oldAllow)} جنيه`],
          exp: `المخصص المطلوب = ${fmt(reqAllow)}. المصروف = ${fmt(reqAllow)} - ${fmt(oldAllow)} = ${fmt(expense)} جنيه.`
        },
        en: {
          q: `Year-end AR is ${fmt(arBal)} EGP. Target allowance is ${rate}%, and prior credit balance in Allowance is ${fmt(oldAllow)} EGP. What is Bad Debt Expense?`,
          options: [`${fmt(expense)} EGP`, `${fmt(reqAllow)} EGP`, `${fmt(reqAllow + oldAllow)} EGP`, `${fmt(oldAllow)} EGP`],
          exp: `Target = ${fmt(reqAllow)}. Expense = ${fmt(reqAllow)} - ${fmt(oldAllow)} = ${fmt(expense)} EGP.`
        }
      };
    },
    () => {
      const gross = randInt(200000, 600000, 50000);
      const sga = randInt(50000, 120000, 10000);
      const interest = randInt(10000, 30000, 5000);
      const ebit = gross - sga;
      return {
        category: "income_statement",
        ar: {
          q: `بلغ مجمل الربح ${fmt(gross)} جنيه، والمصروفات البيعية والإدارية ${fmt(sga)} جنيه، ومصروف الفوائد البنكية ${fmt(interest)} جنيه. كم يبلغ «الربح التشغيلي (EBIT)»؟`,
          options: [`${fmt(ebit)} جنيه`, `${fmt(ebit - interest)} جنيه`, `${fmt(gross - interest)} جنيه`, `${fmt(gross + sga)} جنيه`],
          exp: `الربح التشغيلي يسبق الفوائد والضرائب = ${fmt(gross)} - ${fmt(sga)} = ${fmt(ebit)} جنيه.`
        },
        en: {
          q: `Gross Profit = ${fmt(gross)}, SG&A Expenses = ${fmt(sga)}, Interest Expense = ${fmt(interest)} EGP. What is Operating Income (EBIT)?`,
          options: [`${fmt(ebit)} EGP`, `${fmt(ebit - interest)} EGP`, `${fmt(gross - interest)} EGP`, `${fmt(gross + sga)} EGP`],
          exp: `EBIT is before interest and taxes = ${fmt(gross)} - ${fmt(sga)} = ${fmt(ebit)} EGP.`
        }
      };
    },
    () => {
      const ni = randInt(150000, 400000, 25000);
      const dep = randInt(25000, 60000, 5000);
      const incAR = randInt(15000, 40000, 5000);
      const ocf = ni + dep - incAR;
      return {
        category: "cash_flow",
        ar: {
          q: `بلغ صافي الربح ${fmt(ni)} جنيه، ومصروف الإهلاك ${fmt(dep)} جنيه، وزاد رصيد العملاء بمبلغ ${fmt(incAR)} جنيه. كم يبلغ «التدفق النقدي التشغيلي»؟`,
          options: [`${fmt(ocf)} جنيه`, `${fmt(ni + dep + incAR)} جنيه`, `${fmt(ni - incAR)} جنيه`, `${fmt(ni + dep)} جنيه`],
          exp: `التدفق التشغيلي = ${fmt(ni)} + ${fmt(dep)} - ${fmt(incAR)} = ${fmt(ocf)} جنيه.`
        },
        en: {
          q: `Net Income = ${fmt(ni)}, Depreciation = ${fmt(dep)}, and Accounts Receivable increased by ${fmt(incAR)} EGP. What is Operating Cash Flow?`,
          options: [`${fmt(ocf)} EGP`, `${fmt(ni + dep + incAR)} EGP`, `${fmt(ni - incAR)} EGP`, `${fmt(ni + dep)} EGP`],
          exp: `OCF = ${fmt(ni)} + ${fmt(dep)} - ${fmt(incAR)} = ${fmt(ocf)} EGP.`
        }
      };
    }
  ],

  pro: [
    () => {
      const ni = randInt(200000, 500000, 25000);
      const dep = randInt(30000, 80000, 10000);
      const incAR = randInt(20000, 60000, 5000);
      const incAP = randInt(15000, 50000, 5000);
      const ocf = ni + dep - incAR + incAP;
      return {
        category: "cash_flow",
        ar: {
          q: `صافي الربح ${fmt(ni)} جنيه، الإهلاك ${fmt(dep)} جنيه، زاد رصيد العملاء ${fmt(incAR)} جنيه، وزاد رصيد الموردين ${fmt(incAP)} جنيه. كم يبلغ «صافي التدفق النقدي التشغيلي»؟`,
          options: [`${fmt(ocf)} جنيه`, `${fmt(ni + dep + incAR - incAP)} جنيه`, `${fmt(ni + dep)} جنيه`, `${fmt(ni - incAR + incAP)} جنيه`],
          exp: `التدفق التشغيلي = ${fmt(ni)} + ${fmt(dep)} - ${fmt(incAR)} + ${fmt(incAP)} = ${fmt(ocf)} جنيه.`
        },
        en: {
          q: `Net Income = ${fmt(ni)}, Depreciation = ${fmt(dep)}, AR increased by ${fmt(incAR)}, AP increased by ${fmt(incAP)} EGP. What is Operating Cash Flow?`,
          options: [`${fmt(ocf)} EGP`, `${fmt(ni + dep + incAR - incAP)} EGP`, `${fmt(ni + dep)} EGP`, `${fmt(ni - incAR + incAP)} EGP`],
          exp: `OCF = ${fmt(ni)} + ${fmt(dep)} - ${fmt(incAR)} + ${fmt(incAP)} = ${fmt(ocf)} EGP.`
        }
      };
    },
    () => {
      const cost = randInt(200000, 500000, 25000);
      const sellPrice = cost + randInt(5000, 20000, 5000);
      const sellCost = randInt(25000, 50000, 5000);
      const nrv = sellPrice - sellCost;
      const writeDown = cost - nrv;
      return {
        category: "cost_inventory",
        ar: {
          q: `وفق IAS 2، تكلفة المخزون ${fmt(cost)} جنيه، وسعر بيعه المقدر ${fmt(sellPrice)} جنيه، وتكاليف البيع المقدرة ${fmt(sellCost)} جنيه. ما مقدار «خسارة هبوط المخزون»؟`,
          options: [`${fmt(writeDown)} جنيه`, `صفر (لا يوجد هبوط)`, `${fmt(sellCost)} جنيه`, `${fmt(sellPrice - cost)} جنيه`],
          exp: `NRV = ${fmt(sellPrice)} - ${fmt(sellCost)} = ${fmt(nrv)}. الهبوط = ${fmt(cost)} - ${fmt(nrv)} = ${fmt(writeDown)} جنيه.`
        },
        en: {
          q: `Under IAS 2, inventory cost is ${fmt(cost)} EGP, selling price is ${fmt(sellPrice)} EGP, and selling costs are ${fmt(sellCost)} EGP. What is the write-down?`,
          options: [`${fmt(writeDown)} EGP`, `Zero (No write-down)`, `${fmt(sellCost)} EGP`, `${fmt(sellPrice - cost)} EGP`],
          exp: `NRV = ${fmt(nrv)}. Write-down = ${fmt(cost)} - ${fmt(nrv)} = ${fmt(writeDown)} EGP.`
        }
      };
    },
    () => {
      const carrying = randInt(400000, 800000, 50000);
      const fvLessCost = carrying - randInt(60000, 120000, 10000);
      const viu = carrying - randInt(20000, 50000, 10000);
      const recoverable = Math.max(fvLessCost, viu);
      const imp = carrying - recoverable;
      return {
        category: "balance_sheet",
        ar: {
          q: `وفق IAS 36، القيمة الدفترية لأصل ${fmt(carrying)} جنيه، القيمة العادلة ناقص تكاليف البيع ${fmt(fvLessCost)} جنيه، وقيمة الاستخدام ${fmt(viu)} جنيه. ما مقدار «خسارة الاضمحلال»؟`,
          options: [`${fmt(imp)} جنيه`, `${fmt(carrying - Math.min(fvLessCost, viu))} جنيه`, `${fmt(viu)} جنيه`, `صفر`],
          exp: `القيمة الاستردادية = الأعلى (${fmt(recoverable)}). الاضمحلال = ${fmt(carrying)} - ${fmt(recoverable)} = ${fmt(imp)} جنيه.`
        },
        en: {
          q: `Under IAS 36, Carrying Amount = ${fmt(carrying)}, FV less disposal costs = ${fmt(fvLessCost)}, Value in Use = ${fmt(viu)} EGP. What is Impairment Loss?`,
          options: [`${fmt(imp)} EGP`, `${fmt(carrying - Math.min(fvLessCost, viu))} EGP`, `${fmt(viu)} EGP`, `Zero`],
          exp: `Recoverable Amount = ${fmt(recoverable)}. Impairment = ${fmt(carrying)} - ${fmt(recoverable)} = ${fmt(imp)} EGP.`
        }
      };
    },
    () => {
      const ni = randInt(400000, 900000, 50000);
      const prefDiv = randInt(40000, 100000, 10000);
      const shares = randInt(100000, 200000, 25000);
      const eps = ((ni - prefDiv) / shares).toFixed(2);
      return {
        category: "income_statement",
        ar: {
          q: `بلغ صافي الربح ${fmt(ni)} جنيه، وتوزيعات الأسهم الممتازة المعلنة ${fmt(prefDiv)} جنيه، والمتوسط المرجح للأسهم العادية ${fmt(shares)} سهم. ما هي «ربحية السهم الأساسية (EPS)»؟`,
          options: [`${eps} جنيه`, `${(ni / shares).toFixed(2)} جنيه`, `${((ni + prefDiv) / shares).toFixed(2)} جنيه`, `${(prefDiv / shares).toFixed(2)} جنيه`],
          exp: `EPS = (${fmt(ni)} - ${fmt(prefDiv)}) ÷ ${fmt(shares)} = ${eps} جنيه.`
        },
        en: {
          q: `Net Income = ${fmt(ni)} EGP, Preferred Dividends = ${fmt(prefDiv)} EGP, Weighted Avg Common Shares = ${fmt(shares)}. What is Basic EPS?`,
          options: [`${eps} EGP`, `${(ni / shares).toFixed(2)} EGP`, `${((ni + prefDiv) / shares).toFixed(2)} EGP`, `${(prefDiv / shares).toFixed(2)} EGP`],
          exp: `Basic EPS = (${fmt(ni)} - ${fmt(prefDiv)}) / ${fmt(shares)} = ${eps} EGP.`
        }
      };
    },
    () => {
      const bookBv = randInt(300000, 600000, 50000);
      const taxBv = bookBv - randInt(50000, 120000, 10000);
      const taxRate = 22.5;
      const dtl = Math.round((bookBv - taxBv) * (taxRate / 100));
      return {
        category: "tax_audit",
        ar: {
          q: `وفق IAS 12، القيمة الدفترية المحاسبية للأصل ${fmt(bookBv)} جنيه، والأساس الضريبي له ${fmt(taxBv)} جنيه، ومعدل الضريبة ${taxRate}%. ما هو «الالتزام الضريبي المؤجل (DTL)»؟`,
          options: [`${fmt(dtl)} جنيه`, `${fmt(bookBv - taxBv)} جنيه`, `${fmt(Math.round(bookBv * 0.225))} جنيه`, `أصل ضريبي مؤجل بمبلغ ${fmt(dtl)} جنيه`],
          exp: `الفرق المؤقت الخاضع للضريبة = ${fmt(bookBv - taxBv)} × ${taxRate}% = ${fmt(dtl)} جنيه التزام ضريبي مؤجل.`
        },
        en: {
          q: `Under IAS 12, Carrying Amount is ${fmt(bookBv)} EGP, Tax Base is ${fmt(taxBv)} EGP, and tax rate is ${taxRate}%. What is the Deferred Tax Liability (DTL)?`,
          options: [`${fmt(dtl)} EGP`, `${fmt(bookBv - taxBv)} EGP`, `${fmt(Math.round(bookBv * 0.225))} EGP`, `DTA of ${fmt(dtl)} EGP`],
          exp: `Taxable temporary diff = ${fmt(bookBv - taxBv)} × ${taxRate}% = ${fmt(dtl)} EGP DTL.`
        }
      };
    },
    () => {
      const cost = randInt(200000, 500000, 50000);
      const reval = cost + randInt(50000, 150000, 25000);
      const surplus = reval - cost;
      return {
        category: "journal_entries",
        ar: {
          q: `قررت الشركة إعادة تقييم قطعة أرض تكلفتها الدفترية ${fmt(cost)} جنيه لتصبح قيمتها العادلة ${fmt(reval)} جنيه لأول مرة. ما قيمة الفائض المُثبت في الدخل الشامل الآخر (OCI)؟`,
          options: [`${fmt(surplus)} جنيه`, `${fmt(reval)} جنيه`, `صفر (يُثبت في الأرباح والخسائر)`, `${fmt(cost)} جنيه`],
          exp: `الزيادة الأولى في إعادة التقييم = ${fmt(reval)} - ${fmt(cost)} = ${fmt(surplus)} جنيه تُثبت في الدخل الشامل الآخر.`
        },
        en: {
          q: `Land with carrying cost ${fmt(cost)} EGP is revalued upward for the first time to ${fmt(reval)} EGP under IAS 16. What surplus goes to OCI?`,
          options: [`${fmt(surplus)} EGP`, `${fmt(reval)} EGP`, `Zero (goes to P&L)`, `${fmt(cost)} EGP`],
          exp: `Initial upward revaluation surplus = ${fmt(reval)} - ${fmt(cost)} = ${fmt(surplus)} EGP recognized in OCI.`
        }
      };
    }
  ]
};

function shuffleArray(arr) {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

function finalizeQuestion(rawQ) {
  const perm = shuffleArray([0, 1, 2, 3]);
  const correctIndex = perm.indexOf(0);
  return {
    id: rawQ.id,
    level: rawQ.level,
    category: rawQ.category || "general",
    isDynamic: Boolean(rawQ.isDynamic),
    correctIndex,
    ar: {
      q: rawQ.ar.q,
      options: perm.map(idx => rawQ.ar.options[idx]),
      exp: rawQ.ar.exp || ""
    },
    en: {
      q: rawQ.en.q,
      options: perm.map(idx => rawQ.en.options[idx]),
      exp: rawQ.en.exp || ""
    }
  };
}

// سحب متوازن عبر الفروع المحاسبية مع أولوية صارمة للأسئلة غير المرئية
function pickBalancedConcepts(pool, count) {
  const byCat = {};
  shuffleArray(pool).forEach(item => {
    const c = item.category || "general";
    if (!byCat[c]) byCat[c] = [];
    byCat[c].push(item);
  });
  const cats = shuffleArray(Object.keys(byCat));
  const result = [];
  let added = true;
  while (result.length < count && added) {
    added = false;
    for (const c of cats) {
      if (byCat[c].length > 0 && result.length < count) {
        result.push(byCat[c].shift());
        added = true;
      }
    }
  }
  return result;
}

export function buildWeeklyExamQuestions({ level = "beginner", seenIds = [], customQuestions = [] }) {
  // 1. اختيار سؤالين رقميين فقط من فرعين محاسبيين مختلفين تماماً
  const templates = shuffleArray(NUMERIC_TEMPLATES[level] || NUMERIC_TEMPLATES.beginner);
  const pickedDynamic = [];
  const usedDynCats = new Set();

  for (const tplFn of templates) {
    const gen = tplFn();
    if (!usedDynCats.has(gen.category)) {
      usedDynCats.add(gen.category);
      pickedDynamic.push(
        finalizeQuestion({
          id: `dyn_${level}_${Date.now()}_${pickedDynamic.length}_${Math.random().toString(36).slice(2, 6)}`,
          level,
          category: gen.category,
          isDynamic: true,
          ar: gen.ar,
          en: gen.en
        })
      );
    }
    if (pickedDynamic.length === 2) break;
  }

  // 2. اختيار 18 سؤالاً نظرياً (أولوية صارمة للأسئلة التي لم يرها المحاسب من قبل)
  const targetConceptCount = 20 - pickedDynamic.length; // 18 سؤالاً
  const allConcepts = [...customQuestions, ...CONCEPT_QUESTIONS].filter(item => item.level === level);
  const seenSet = new Set(seenIds);
  const unseenPool = allConcepts.filter(item => !seenSet.has(item.id));
  const seenPool = allConcepts.filter(item => seenSet.has(item.id));

  let pickedConcepts = pickBalancedConcepts(unseenPool, targetConceptCount);
  if (pickedConcepts.length < targetConceptCount && seenPool.length > 0) {
    const deficit = targetConceptCount - pickedConcepts.length;
    pickedConcepts = pickedConcepts.concat(pickBalancedConcepts(seenPool, deficit));
  }

  const finalizedConcepts = pickedConcepts.map(item => finalizeQuestion(item));
  return shuffleArray([...finalizedConcepts, ...pickedDynamic]);
}
