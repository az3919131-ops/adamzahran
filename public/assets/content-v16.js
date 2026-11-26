// Content version 16: the Odoo materials & warehouse platform joins the platforms list (after the two Iltizam platforms).
// The description uses only what the owner stated about the work, plus general facts about Odoo itself.
// Project Manager | Eng. Ahmed Zahran
(function () {
  const L = (ar, en = "") => ({ ar, en });
  const HOST = "alwabrn-inventory.onrender.com";

  const ODOO = {
    id: "plt-odoo-materials", visible: true, featured: false, verified: true, embed: false,
    scene: "stock", status: "live", image: "assets/shots/odoo.jpg", imageIllustrative: true,
    url: "https://alwabrn-inventory.onrender.com/odoo/action-alwabrn_warehouse.action_explorer",
    title: L("منصة المواد والمستودعات (أودو)", "Materials & Warehouse Platform (Odoo)"),
    pitch: L("مواد مشاريع العقد الموحد ومستودعاتها في نظام واحد، مضبوط على نظام شركة الكهرباء.",
      "The materials and warehouses of unified-contract projects in one system, aligned with the electricity company's system."),
    description: L("برمجة وتخصيص نظام أودو (Odoo) لإدارة المواد والمستودعات في مشاريع العقد الموحد، وضبطه ليتوافق مع نظام شركة الكهرباء.",
      "Programming and customizing Odoo to manage materials and warehouses in unified-contract projects, aligned with the electricity company's system."),
    audience: L("مقاولو مشاريع العقد الموحد، وأمناء المستودعات، ومهندسو المشاريع ومراقبو المواد.",
      "Unified-contract project contractors, storekeepers, project engineers and materials controllers."),
    problem: L("حين تُتابَع المواد في جداول منفصلة يصعب معرفة الرصيد الفعلي، وتأخذ مطابقته مع بيانات شركة الكهرباء وقتًا.",
      "When materials are tracked in separate spreadsheets, the real balance is hard to know, and matching it with the electricity company's data takes time."),
    benefits: L("تعريف المواد والمستودعات ومواقع التخزين في نظام واحد\nتسجيل حركات الاستلام والصرف والتحويل بين المستودعات\nضبط النظام ليتوافق مع نظام شركة الكهرباء",
      "Materials, warehouses and storage locations defined in one system\nReceipts, issues and transfers between warehouses recorded\nThe system aligned with the electricity company's system"),
    steps: L("سجّل الدخول إلى النظام\nافتح مستكشف المستودعات واختر المستودع\nتابع أرصدة المواد وحركاتها",
      "Sign in to the system\nOpen the warehouse explorer and choose a warehouse\nFollow material balances and movements"),
    goalLabel: L("افتح مستكشف المستودعات", "Open the warehouse explorer"), goalUrl: "",
    joinLabel: L("", ""), joinUrl: "",
    note: L("عن أودو: Odoo منصة لإدارة أعمال الشركات مفتوحة المصدر، ووحدة المخزون فيها تتابع أرصدة المواد ومواقعها وحركات الاستلام والصرف. بُنيت منصة المواد هنا عليها. الدخول لأصحاب الحسابات المعتمدين.",
      "About Odoo: Odoo is an open-source business management platform; its Inventory app tracks material balances, locations, receipts and issues. This materials platform is built on it. Sign-in is for authorized account holders."),
    tags: ["mgmt", "eng"],
  };

  const hostOf = (u) => { try { return new URL(u).host; } catch { return ""; } };

  function apply(c) {
    const pl = (c.sections || []).find((s) => s.type === "platforms");
    if (pl) {
      pl.items = pl.items || [];
      if (!pl.items.some((i) => hostOf(i.url) === HOST)) {
        const after = pl.items.findIndex((i) => hostOf(i.url) === "iltizam-najran.netlify.app");
        pl.items.splice(after < 0 ? pl.items.length : after + 1, 0, JSON.parse(JSON.stringify(ODOO)));
      }
    }
    c.version = 16;
    return c;
  }

  // v17: Iltizam Digital Library (placed right after Iltizam Training). Text based on what the live site shows (checked Nov 2026).
  const LIB_HOST = "iltizamlibrary.netlify.app";
  const LIBRARY = {
    id: "plt-iltizam-library", visible: true, featured: false, verified: true, embed: false,
    scene: "library", status: "live", image: "assets/shots/library.jpg",
    url: "https://iltizamlibrary.netlify.app/",
    title: L("مكتبة التزام الرقمية", "Iltizam Digital Library"),
    pitch: L("عالم من المعرفة الهندسية في مكان واحد: مراجع ومواصفات وحاسبات، ومساعد ذكي تسأله فيجيبك.",
      "A world of engineering knowledge in one place: references, specifications, calculators, and a smart assistant you can ask."),
    description: L("موسوعة رقمية تجمع مواصفات الشركة السعودية للكهرباء، وعقود الفيديك والمقاولات، ومراجع البرمجة، وكتبًا هندسية للقراءة والتحميل، مع حاسبات هندسية فورية ودورات أكاديمية التزام وفيديوهات Alpha Media.",
      "A digital encyclopedia gathering Saudi Electricity Company specifications, FIDIC and contracting references, software engineering books and engineering references to read or download, with instant engineering calculators, Iltizam Academy courses and Alpha Media videos."),
    audience: L("مهندسو الكهرباء والمقاولات، والعاملون في مشاريع الشركة السعودية للكهرباء والعقد الموحد، وطلاب الهندسة والبرمجة.",
      "Electrical and contracting engineers, people working on Saudi Electricity Company and unified-contract projects, and engineering and programming students."),
    problem: L("المراجع والمواصفات الهندسية موزعة بين ملفات ومواقع كثيرة، فيضيع وقت المهندس في البحث عنها.",
      "Engineering references and specifications are scattered across many files and sites, so engineers lose time looking for them."),
    benefits: L("بحث شامل في الكتب والمواصفات والعقود والدورات\nحاسبات هندسية فورية: هبوط الجهد ومقاس الكابل وقدرة المحول\nمساعد ذكي (ILTIZAM AI) لأسئلة المواصفات والعقود والحسابات",
      "One search across books, specifications, contracts and courses\nInstant engineering calculators: voltage drop, cable size and transformer rating\nA smart assistant (ILTIZAM AI) for questions on specifications, contracts and calculations"),
    steps: L("ابحث بكلمة أو اختر قسمًا من المكتبات\nافتح المرجع واقرأه أو حمّله\nاستخدم الحاسبات أو اسأل المساعد الذكي",
      "Search by keyword or pick a library section\nOpen a reference to read or download it\nUse the calculators or ask the smart assistant"),
    goalLabel: L("تصفح المكتبة", "Browse the library"), goalUrl: "",
    joinLabel: L("", ""), joinUrl: "",
    note: L("", ""), tags: ["edu", "eng"],
  };
  function library17(c) {
    const pl = (c.sections || []).find((s) => s.type === "platforms");
    if (pl) {
      pl.items = pl.items || [];
      if (!pl.items.some((i) => hostOf(i.url) === LIB_HOST)) {
        const after = pl.items.findIndex((i) => hostOf(i.url) === "iltizam-training.netlify.app");
        pl.items.splice(after < 0 ? pl.items.length : after + 1, 0, JSON.parse(JSON.stringify(LIBRARY)));
      }
    }
    c.version = 17;
    return c;
  }

  window.V16 = { apply, library17, ODOO, LIBRARY, HOST };
})();
