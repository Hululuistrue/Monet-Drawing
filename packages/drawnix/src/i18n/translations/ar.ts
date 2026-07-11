import { Translations } from '../types';

const arTranslations: Translations = {
    // Toolbar items
    "toolbar.hand": "اليد — H",
    "toolbar.selection": "التحديد — V",
    "toolbar.mind": "خريطة ذهنية — M",
    'toolbar.eraser': 'ممحاة — E',
    "toolbar.text": "نص — T",
    "toolbar.pen": "قلم — P",
    "toolbar.arrow": "سهم — A",
    "toolbar.shape": "أشكال",
    "toolbar.image": "صورة — Cmd+U",
    "toolbar.newCanvas": "New Canvas",
    "toolbar.saveAs": "Save As…",
    "toolbar.extraTools": "أدوات إضافية",

    "toolbar.arrow.straight": "سهم مستقيم",
    "toolbar.arrow.elbow": "سهم بزوايا",
    "toolbar.arrow.curve": "سهم منحني",

    "toolbar.shape.rectangle": "مستطيل — R",
    "toolbar.shape.ellipse": "بيضاوي — O",
    "toolbar.shape.triangle": "مثلث",
    "toolbar.shape.terminal": "نهائي",
    "toolbar.shape.diamond": "معين",
    "toolbar.shape.parallelogram": "متوازي أضلاع",
    "toolbar.shape.roundRectangle": "مستطيل دائري الحواف",


    // Zoom controls
    "zoom.in": "تكبير — Cmd++",
    "zoom.out": "تصغير — Cmd+-",
    "zoom.fit": "ملاءمة الشاشة",
    "zoom.100": "تكبير إلى 100%",

    // Themes
    "theme.default": "افتراضي",
    "theme.colorful": "ملون",
    "theme.soft": "ناعم",
    "theme.retro": "كلاسيكي",
    "theme.dark": "داكن",
    "theme.starry": "ليلي",

    // Colors
    "color.none": "لون الموضوع",
    "color.unknown": "لون آخر",
    "color.default": "أسود أساسي",
    "color.white": "أبيض",
    "color.gray": "رمادي",
    "color.deepBlue": "أزرق غامق",
    "color.red": "أحمر",
    "color.green": "أخضر",
    "color.yellow": "أصفر",
    "color.purple": "بنفسجي",
    "color.orange": "برتقالي",
    "color.pastelPink": "وردي فاتح",
    "color.cyan": "سماوي",
    "color.brown": "بني",
    "color.forestGreen": "أخضر غامق (غابة)",
    "color.lightGray": "رمادي فاتح",

    // General
    "general.undo": "تراجع",
    "general.redo": "إعادة",
    "general.menu": "قائمة التطبيق",
    "general.duplicate": "تكرار",
    "general.delete": "حذف",

    // Language
    "language.switcher": "اللغة",
    "language.chinese": "Chinese",
    "language.english": "English",
    "language.russian": "Русский",
    "language.arabic": "عربي",

    // Menu items
    "menu.open": "فتح",
    "menu.saveFile": "حفظ الملف",
    "menu.exportImage": "تصدير صورة",
    "menu.exportImage.png": "PNG",
    "menu.exportImage.jpg": "JPG",
    "menu.cleanBoard": "مسح اللوحة",
    "menu.github": "غيت هب",

    // Dialog translations
    "dialog.mermaid.title": "من Mermaid إلى Monet-Drawing",
    "dialog.mermaid.description": "يدعم حاليًا",
    "dialog.mermaid.flowchart": "المخططات الانسيابية",
    "dialog.mermaid.sequence": "مخططات التسلسل",
    "dialog.mermaid.class": "مخططات الفئات",
    "dialog.mermaid.otherTypes": "، وأنواع أخرى من المخططات (تُعرض كصور).",
    "dialog.mermaid.syntax": "صيغة Mermaid",
    "dialog.mermaid.placeholder": "اكتب تعريف المخطط هنا...",
    "dialog.mermaid.preview": "معاينة",
    "dialog.mermaid.insert": "إدراج",
    "dialog.markdown.description": "يدعم التحويل التلقائي من Markdown إلى خريطة ذهنية.",
    "dialog.markdown.syntax": "صيغة Markdown",
    "dialog.markdown.placeholder": "اكتب نص Markdown هنا...",
    "dialog.markdown.preview": "معاينة",
    "dialog.markdown.insert": "إدراج",
    "dialog.error.loadMermaid": "فشل في تحميل مكتبة Mermaid",

    // Extra tools menu items
    "extraTools.mermaidToDrawnix": "من Mermaid إلى Monet-Drawing",
    "extraTools.markdownToDrawnix": "من Markdown إلى Monet-Drawing",

    // Clean confirm dialog
    "cleanConfirm.title": "مسح اللوحة",
    "cleanConfirm.description": "سيؤدي هذا إلى مسح اللوحة بالكامل. هل تريد المتابعة؟",
    "cleanConfirm.cancel": "إلغاء",
    "cleanConfirm.ok": "موافق",

    // Link popup items
    "popupLink.delLink": "حذف الرابط",

    // Tool popup items
    "popupToolbar.fillColor": "لون التعبئة",
    "popupToolbar.fontColor": "لون الخط",
    "popupToolbar.link": "إدراج رابط",
    "popupToolbar.stroke": "الحد",

    // Text placeholders
    "textPlaceholders.link": "رابط",
    "textPlaceholders.text": "نص",

    // Line tool
    "line.source": "بداية",
    "line.target": "نهاية",
    "line.arrow": "سهم",
    "line.none": "لا شيء",

    // Stroke style
    "stroke.solid": "صلب",
    "stroke.dashed": "متقطع",
    "stroke.dotted": "منقط",

    //markdown example
    'markdown.example': `# Product Launch Plan

- Goals
  - Explain the product value clearly
  - Collect the first user feedback
  - Prepare a repeatable launch process

- Target Users
  - Product managers
  - Designers
  - Engineering teams

- Core Features
  - Mind map creation
  - Flowchart drawing
  - Freehand sketching
  - Export to image and JSON

- Timeline
  - Week 1: polish the landing experience
  - Week 2: write help content
  - Week 3: invite beta users
  - Week 4: publish the first release

- Risks
  - New users may need onboarding
  - Large files may affect performance
  - Export formats need compatibility checks

- Success Metrics
  - Activation rate
  - Saved boards
  - User feedback quality`,

    // Draw elements text
    "draw.lineText": "نص",
    "draw.geometryText": "نص",

    // Mind map elements text
    "mind.centralText": "الموضوع المركزي",
    "mind.abstractNodeText": "ملخص"
};

export default arTranslations;
