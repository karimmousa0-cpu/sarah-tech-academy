// بنك أسئلة ثنائي اللغة (عربي / إنجليزي) + محرك توليد تمارين رقمية بأرقام متغيرة
// خيار رقم 0 دائماً هو الإجابة الصحيحة، رقم 1 التمويه القريب، رقم 2 و 3 خطأ (ويتم خلطهم عند بناء الاختبار)

export const CONCEPT_QUESTIONS = [
  // ======================== المبتدئ (BEGINNER) ========================
  {
    id: "c_beg_01", level: "beginner", category: "journal_entries",
    ar: {
      q: "ما هي المعادلة المحاسبية الأساسية التي تقوم عليها الميزانية العمومية؟",
      options: [
        "الأصول = الالتزامات + حقوق الملكية",
        "الأصول = الإيرادات - المصروفات",
        "الأصول + الالتزامات = حقوق الملكية",
        "حقوق الملكية = الأصول + الالتزامات"
      ],
      exp: "الميزانية تعكس توازن الموارد (الأصول) مع مصادر تمويلها (الالتزامات وحقوق الملكية)."
    },
    en: {
      q: "What is the fundamental accounting equation of the Balance Sheet?",
      options: [
        "Assets = Liabilities + Equity",
        "Assets = Revenues - Expenses",
        "Assets + Liabilities = Equity",
        "Equity = Assets + Liabilities"
      ],
      exp: "The balance sheet balances resources (Assets) against claims (Liabilities + Equity)."
    }
  },
  {
    id: "c_beg_02", level: "beginner", category: "journal_entries",
    ar: {
      q: "ما هي الطبيعة المحاسبية لحساب «المبيعات» وحساب «المصروفات» على الترتيب؟",
      options: [
        "دائن / مدين",
        "مدين / دائن",
        "كلاهما مدين",
        "كلاهما دائن"
      ],
      exp: "الإيرادات والمبيعات طبيعتها دائنة، بينما المصروفات طبيعتها مدينة."
    },
    en: {
      q: "What are the normal balances of 'Sales Revenue' and 'Expenses' respectively?",
      options: [
        "Credit / Debit",
        "Debit / Credit",
        "Both Debit",
        "Both Credit"
      ],
      exp: "Revenues carry a normal credit balance, whereas expenses carry a normal debit balance."
    }
  },
  {
    id: "c_beg_03", level: "beginner", category: "income_statement",
    ar: {
      q: "أي من الحسابات التالية يظهر ضمن «قائمة الدخل»؟",
      options: [
        "مصروف الإيجار وتكلفة البضاعة المباعة",
        "النقدية بالبنك ورأس المال",
        "الموردون والأصول الثابتة",
        "أوراق القبض والمخزون السلعي"
      ],
      exp: "قائمة الدخل تضم الإيرادات والمصروفات فقط، أما الأصول والالتزامات فتظهر في الميزانية."
    },
    en: {
      q: "Which of the following items appear on the Income Statement?",
      options: [
        "Rent Expense and Cost of Goods Sold",
        "Cash at Bank and Share Capital",
        "Accounts Payable and Fixed Assets",
        "Notes Receivable and Ending Inventory"
      ],
      exp: "The Income Statement reports revenues and expenses; assets and liabilities appear on the Balance Sheet."
    }
  },
  {
    id: "c_beg_04", level: "beginner", category: "balance_sheet",
    ar: {
      q: "يصنف حساب «العملاء (المدينون)» في قائمة المركز المالي ضمن:",
      options: [
        "الأصول المتداولة",
        "الالتزامات المتداولة",
        "الأصول غير المتداولة",
        "حقوق الملكية"
      ],
      exp: "العملاء يمثلون مبالغ مستحقة للشركة يتوقع تحصيلها خلال دورة التشغيل أو سنة، لذا فهي أصول متداولة."
    },
    en: {
      q: "Accounts Receivable is classified on the Statement of Financial Position under:",
      options: [
        "Current Assets",
        "Current Liabilities",
        "Non-Current Assets",
        "Shareholders' Equity"
      ],
      exp: "Receivables are expected to be collected within the operating cycle or one year, making them Current Assets."
    }
  },
  {
    id: "c_beg_05", level: "beginner", category: "journal_entries",
    ar: {
      q: "عند شراء سيارة للشركة بشيك بنكي، ما هو القيد المحاسبي الصحيح؟",
      options: [
        "من حـ/ السيارات إلى حـ/ البنك",
        "من حـ/ المشتريات إلى حـ/ البنك",
        "من حـ/ البنك إلى حـ/ السيارات",
        "من حـ/ مصروف السيارات إلى حـ/ الصندوق"
      ],
      exp: "السيارة أصل ثابت زاد فيصبح مديناً، والبنك أصل متداول نقص فيصبح دائناً."
    },
    en: {
      q: "When purchasing a company vehicle by bank check, what is the correct journal entry?",
      options: [
        "Dr. Vehicles / Cr. Bank",
        "Dr. Purchases / Cr. Bank",
        "Dr. Bank / Cr. Vehicles",
        "Dr. Vehicle Expense / Cr. Cash"
      ],
      exp: "Vehicles (Fixed Asset) increases (Debit) and Bank (Cash) decreases (Credit)."
    }
  },
  {
    id: "c_beg_06", level: "beginner", category: "cost_inventory",
    ar: {
      q: "أي من الأصول التالية لا يُحسب له إهلاك وفقاً للمعايير المحاسبية؟",
      options: [
        "الأراضي",
        "المباني الإدارية",
        "الآلات والمعدات",
        "أجهزة الحاسب الآلي"
      ],
      exp: "الأراضي لها عمر إنتاجي غير محدود غالباً ولا تتعرض للإهلاك بعكس المباني والآلات."
    },
    en: {
      q: "Which of the following fixed assets is generally NOT depreciated?",
      options: [
        "Land",
        "Administrative Buildings",
        "Machinery and Equipment",
        "Computer Hardware"
      ],
      exp: "Land typically has an indefinite useful life and is not depreciated."
    }
  },
  {
    id: "c_beg_07", level: "beginner", category: "balance_sheet",
    ar: {
      q: "«المصروفات المستحقة» التي تخص الفترة ولم تُدفع بعد تُصنف في الميزانية ضمن:",
      options: [
        "الالتزامات المتداولة",
        "الأصول المتداولة",
        "حقوق الملكية",
        "الإيرادات المؤجلة"
      ],
      exp: "المصروف المستحق يمثل التزاماً على الشركة يجب سداده لاحقاً، بينما المصروف المقدم أصل متداول."
    },
    en: {
      q: "Accrued Expenses (incurred but unpaid at period-end) are classified on the Balance Sheet as:",
      options: [
        "Current Liabilities",
        "Current Assets",
        "Equity",
        "Deferred Revenue"
      ],
      exp: "Accrued expenses represent obligations owed by the company, whereas prepaid expenses are assets."
    }
  },
  {
    id: "c_beg_08", level: "beginner", category: "journal_entries",
    ar: {
      q: "ما الغرض الرئيسي من إعداد «ميزان المراجعة»؟",
      options: [
        "التحقق من تساوي إجمالي الأرصدة المدينة والدائنة بعد الترحيل",
        "تحديد صافي الربح النهائي للشركة بدلاً من قائمة الدخل",
        "حصر التدفقات النقدية الداخلة والخارجة",
        "حساب ضريبة القيمة المضافة المستحقة"
      ],
      exp: "ميزان المراجعة يختبر التوازن الحسابي لدفتر الأستاذ قبل إعداد القوائم المالية."
    },
    en: {
      q: "What is the primary purpose of preparing a Trial Balance?",
      options: [
        "To verify that total debit balances equal total credit balances",
        "To determine Net Profit instead of the Income Statement",
        "To track cash inflows and outflows",
        "To calculate VAT payable"
      ],
      exp: "A trial balance checks the mathematical equality of debits and credits in the general ledger."
    }
  },
  {
    id: "c_beg_09", level: "beginner", category: "income_statement",
    ar: {
      q: "كيف يُحسب «مجمل الربح» في الشركات التجارية؟",
      options: [
        "صافي المبيعات - تكلفة البضاعة المباعة",
        "صافي المبيعات - جميع المصروفات التشغيلية",
        "إجمالي المبيعات - الضرائب",
        "صافي الربح + تكلفة البضاعة المباعة"
      ],
      exp: "مجمل الربح هو الفرق بين صافي المبيعات وتكلفة البضاعة المباعة فقط قبل المصروفات التشغيلية."
    },
    en: {
      q: "How is Gross Profit calculated for a merchandising company?",
      options: [
        "Net Sales - Cost of Goods Sold",
        "Net Sales - Total Operating Expenses",
        "Gross Sales - Income Taxes",
        "Net Income + Cost of Goods Sold"
      ],
      exp: "Gross Profit equals Net Sales minus Cost of Goods Sold before deducting operating expenses."
    }
  },
  {
    id: "c_beg_10", level: "beginner", category: "cash_flow",
    ar: {
      q: "تُقسم قائمة التدفقات النقدية إلى ثلاثة أنشطة رئيسية هي:",
      options: [
        "التشغيلية، الاستثمارية، والتمويلية",
        "الجارية، الرأسمالية، والضريبية",
        "الإيرادية، المصروفية، والبنكية",
        "التشغيلية، التسويقية، والإدارية"
      ],
      exp: "تصنف التدفقات النقدية وفق المعيار إلى أنشطة تشغيلية واستثمارية وتمويلية."
    },
    en: {
      q: "The Statement of Cash Flows is divided into three main sections:",
      options: [
        "Operating, Investing, and Financing activities",
        "Current, Capital, and Tax activities",
        "Revenue, Expense, and Banking activities",
        "Operating, Marketing, and Administrative activities"
      ],
      exp: "Cash flows are categorized into Operating, Investing, and Financing activities."
    }
  },
  {
    id: "c_beg_11", level: "beginner", category: "tax_audit",
    ar: {
      q: "في نظام ضريبة القيمة المضافة، الضريبة التي تدفعها الشركة على مشترياتها من الموردين تُسمى:",
      options: [
        "ضريبة المدخلات (تُخصم من ضريبة المبيعات)",
        "ضريبة المخرجات (تُضاف على العميل)",
        "ضريبة الدخل السنوية",
        "ضريبة الدمغة النسبية"
      ],
      exp: "ضريبة المشتريات هي ضريبة مدخلات يحق للمسجل خصمها من ضريبة المخرجات المحصلة من العملاء."
    },
    en: {
      q: "Under a VAT system, the VAT paid by a business on its purchases from suppliers is called:",
      options: [
        "Input VAT (deductible against Output VAT)",
        "Output VAT (charged to customers)",
        "Corporate Income Tax",
        "Withholding Tax"
      ],
      exp: "VAT on purchases is Input VAT, which is offset against Output VAT collected on sales."
    }
  },
  {
    id: "c_beg_12", level: "beginner", category: "cost_inventory",
    ar: {
      q: "في نظام الجرد الدوري، يظهر حساب «المشتريات» خلال العام، ويُحدد مخزون آخر المدة عن طريق:",
      options: [
        "الجرد الفعلي في نهاية الفترة",
        "الحساب التلقائي بعد كل فاتورة بيع",
        "طرح المبيعات من رأس المال",
        "قسمة المشتريات على عدد الفواتير"
      ],
      exp: "الجرد الدوري يعتمد على الجرد الفعلي نهاية الفترة، بخلاف الجرد المستمر الذي يحدث المخزون مع كل حركة."
    },
    en: {
      q: "Under a Periodic Inventory system, ending inventory is determined by:",
      options: [
        "A physical inventory count at period-end",
        "Automatic deduction after each sales invoice",
        "Subtracting sales from share capital",
        "Dividing purchases by invoice count"
      ],
      exp: "Periodic systems rely on physical counts at period-end, unlike perpetual systems."
    }
  },

  // ======================== المتوسط (INTERMEDIATE) ========================
  {
    id: "c_int_01", level: "intermediate", category: "income_statement",
    ar: {
      q: "ما هو المبدأ المحاسبي الذي يفرض تسجيل الإيرادات عند تحققها والمصروفات عند حدوثها بغض النظر عن السداد النقدي؟",
      options: [
        "أساس الاستحقاق (ومبدأ المقابلة)",
        "الأساس النقدي",
        "مبدأ التكلفة التاريخية",
        "مبدأ الثبات"
      ],
      exp: "أساس الاستحقاق يثبت المعاملات عند نشوئها وليس عند تحصيل أو سداد النقدية."
    },
    en: {
      q: "Which principle requires recognizing revenues when earned and expenses when incurred regardless of cash movement?",
      options: [
        "Accrual Basis (and Matching Principle)",
        "Cash Basis",
        "Historical Cost Principle",
        "Consistency Principle"
      ],
      exp: "Accrual accounting recognizes economic events when they occur, not when cash changes hands."
    }
  },
  {
    id: "c_int_02", level: "intermediate", category: "balance_sheet",
    ar: {
      q: "في مذكرة التسوية البنكية، كيف تُعالج «الشيكات الصادرة للموردين ولم تُصرف من البنك بعد»؟",
      options: [
        "تُطرح من رصيد كشف حساب البنك",
        "تُطرح من رصيد البنك في دفاتر الشركة",
        "تُضاف إلى رصيد كشف حساب البنك",
        "تُضاف إلى رصيد الدفاتر"
      ],
      exp: "الشيكات الصادرة خصمتها الشركة بالفعل من دفاترها، لذا تُطرح من رصيد البنك للوصول للرصيد الصحيح."
    },
    en: {
      q: "In a bank reconciliation, how are 'Outstanding Checks' (issued but not yet cleared) treated?",
      options: [
        "Deducted from the Bank Statement balance",
        "Deducted from the Book balance",
        "Added to the Bank Statement balance",
        "Added to the Book balance"
      ],
      exp: "Outstanding checks are already deducted in the company's books, so they are deducted from the bank statement balance."
    }
  },
  {
    id: "c_int_03", level: "intermediate", category: "cost_inventory",
    ar: {
      q: "في فترات ارتفاع الأسعار (التضخم)، أي طريقة تسعير للمخزون تؤدي إلى أعلى صافي ربح وأعلى قيمة لمخزون آخر المدة؟",
      options: [
        "طريقة الوارد أولاً صادر أولاً (FIFO)",
        "طريقة المتوسط المرجح (Weighted Average)",
        "طريقة الوارد أخيراً صادر أولاً (LIFO)",
        "التكلفة المعيارية"
      ],
      exp: "في FIFO البضاعة القديمة الأرخص تدخل في التكلفة فتنخفض تكلفة المبيعات ويرتفع الربح والمخزون الباقي."
    },
    en: {
      q: "During periods of rising prices (inflation), which inventory method yields the highest Net Income and Ending Inventory?",
      options: [
        "FIFO (First-In, First-Out)",
        "Weighted Average Cost",
        "LIFO (Last-In, First-Out)",
        "Standard Costing"
      ],
      exp: "Under FIFO, older lower costs flow into COGS, leaving higher recent costs in inventory and boosting Net Income."
    }
  },
  {
    id: "c_int_04", level: "intermediate", category: "journal_entries",
    ar: {
      q: "ما هي طبيعة حساب «مجمع الإهلاك» وأين يظهر في القوائم المالية؟",
      options: [
        "حساب دائن مقابل للأصل (يُطرح من الأصول الثابتة بالميزانية)",
        "مصروف مدين يظهر في قائمة الدخل",
        "التزام طويل الأجل في الميزانية",
        "أصل غير ملموس"
      ],
      exp: "مجمع الإهلاك حساب مقابل أصل (Contra-Asset) طبيعته دائنة ويُخصم من تكلفة الأصل في الميزانية."
    },
    en: {
      q: "What is the nature of 'Accumulated Depreciation' and where is it presented?",
      options: [
        "Credit contra-asset account (deducted from Fixed Assets on the Balance Sheet)",
        "Debit expense account on the Income Statement",
        "Long-term liability on the Balance Sheet",
        "Intangible asset"
      ],
      exp: "Accumulated Depreciation is a contra-asset with a credit balance deducted from gross PP&E."
    }
  },
  {
    id: "c_int_05", level: "intermediate", category: "cash_flow",
    ar: {
      q: "عند إعداد قائمة التدفقات النقدية بالطريقة غير المباشرة، فإن زيادة رصيد «العملاء» خلال السنة تُعامل كالتالي:",
      options: [
        "تُطرح من صافي الربح ضمن الأنشطة التشغيلية",
        "تُضاف إلى صافي الربح ضمن الأنشطة التشغيلية",
        "تُطرح ضمن الأنشطة الاستثمارية",
        "لا تؤثر على التدفقات النقدية"
      ],
      exp: "زيادة العملاء تعني أن جزءاً من مبيعات العام لم يُحصل نقداً بعد، لذا يُطرح من صافي الربح."
    },
    en: {
      q: "Under the indirect method of Cash Flows, an increase in Accounts Receivable during the year is:",
      options: [
        "Deducted from Net Income in Operating Activities",
        "Added to Net Income in Operating Activities",
        "Deducted in Investing Activities",
        "Ignored as non-cash"
      ],
      exp: "An increase in receivables means sales revenue was earned without collecting cash yet, so it is deducted."
    }
  },
  {
    id: "c_int_06", level: "intermediate", category: "balance_sheet",
    ar: {
      q: "الفرق الجوهري بين «نسبة التداول» و«نسبة السيولة السريعة» هو استبعاد:",
      options: [
        "المخزون والمصروفات المدفوعة مقدماً",
        "رصيد العملاء وأوراق القبض",
        "الالتزامات المتداولة",
        "النقدية بالبنك"
      ],
      exp: "السيولة السريعة تقيس القدرة الفورية على السداد فتستبعد المخزون والمقدمات لصعوبة تسييلها فوراً."
    },
    en: {
      q: "The key difference between the Current Ratio and the Quick Ratio is that the Quick Ratio excludes:",
      options: [
        "Inventory and Prepaid Expenses",
        "Accounts Receivable",
        "Current Liabilities",
        "Cash and Equivalents"
      ],
      exp: "The Quick Ratio excludes inventory and prepaids because they are less liquid than cash and receivables."
    }
  },
  {
    id: "c_int_07", level: "intermediate", category: "tax_audit",
    ar: {
      q: "ما هو الغرض من تكوين «مخصص الديون المشكوك في تحصيلها»؟",
      options: [
        "تطبيق مبدأ الحيطة والحذر وتقييم العملاء بصافي القيمة القابلة للتحقق",
        "توزيع أرباح إضافية على المساهمين",
        "إعدام جميع فواتير العملاء تلقائياً",
        "زيادة قيمة الأصول المتداولة"
      ],
      exp: "المخصص يعكس الخسائر الائتمانية المتوقعة ليظهر رصيد العملاء بقيمته المتوقع تحصيلها فعلاً."
    },
    en: {
      q: "What is the purpose of establishing an Allowance for Doubtful Accounts?",
      options: [
        "To reflect expected credit losses and report receivables at Net Realizable Value",
        "To distribute extra dividends",
        "To automatically write off all customers",
        "To inflate Current Assets"
      ],
      exp: "The allowance applies prudence and ensures Accounts Receivable are stated at Net Realizable Value."
    }
  },
  {
    id: "c_int_08", level: "intermediate", category: "cost_inventory",
    ar: {
      q: "نقطة التعادل (Break-Even Point) هي مستوى المبيعات الذي عنده:",
      options: [
        "إجمالي الإيرادات = إجمالي التكاليف (الربح = صفر)",
        "هامش المساهمة = صفر",
        "التكاليف المتغيرة = التكاليف الثابتة",
        "مجمل الربح = صافي المبيعات"
      ],
      exp: "عند نقطة التعادل يتساوى هامش المساهمة الكلي مع التكاليف الثابتة فيكون صافي الربح صفراً."
    },
    en: {
      q: "The Break-Even Point is the sales volume at which:",
      options: [
        "Total Revenues equal Total Costs (Operating Profit = 0)",
        "Contribution Margin equals zero",
        "Variable Costs equal Fixed Costs",
        "Gross Profit equals Net Sales"
      ],
      exp: "At break-even, total contribution margin covers fixed costs exactly, leaving zero profit or loss."
    }
  },

  // ======================== المحترف (PRO) ========================
  {
    id: "c_pro_01", level: "pro", category: "balance_sheet",
    ar: {
      q: "وفقاً لمعيار المحاسبة الدولي IAS 2، يُقاس المخزون في نهاية الفترة على أساس:",
      options: [
        "التكلفة أو صافي القيمة الاستردادية (NRV) أيهما أقل",
        "التكلفة التاريخية أو القيمة السوقية أيهما أكبر",
        "سعر البيع المقدر بدون خصم تكاليف البيع",
        "التكلفة الاستبدالية دائماً"
      ],
      exp: "معيار IAS 2 يلزم بتقييم المخزون بالتكلفة أو صافي القيمة القابلة للتحقق أيهما أقل."
    },
    en: {
      q: "Under IAS 2, Inventories at period-end must be measured at:",
      options: [
        "The lower of Cost and Net Realizable Value (NRV)",
        "The higher of Cost and Market Value",
        "Estimated selling price before selling costs",
        "Replacement cost in all cases"
      ],
      exp: "IAS 2 mandates measuring inventory at the lower of cost and NRV."
    }
  },
  {
    id: "c_pro_02", level: "pro", category: "income_statement",
    ar: {
      q: "طبقاً لمعيار IFRS 15 (الإيراد من العقود مع العملاء)، يتم الاعتراف بالإيراد عند:",
      options: [
        "نقل السيطرة على السلعة أو الخدمة للعميل والوفاء بالتزام الأداء",
        "توقيع العقد واستلام الدفعة المقدمة فوراً",
        "إصدار أمر التوريد الداخلي",
        "تحصيل كامل الفاتورة نقداً فقط"
      ],
      exp: "يركز IFRS 15 على نقل السيطرة والوفاء بالتزامات الأداء كمحدد لتوقيت الاعتراف بالإيراد."
    },
    en: {
      q: "Under IFRS 15 (Revenue from Contracts with Customers), revenue is recognized when:",
      options: [
        "Control of the good or service is transferred and the performance obligation is satisfied",
        "The contract is signed and a deposit is received",
        "An internal purchase order is issued",
        "Full cash collection occurs regardless of delivery"
      ],
      exp: "IFRS 15 uses transfer of control upon satisfying performance obligations as the recognition trigger."
    }
  },
  {
    id: "c_pro_03", level: "pro", category: "balance_sheet",
    ar: {
      q: "وفقاً لمعيار عقود الإيجار IFRS 16، كيف يثبت المستأجر عقد الإيجار التمويلي/طويل الأجل في دفاتره؟",
      options: [
        "الاعتراف بأصل حق استخدام (ROU) والتزام إيجار في الميزانية",
        "إثبات قسط الإيجار كمصروف شهري فقط خارج الميزانية",
        "تسجيل الأصل بالكامل كإيراد مؤجل",
        "إثبات الالتزام فقط دون أصل مقابل"
      ],
      exp: "معيار IFRS 16 ألغى التمويل خارج الميزانية للمستأجر وألزم بإثبات أصل حق الاستخدام والتزام الإيجار."
    },
    en: {
      q: "Under IFRS 16 (Leases), how does a lessee account for most long-term leases?",
      options: [
        "Recognize a Right-of-Use (ROU) asset and a Lease Liability on the Balance Sheet",
        "Record lease payments strictly as off-balance-sheet rent expense",
        "Record the asset as deferred revenue",
        "Recognize only a liability without a corresponding asset"
      ],
      exp: "IFRS 16 requires lessees to recognize both an ROU asset and a lease liability on the balance sheet."
    }
  },
  {
    id: "c_pro_04", level: "pro", category: "tax_audit",
    ar: {
      q: "متى ينشأ «التزام ضريبي مؤجل» (Deferred Tax Liability) وفق معيار IAS 12؟",
      options: [
        "عندما يكون الربح المحاسبي أكبر من الربح الضريبي نتيجة فروق مؤقتة (مثل تسريع الإهلاك الضريبي)",
        "عند وجود خسائر ضريبية مرحلة للمستقبل",
        "عند دفع الضريبة مقدماً لمصلحة الضرائب",
        "عند وجود فروق دائمة غير خاضعة للضريبة"
      ],
      exp: "الإهلاك الضريبي المعجل يخفض الضريبة الحالية ولكنه يرفع الضريبة مستقبلاً فينشأ التزام ضريبي مؤجل."
    },
    en: {
      q: "When does a Deferred Tax Liability (DTL) arise under IAS 12?",
      options: [
        "When taxable temporary differences defer tax payments to future periods (e.g., accelerated tax depreciation)",
        "When tax losses are carried forward",
        "When taxes are prepaid in cash",
        "From permanent non-taxable differences"
      ],
      exp: "Accelerated tax depreciation reduces current tax now and creates higher future taxable amounts (DTL)."
    }
  },
  {
    id: "c_pro_05", level: "pro", category: "balance_sheet",
    ar: {
      q: "وفق معيار اضمحلال الأصول IAS 36، يتم مقارنة القيمة الدفترية للأصل مع «القيمة القابلة للاسترداد» والتي تمثل:",
      options: [
        "القيمة العادلة مطروحاً منها تكاليف الاستبعاد، أو قيمة الاستخدام أيهما أعلى",
        "القيمة العادلة مطروحاً منها تكاليف الاستبعاد، أو قيمة الاستخدام أيهما أقل",
        "التكلفة التاريخية للأصل مطروحاً منها الخردة",
        "القيمة السوقية الإجمالية قبل تكاليف البيع"
      ],
      exp: "الشركة تختار أعلى قيمة تحققها من الأصل سواء ببيعه أو الاستمرار في استخدامه."
    },
    en: {
      q: "Under IAS 36 (Impairment of Assets), Recoverable Amount is defined as:",
      options: [
        "The higher of Fair Value less costs of disposal and Value in Use",
        "The lower of Fair Value less costs of disposal and Value in Use",
        "Historical cost less residual value",
        "Gross market value before selling costs"
      ],
      exp: "Recoverable amount reflects the maximum economic benefit obtainable via sale or continued use."
    }
  },
  {
    id: "c_pro_06", level: "pro", category: "cash_flow",
    ar: {
      q: "وفق معيار IAS 7، كيف تُصنف «توزيعات الأرباح المدفوعة للمساهمين» و«شراء أصول ثابتة نقداً» على الترتيب؟",
      options: [
        "نشاط تمويلي / نشاط استثماري",
        "نشاط تشغيلي / نشاط استثماري",
        "نشاط استثماري / نشاط تمويلي",
        "كلاهما نشاط تشغيلي"
      ],
      exp: "توزيعات الأرباح المدفوعة تخص هيكل رأس المال (تمويلي)، وشراء الأصول الثابتة (استثماري)."
    },
    en: {
      q: "Under IAS 7, 'Dividends Paid to Shareholders' and 'Cash Purchase of Equipment' are classified respectively as:",
      options: [
        "Financing Activity / Investing Activity",
        "Operating Activity / Investing Activity",
        "Investing Activity / Financing Activity",
        "Both Operating Activities"
      ],
      exp: "Dividends paid relate to equity financing, whereas buying PP&E is an investing cash outflow."
    }
  },
  {
    id: "c_pro_07", level: "pro", category: "tax_audit",
    ar: {
      q: "عند اكتشاف «أحداث بعد فترة التقرير» (IAS 10) تؤكد وجود ظرف كان قائماً بالفعل في تاريخ الميزانية (مثل إفلاس عميل مدين منذ ديسمبر):",
      options: [
        "تُعد حدثاً معدلاً يجب تعديل القوائم المالية به",
        "تُعد حدثاً غير معدل يُكتفى بالإفصاح عنه فقط",
        "تُرحل للعام القادم دون تعديل أو إفصاح",
        "تُعالج في حقوق الملكية مباشرة"
      ],
      exp: "الحدث الذي يثبت حالة قائمة عند تاريخ الميزانية هو حدث معدل (Adjusting Event) يتطلب تعديل الأرقام."
    },
    en: {
      q: "Under IAS 10, an event after the reporting period confirming a condition existing at the balance sheet date (e.g., customer bankruptcy) is:",
      options: [
        "An Adjusting Event requiring adjustment to the financial statements",
        "A Non-Adjusting Event requiring disclosure only",
        "Deferred to next year with no action",
        "Recorded directly in Equity"
      ],
      exp: "Events providing evidence of conditions existing at the reporting date require adjusting the statements."
    }
  },
  {
    id: "c_pro_08", level: "pro", category: "cost_inventory",
    ar: {
      q: "في محاسبة التكاليف المعيارية، إذا كان السعر الفعلي للمادة الخام أعلى من السعر المعياري، فإن انحراف السعر يكون:",
      options: [
        "انحرافاً غير مفضل (Unfavorable)",
        "انحرافاً مفضلاً (Favorable)",
        "انحرافاً صفرياً",
        "انحراف كفاءة كمية"
      ],
      exp: "ارتفاع التكلفة الفعلية عن المعيار المخطط يعني زيادة العبء على الشركة فهو انحراف غير مفضل."
    },
    en: {
      q: "In standard costing, if actual raw material price exceeds standard price, the Material Price Variance is:",
      options: [
        "Unfavorable",
        "Favorable",
        "Zero variance",
        "An efficiency variance"
      ],
      exp: "Paying more per unit than planned increases cost and results in an unfavorable variance."
    }
  }
];

// ========= أدوات مساعدة لتوليد الأرقام والتنسيق =========
function randInt(min, max, step = 1) {
  const count = Math.floor((max - min) / step) + 1;
  return min + Math.floor(Math.random() * count) * step;
}
function fmt(n) {
  return Number(n).toLocaleString("en-US");
}

// ========= محرك القوالب الرقمية المتغيرة (يولّد تمارين بأرقام جديدة لكل موظف) =========
const NUMERIC_TEMPLATES = {
  beginner: [
    () => {
      const sales = randInt(300000, 900000, 25000);
      const cogs = Math.round(sales * (randInt(50, 70, 5) / 100));
      const opex = randInt(30000, 90000, 10000);
      const gross = sales - cogs;
      const net = gross - opex; // التمويه القريب
      return {
        category: "income_statement",
        ar: {
          q: `بلغ صافي المبيعات ${fmt(sales)} جنيه، وتكلفة البضاعة المباعة ${fmt(cogs)} جنيه، والمصروفات التشغيلية ${fmt(opex)} جنيه. كم تبلغ قيمة «مجمل الربح»؟`,
          options: [`${fmt(gross)} جنيه`, `${fmt(net)} جنيه`, `${fmt(sales - opex)} جنيه`, `${fmt(cogs - opex)} جنيه`],
          exp: `مجمل الربح = صافي المبيعات (${fmt(sales)}) - تكلفة البضاعة المباعة (${fmt(cogs)}) = ${fmt(gross)} جنيه.`
        },
        en: {
          q: `Net Sales are ${fmt(sales)} EGP, COGS is ${fmt(cogs)} EGP, and Operating Expenses are ${fmt(opex)} EGP. What is the Gross Profit?`,
          options: [`${fmt(gross)} EGP`, `${fmt(net)} EGP`, `${fmt(sales - opex)} EGP`, `${fmt(cogs - opex)} EGP`],
          exp: `Gross Profit = Net Sales (${fmt(sales)}) - COGS (${fmt(cogs)}) = ${fmt(gross)} EGP.`
        }
      };
    },
    () => {
      const beg = randInt(40000, 150000, 10000);
      const pur = randInt(200000, 500000, 20000);
      const end = randInt(30000, 120000, 10000);
      const cogs = beg + pur - end;
      const trap = beg + pur + end; // خطأ جمع آخر المدة
      return {
        category: "cost_inventory",
        ar: {
          q: `إذا كان مخزون أول المدة ${fmt(beg)} جنيه، والمشتريات الصافية ${fmt(pur)} جنيه، ومخزون آخر المدة ${fmt(end)} جنيه، فإن «تكلفة البضاعة المباعة» تساوي:`,
          options: [`${fmt(cogs)} جنيه`, `${fmt(pur - end)} جنيه`, `${fmt(trap)} جنيه`, `${fmt(beg + end)} جنيه`],
          exp: `تكلفة البضاعة المباعة = أول المدة (${fmt(beg)}) + المشتريات (${fmt(pur)}) - آخر المدة (${fmt(end)}) = ${fmt(cogs)} جنيه.`
        },
        en: {
          q: `Beginning Inventory is ${fmt(beg)} EGP, Net Purchases are ${fmt(pur)} EGP, and Ending Inventory is ${fmt(end)} EGP. What is Cost of Goods Sold?`,
          options: [`${fmt(cogs)} EGP`, `${fmt(pur - end)} EGP`, `${fmt(trap)} EGP`, `${fmt(beg + end)} EGP`],
          exp: `COGS = Beginning Inventory (${fmt(beg)}) + Purchases (${fmt(pur)}) - Ending Inventory (${fmt(end)}) = ${fmt(cogs)} EGP.`
        }
      };
    },
    () => {
      const years = randInt(4, 10, 1);
      const salvage = randInt(10000, 40000, 5000);
      const annual = randInt(15000, 50000, 5000);
      const cost = salvage + annual * years;
      const trapNoSalvage = Math.round(cost / years);
      return {
        category: "cost_inventory",
        ar: {
          q: `تم شراء آلة بتكلفة ${fmt(cost)} جنيه، وقيمتها التخريدية المقدرة ${fmt(salvage)} جنيه، وعمرها الإنتاجي ${years} سنوات. ما هو «قسط الإهلاك السنوي» بطريقة القسط الثابت؟`,
          options: [`${fmt(annual)} جنيه`, `${fmt(trapNoSalvage)} جنيه`, `${fmt(cost - salvage)} جنيه`, `${fmt(Math.round(annual / 2))} جنيه`],
          exp: `قسط الإهلاك = (التكلفة ${fmt(cost)} - الخردة ${fmt(salvage)}) ÷ ${years} = ${fmt(annual)} جنيه.`
        },
        en: {
          q: `A machine costs ${fmt(cost)} EGP with a salvage value of ${fmt(salvage)} EGP and a ${years}-year useful life. What is the annual straight-line depreciation?`,
          options: [`${fmt(annual)} EGP`, `${fmt(trapNoSalvage)} EGP`, `${fmt(cost - salvage)} EGP`, `${fmt(Math.round(annual / 2))} EGP`],
          exp: `Annual Depreciation = (${fmt(cost)} - ${fmt(salvage)}) / ${years} = ${fmt(annual)} EGP.`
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
          q: `A company made VAT-taxable sales (14%) of ${fmt(sales)} EGP and taxable purchases of ${fmt(pur)} EGP. What is the Net VAT Payable?`,
          options: [`${fmt(netVat)} EGP`, `${fmt(outVat)} EGP`, `${fmt(inVat)} EGP`, `${fmt(outVat + inVat)} EGP`],
          exp: `Net VAT = Output VAT (${fmt(outVat)}) - Input VAT (${fmt(inVat)}) = ${fmt(netVat)} EGP.`
        }
      };
    },
    () => {
      const grossSales = randInt(400000, 800000, 50000);
      const returns = randInt(15000, 45000, 5000);
      const discount = randInt(10000, 30000, 5000);
      const netSales = grossSales - returns - discount;
      return {
        category: "income_statement",
        ar: {
          q: `بلغ إجمالي المبيعات ${fmt(grossSales)} جنيه، ومردودات المبيعات ${fmt(returns)} جنيه، والخصم المسموح به ${fmt(discount)} جنيه. ما هو «صافي المبيعات»؟`,
          options: [`${fmt(netSales)} جنيه`, `${fmt(grossSales - returns)} جنيه`, `${fmt(grossSales + discount)} جنيه`, `${fmt(grossSales - discount)} جنيه`],
          exp: `صافي المبيعات = الإجمالي (${fmt(grossSales)}) - المردودات (${fmt(returns)}) - الخصم المسموح به (${fmt(discount)}) = ${fmt(netSales)} جنيه.`
        },
        en: {
          q: `Gross Sales are ${fmt(grossSales)} EGP, Sales Returns are ${fmt(returns)} EGP, and Sales Discounts are ${fmt(discount)} EGP. What are Net Sales?`,
          options: [`${fmt(netSales)} EGP`, `${fmt(grossSales - returns)} EGP`, `${fmt(grossSales + discount)} EGP`, `${fmt(grossSales - discount)} EGP`],
          exp: `Net Sales = ${fmt(grossSales)} - ${fmt(returns)} - ${fmt(discount)} = ${fmt(netSales)} EGP.`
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
      const trap = (ca + fa) - (cl + ltd);
      return {
        category: "balance_sheet",
        ar: {
          q: `الأصول المتداولة ${fmt(ca)} جنيه، الأصول الثابتة ${fmt(fa)} جنيه، الالتزامات المتداولة ${fmt(cl)} جنيه، القروض طويلة الأجل ${fmt(ltd)} جنيه. كم يبلغ «صافي رأس المال العامل»؟`,
          options: [`${fmt(wc)} جنيه`, `${fmt(trap)} جنيه`, `${fmt(ca + cl)} جنيه`, `${fmt(fa - ltd)} جنيه`],
          exp: `رأس المال العامل = الأصول المتداولة (${fmt(ca)}) - الالتزامات المتداولة (${fmt(cl)}) = ${fmt(wc)} جنيه.`
        },
        en: {
          q: `Current Assets = ${fmt(ca)}, Fixed Assets = ${fmt(fa)}, Current Liabilities = ${fmt(cl)}, Long-Term Debt = ${fmt(ltd)} EGP. What is Net Working Capital?`,
          options: [`${fmt(wc)} EGP`, `${fmt(trap)} EGP`, `${fmt(ca + cl)} EGP`, `${fmt(fa - ltd)} EGP`],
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
      const trap = Math.round(fc / price);
      return {
        category: "cost_inventory",
        ar: {
          q: `التكاليف الثابتة الشهرية ${fmt(fc)} جنيه، سعر بيع الوحدة ${price} جنيهاً، والتكلفة المتغيرة للوحدة ${vc} جنيهاً. ما هي «نقطة التعادل بالوحدات»؟`,
          options: [`${fmt(beUnits)} وحدة`, `${fmt(trap)} وحدة`, `${fmt(Math.round(fc / vc))} وحدة`, `${fmt(beUnits * 2)} وحدة`],
          exp: `هامش المساهمة للوحدة = ${price} - ${vc} = ${cm} جنيهاً. نقطة التعادل = ${fmt(fc)} ÷ ${cm} = ${fmt(beUnits)} وحدة.`
        },
        en: {
          q: `Fixed Costs = ${fmt(fc)} EGP, Selling Price = ${price} EGP/unit, Variable Cost = ${vc} EGP/unit. What is the Break-Even Point in units?`,
          options: [`${fmt(beUnits)} units`, `${fmt(trap)} units`, `${fmt(Math.round(fc / vc))} units`, `${fmt(beUnits * 2)} units`],
          exp: `Unit CM = ${price} - ${vc} = ${cm} EGP. Break-Even = ${fmt(fc)} / ${cm} = ${fmt(beUnits)} units.`
        }
      };
    },
    () => {
      const cost = randInt(200000, 500000, 50000);
      const accum = randInt(80000, 160000, 20000);
      const bv = cost - accum;
      const diff = randInt(15000, 45000, 5000);
      const proceeds = bv + diff; // ربح بيع
      const trapLoss = proceeds - cost;
      return {
        category: "journal_entries",
        ar: {
          q: `باعت الشركة معدة تكلفتها الدفترية ${fmt(cost)} جنيه ومجمع إهلاكها ${fmt(accum)} جنيه، وذلك بمبلغ نقدي قدره ${fmt(proceeds)} جنيه. ما نتيجة عملية البيع؟`,
          options: [`ربح رأسمالي قدره ${fmt(diff)} جنيه`, `خسارة قدرها ${fmt(Math.abs(trapLoss))} جنيه`, `ربح رأسمالي قدره ${fmt(proceeds - accum)} جنيه`, `لا يوجد ربح أو خسارة`],
          exp: `صافي القيمة الدفترية = ${fmt(cost)} - ${fmt(accum)} = ${fmt(bv)}. الربح = ثمن البيع (${fmt(proceeds)}) - القيمة الدفترية (${fmt(bv)}) = ${fmt(diff)} جنيه.`
        },
        en: {
          q: `Equipment with original cost ${fmt(cost)} EGP and accumulated depreciation ${fmt(accum)} EGP was sold for ${fmt(proceeds)} EGP cash. What is the gain or loss?`,
          options: [`Gain of ${fmt(diff)} EGP`, `Loss of ${fmt(Math.abs(trapLoss))} EGP`, `Gain of ${fmt(proceeds - accum)} EGP`, `Zero gain or loss`],
          exp: `Book Value = ${fmt(cost)} - ${fmt(accum)} = ${fmt(bv)}. Gain = Proceeds (${fmt(proceeds)}) - BV (${fmt(bv)}) = ${fmt(diff)} EGP.`
        }
      };
    },
    () => {
      const bookBal = randInt(150000, 400000, 10000);
      const bankCol = randInt(15000, 45000, 5000);
      const fees = randInt(1000, 5000, 500);
      const inTransit = randInt(10000, 30000, 5000);
      const adj = bookBal + bankCol - fees;
      const trap = adj + inTransit;
      return {
        category: "balance_sheet",
        ar: {
          q: `رصيد البنك في الدفاتر ${fmt(bookBal)} جنيه، وحصل البنك أوراق قبض لصالح الشركة بمبلغ ${fmt(bankCol)} جنيه، وخصم مصاريف بنكية ${fmt(fees)} جنيه، وهناك إيداعات بالطريق ${fmt(inTransit)} جنيه. ما هو «الرصيد المعدل الصحيح» في الدفاتر؟`,
          options: [`${fmt(adj)} جنيه`, `${fmt(trap)} جنيه`, `${fmt(bookBal + bankCol + fees)} جنيه`, `${fmt(bookBal - fees)} جنيه`],
          exp: `إيداعات الطريق تخص جانب كشف البنك وليس الدفاتر. الرصيد الدفتري المعدل = ${fmt(bookBal)} + ${fmt(bankCol)} - ${fmt(fees)} = ${fmt(adj)} جنيه.`
        },
        en: {
          q: `Book cash balance is ${fmt(bookBal)} EGP. Bank collected a note of ${fmt(bankCol)} EGP and charged fees of ${fmt(fees)} EGP. Deposits in transit are ${fmt(inTransit)} EGP. What is the adjusted book balance?`,
          options: [`${fmt(adj)} EGP`, `${fmt(trap)} EGP`, `${fmt(bookBal + bankCol + fees)} EGP`, `${fmt(bookBal - fees)} EGP`],
          exp: `Deposits in transit adjust the bank statement side. Adjusted book balance = ${fmt(bookBal)} + ${fmt(bankCol)} - ${fmt(fees)} = ${fmt(adj)} EGP.`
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
          q: `رصيد العملاء نهاية العام ${fmt(arBal)} جنيه، وتقرر تكوين مخصص ديون مشكوك فيها بنسبة ${rate}%، علماً بأن الرصيد الدائن السابق للمخصص يبلغ ${fmt(oldAllow)} جنيه. ما قيمة «مصروف الديون المشكوك فيها» الواجب تحميله لقائمة الدخل؟`,
          options: [`${fmt(expense)} جنيه`, `${fmt(reqAllow)} جنيه`, `${fmt(reqAllow + oldAllow)} جنيه`, `${fmt(oldAllow)} جنيه`],
          exp: `المخصص المطلوب = ${fmt(arBal)} × ${rate}% = ${fmt(reqAllow)}. المصروف = المطلوب (${fmt(reqAllow)}) - الرصيد الدائن السابق (${fmt(oldAllow)}) = ${fmt(expense)} جنيه.`
        },
        en: {
          q: `Year-end Accounts Receivable is ${fmt(arBal)} EGP. Required allowance is ${rate}%, and the existing credit balance in Allowance is ${fmt(oldAllow)} EGP. What is the Bad Debt Expense to record?`,
          options: [`${fmt(expense)} EGP`, `${fmt(reqAllow)} EGP`, `${fmt(reqAllow + oldAllow)} EGP`, `${fmt(oldAllow)} EGP`],
          exp: `Target Allowance = ${fmt(reqAllow)}. Expense = ${fmt(reqAllow)} - ${fmt(oldAllow)} = ${fmt(expense)} EGP.`
        }
      };
    },
    () => {
      const years = 5; // معدل مضاعف 40%
      const cost = randInt(100000, 400000, 25000);
      const salvage = randInt(10000, 30000, 5000);
      const dep1 = Math.round(cost * 0.4);
      const trap = Math.round((cost - salvage) * 0.4);
      return {
        category: "cost_inventory",
        ar: {
          q: `اشترت شركة أصلاً بمبلغ ${fmt(cost)} جنيه في أول يناير، عمره 5 سنوات وقيمة الخردة ${fmt(salvage)} جنيه. ما هو «إهلاك السنة الأولى» بطريقة القسط المتناقص المضاعف (DDB)؟`,
          options: [`${fmt(dep1)} جنيه`, `${fmt(trap)} جنيه`, `${fmt(Math.round((cost - salvage) / 5))} جنيه`, `${fmt(Math.round(cost * 0.2))} جنيه`],
          exp: `معدل القسط المضاعف = (1÷5)×2 = 40%. ولا تُطرح الخردة في معادلة السنة الأولى: ${fmt(cost)} × 40% = ${fmt(dep1)} جنيه.`
        },
        en: {
          q: `An asset bought on Jan 1 costs ${fmt(cost)} EGP with a 5-year life and ${fmt(salvage)} EGP salvage value. What is Year 1 depreciation under Double-Declining Balance (DDB)?`,
          options: [`${fmt(dep1)} EGP`, `${fmt(trap)} EGP`, `${fmt(Math.round((cost - salvage) / 5))} EGP`, `${fmt(Math.round(cost * 0.2))} EGP`],
          exp: `DDB rate = (1/5)×2 = 40%. Salvage value is not deducted in Year 1 DDB: ${fmt(cost)} × 40% = ${fmt(dep1)} EGP.`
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
      const trap = ni + dep + incAR - incAP;
      return {
        category: "cash_flow",
        ar: {
          q: `صافي الربح ${fmt(ni)} جنيه، مصروف الإهلاك ${fmt(dep)} جنيه، زاد رصيد العملاء بمقدار ${fmt(incAR)} جنيه، وزاد رصيد الموردين بمقدار ${fmt(incAP)} جنيه. كم يبلغ «صافي التدفق النقدي من الأنشطة التشغيلية»؟`,
          options: [`${fmt(ocf)} جنيه`, `${fmt(trap)} جنيه`, `${fmt(ni + dep)} جنيه`, `${fmt(ni - incAR + incAP)} جنيه`],
          exp: `التدفق التشغيلي = صافي الربح (${fmt(ni)}) + الإهلاك (${fmt(dep)}) - زيادة العملاء (${fmt(incAR)}) + زيادة الموردين (${fmt(incAP)}) = ${fmt(ocf)} جنيه.`
        },
        en: {
          q: `Net Income = ${fmt(ni)}, Depreciation = ${fmt(dep)}, Accounts Receivable increased by ${fmt(incAR)}, and Accounts Payable increased by ${fmt(incAP)} EGP. What is Operating Cash Flow?`,
          options: [`${fmt(ocf)} EGP`, `${fmt(trap)} EGP`, `${fmt(ni + dep)} EGP`, `${fmt(ni - incAR + incAP)} EGP`],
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
          q: `وفق IAS 2، تبلغ تكلفة المخزون ${fmt(cost)} جنيه، وسعر بيعه المقدر ${fmt(sellPrice)} جنيه، وتكاليف إتمام البيع المقدرة ${fmt(sellCost)} جنيه. ما مقدار «خسارة هبوط قيمة المخزون»؟`,
          options: [`${fmt(writeDown)} جنيه`, `صفر (لا يوجد هبوط)`, `${fmt(sellCost)} جنيه`, `${fmt(sellPrice - cost)} جنيه`],
          exp: `صافي القيمة القابلة للتحقق (NRV) = ${fmt(sellPrice)} - ${fmt(sellCost)} = ${fmt(nrv)} جنيه. الهبوط = التكلفة (${fmt(cost)}) - NRV (${fmt(nrv)}) = ${fmt(writeDown)} جنيه.`
        },
        en: {
          q: `Under IAS 2, inventory cost is ${fmt(cost)} EGP, estimated selling price is ${fmt(sellPrice)} EGP, and estimated selling costs are ${fmt(sellCost)} EGP. What is the inventory write-down?`,
          options: [`${fmt(writeDown)} EGP`, `Zero (No write-down)`, `${fmt(sellCost)} EGP`, `${fmt(sellPrice - cost)} EGP`],
          exp: `NRV = ${fmt(sellPrice)} - ${fmt(sellCost)} = ${fmt(nrv)}. Write-down = Cost (${fmt(cost)}) - NRV (${fmt(nrv)}) = ${fmt(writeDown)} EGP.`
        }
      };
    },
    () => {
      const carrying = randInt(400000, 800000, 50000);
      const fvLessCost = carrying - randInt(60000, 120000, 10000);
      const viu = carrying - randInt(20000, 50000, 10000); // الأعلى هو قيمة الاستخدام
      const recoverable = Math.max(fvLessCost, viu);
      const imp = carrying - recoverable;
      const trap = carrying - Math.min(fvLessCost, viu);
      return {
        category: "balance_sheet",
        ar: {
          q: `وفق IAS 36، القيمة الدفترية لأصل ${fmt(carrying)} جنيه، والقيمة العادلة ناقص تكاليف البيع ${fmt(fvLessCost)} جنيه، وقيمة الاستخدام ${fmt(viu)} جنيه. ما مقدار «خسارة الاضمحلال»؟`,
          options: [`${fmt(imp)} جنيه`, `${fmt(trap)} جنيه`, `${fmt(viu)} جنيه`, `صفر`],
          exp: `القيمة الاستردادية هي الأعلى بين (${fmt(fvLessCost)} و ${fmt(viu)}) = ${fmt(recoverable)}. الاضمحلال = ${fmt(carrying)} - ${fmt(recoverable)} = ${fmt(imp)} جنيه.`
        },
        en: {
          q: `Under IAS 36, Carrying Amount = ${fmt(carrying)}, Fair Value less costs of disposal = ${fmt(fvLessCost)}, Value in Use = ${fmt(viu)} EGP. What is the Impairment Loss?`,
          options: [`${fmt(imp)} EGP`, `${fmt(trap)} EGP`, `${fmt(viu)} EGP`, `Zero`],
          exp: `Recoverable Amount = max(${fmt(fvLessCost)}, ${fmt(viu)}) = ${fmt(recoverable)}. Impairment = ${fmt(carrying)} - ${fmt(recoverable)} = ${fmt(imp)} EGP.`
        }
      };
    },
    () => {
      const ni = randInt(400000, 900000, 50000);
      const prefDiv = randInt(40000, 100000, 10000);
      const shares = randInt(100000, 200000, 25000);
      const eps = ((ni - prefDiv) / shares).toFixed(2);
      const trapEps = (ni / shares).toFixed(2);
      return {
        category: "income_statement",
        ar: {
          q: `بلغ صافي الربح ${fmt(ni)} جنيه، وتوزيعات الأسهم الممتازة المعلنة ${fmt(prefDiv)} جنيه، والمتوسط المرجح للأسهم العادية ${fmt(shares)} سهم. ما هي «ربحية السهم الأساسية (EPS)»؟`,
          options: [`${eps} جنيه`, `${trapEps} جنيه`, `${((ni + prefDiv) / shares).toFixed(2)} جنيه`, `${(prefDiv / shares).toFixed(2)} جنيه`],
          exp: `EPS = (صافي الربح ${fmt(ni)} - توزيعات الممتازة ${fmt(prefDiv)}) ÷ ${fmt(shares)} = ${eps} جنيه.`
        },
        en: {
          q: `Net Income = ${fmt(ni)} EGP, Preferred Dividends = ${fmt(prefDiv)} EGP, Weighted Avg Common Shares = ${fmt(shares)}. What is Basic EPS?`,
          options: [`${eps} EGP`, `${trapEps} EGP`, `${((ni + prefDiv) / shares).toFixed(2)} EGP`, `${(prefDiv / shares).toFixed(2)} EGP`],
          exp: `Basic EPS = (${fmt(ni)} - ${fmt(prefDiv)}) / ${fmt(shares)} = ${eps} EGP.`
        }
      };
    },
    () => {
      const stdP = randInt(20, 40, 2);
      const actP = stdP + randInt(2, 6, 1);
      const stdQ = randInt(1000, 3000, 500);
      const actQ = stdQ + randInt(200, 600, 100);
      const mpv = (actP - stdP) * actQ;
      const trap = (actP - stdP) * stdQ;
      return {
        category: "cost_inventory",
        ar: {
          q: `السعر المعياري للمادة الخام ${stdP} جنيهاً والفعلي ${actP} جنيهاً، والكمية المعيارية ${fmt(stdQ)} كجم والفعلية المشتراة والمستخدمة ${fmt(actQ)} كجم. ما هو «انحراف سعر المواد»؟`,
          options: [`${fmt(mpv)} جنيه غير مفضل`, `${fmt(trap)} جنيه غير مفضل`, `${fmt(mpv)} جنيه مفضل`, `${fmt((actQ - stdQ) * stdP)} جنيه غير مفضل`],
          exp: `انحراف السعر = (السعر الفعلي ${actP} - المعياري ${stdP}) × الكمية الفعلية ${fmt(actQ)} = ${fmt(mpv)} جنيه غير مفضل.`
        },
        en: {
          q: `Standard Price = ${stdP}, Actual Price = ${actP} EGP/kg. Standard Qty = ${fmt(stdQ)} kg, Actual Qty = ${fmt(actQ)} kg. What is the Material Price Variance?`,
          options: [`${fmt(mpv)} EGP Unfavorable`, `${fmt(trap)} EGP Unfavorable`, `${fmt(mpv)} EGP Favorable`, `${fmt((actQ - stdQ) * stdP)} EGP Unfavorable`],
          exp: `MPV = (${actP} - ${stdP}) × Actual Qty (${fmt(actQ)}) = ${fmt(mpv)} EGP Unfavorable.`
        }
      };
    },
    () => {
      const netInc = randInt(300000, 900000, 50000);
      const opInc = netInc + randInt(80000, 150000, 10000);
      const equity = randInt(1500000, 3000000, 250000);
      const roe = ((netInc / equity) * 100).toFixed(1);
      const trap = ((opInc / equity) * 100).toFixed(1);
      return {
        category: "income_statement",
        ar: {
          q: `الربح التشغيلي ${fmt(opInc)} جنيه، وصافي الربح بعد الضريبة ${fmt(netInc)} جنيه، ومتوسط حقوق الملكية ${fmt(equity)} جنيه. ما هو معدل «العائد على حقوق الملكية (ROE)»؟`,
          options: [`${roe}%`, `${trap}%`, `${((netInc / (equity * 1.5)) * 100).toFixed(1)}%`, `${((equity / netInc)).toFixed(1)}%`],
          exp: `ROE = (صافي الربح بعد الضريبة ${fmt(netInc)} ÷ متوسط حقوق الملكية ${fmt(equity)}) × 100 = ${roe}%.`
        },
        en: {
          q: `Operating Income = ${fmt(opInc)}, Net Income = ${fmt(netInc)}, Average Equity = ${fmt(equity)} EGP. What is Return on Equity (ROE)?`,
          options: [`${roe}%`, `${trap}%`, `${((netInc / (equity * 1.5)) * 100).toFixed(1)}%`, `${((equity / netInc)).toFixed(1)}%`],
          exp: `ROE = (Net Income ${fmt(netInc)} / Average Equity ${fmt(equity)}) × 100 = ${roe}%.`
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

function finalizeQuestion(rawQ, idOverride = null) {
  // خلط موحد للخيارات الـ 4 في النسختين العربية والإنجليزية مع تتبع رقم الإجابة الصحيحة
  const perm = shuffleArray([0, 1, 2, 3]);
  const correctIndex = perm.indexOf(0);
  return {
    id: idOverride || rawQ.id,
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

export function buildWeeklyExamQuestions({ level = "beginner", seenIds = [], customQuestions = [] }) {
  const allConcepts = [...customQuestions, ...CONCEPT_QUESTIONS].filter(q => q.level === level);
  const unseen = allConcepts.filter(q => !seenIds.includes(q.id));
  const pool = unseen.length >= 12 ? unseen : allConcepts;

  // 12 سؤال مفاهيمي + 8 تمارين رقمية متغيرة = 20 سؤال (أو استكمال الباقي بالتمارين الرقمية)
  const pickedConcepts = shuffleArray(pool).slice(0, 12).map(q => finalizeQuestion(q));
  const neededDynamic = 20 - pickedConcepts.length;

  const templates = NUMERIC_TEMPLATES[level] || NUMERIC_TEMPLATES.beginner;
  const dynamicList = [];
  for (let i = 0; i < neededDynamic; i++) {
    const tpl = templates[i % templates.length];
    const generated = tpl();
    dynamicList.push(
      finalizeQuestion(
        {
          id: `dyn_${level}_${Date.now()}_${i}_${Math.random().toString(36).slice(2, 6)}`,
          level,
          category: generated.category,
          isDynamic: true,
          ar: generated.ar,
          en: generated.en
        }
      )
    );
  }

  return shuffleArray([...pickedConcepts, ...dynamicList]);
}