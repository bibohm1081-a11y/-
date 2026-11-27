# فنجان قهوة مع أبو غزالة
نسخة تأسيسية لواجهة إعلامية عربية RTL. Node.js 22 مقترح.

## التشغيل
npm install
npm run dev

افتح http://localhost:3000. للبناء: npm run build. لفحص الأنواع: npm run typecheck.

## المحتوى والتخصيص
- lib/content.ts: بيانات تجريبية، أضف معرفات فيديوهات YouTube الحقيقية والتواريخ والمدد وحالة البث يدويًا.
- public: رسوم SVG أصلية مؤقتة، استبدلها بالصور والأغلفة المعتمدة.
- app/globals.css: متغيرات الهوية المؤقتة والمظهر المتجاوب.
- components: الهيدر والبحث المحلي والمكتبة والتواصل.
- app/watch/[id]: صفحة مستقلة لكل عنصر.

## الحدود الحالية
لا يوجد CMS أو API أو إرسال بريد أو اكتشاف تلقائي للبث. البحث محلي وفوري، لذلك لا توجد حالة تحميل شبكية. EN يعرض تنبيهًا ولا يترجم الموقع. المقالات مسودات، والسيرة والصورة غير معتمدتين. لا توجد إشعارات فعلية. يلزم اختبار البناء والمتصفحات بعد تثبيت الحزم. لا توجد روابط اجتماعية مختلقة.

## V0.2
- Editorial featured-video layout, mobile bottom navigation and swipeable Shorts.
- Search overlay with content-type filters, Arabic normalization and Ctrl/Cmd+K.
- Existing placeholder illustrations and content retained. No live integrations or English translation yet.
- npm installation blocked by DNS (EAI_AGAIN); full build, typecheck and browser validation remain pending.
