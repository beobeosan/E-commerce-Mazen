# نظام إدارة الصور - Image Management System

## نظرة عامة
تم إنشاء نظام إدارة الصور لموقع بانالادا الإلكتروني بحيث يمكن إدارة جميع الصور من ملف JSON واحد. هذا النظام يسمح بتغيير الصور بسهولة من خلال تعديل ملف JSON فقط.

## الملفات المضافة

### 1. `images.json`
ملف JSON يحتوي على جميع الصور المستخدمة في الموقع منظمة حسب الفئات:
- `profile`: صور الملف الشخصي
- `products.mouse`: صور الفأرة
- `products.keyboard`: صور لوحات المفاتيح
- `products.mousepad`: صور سجادات الفأرة
- `products.headphones`: صور السماعات
- `products.avatars`: صور المستخدمين

### 2. `js/image-manager.js`
ملف JavaScript يدير تحميل وتطبيق الصور من ملف JSON.

## كيفية الاستخدام

### تغيير صورة موجودة
1. افتح ملف `images.json`
2. ابحث عن الصورة التي تريد تغييرها
3. استبدل الرابط الحالي بالرابط الجديد
4. احفظ الملف
5. حدث الصفحة في المتصفح

### إضافة صورة جديدة
1. أضف الصورة الجديدة إلى ملف `images.json` في الفئة المناسبة
2. استخدم `data-image` أو `data-bg-image` في HTML للإشارة إلى الصورة الجديدة

### أمثلة على الاستخدام

#### في HTML:
```html
<!-- للصور العادية -->
<img data-image="products.mouse.wireless_comfortable" src="" alt="فأرة لاسلكية">

<!-- للصور كخلفية -->
<div data-bg-image="products.keyboard.mechanical_gaming"></div>
```

#### في JavaScript:
```javascript
// الحصول على صورة محددة
const imageUrl = imageManager.getImage('products.mouse.wireless_comfortable');

// تحديث صورة محددة
imageManager.updateImage('elementId', 'products.mouse.wireless_comfortable');

// تحديث جميع الصور في الصفحة
imageManager.updateAllImages();
```

## المزايا

1. **سهولة الإدارة**: جميع الصور في ملف واحد
2. **المرونة**: يمكن تغيير أي صورة دون تعديل HTML
3. **الأداء**: تحميل الصور بشكل ديناميكي
4. **التنظيم**: الصور منظمة حسب الفئات
5. **القابلية للتوسع**: سهولة إضافة صور جديدة

## ملاحظات مهمة

- تأكد من أن مسارات الصور صحيحة
- استخدم أسماء وصفية للصور في ملف JSON
- احفظ ملف JSON بصيغة UTF-8
- تأكد من أن ملف `image-manager.js` محمل في جميع الصفحات

## استكشاف الأخطاء

إذا لم تظهر الصور:
1. تحقق من مسار ملف `images.json`
2. تأكد من صحة صيغة JSON
3. تحقق من وجود ملف `image-manager.js`
4. افتح Developer Tools للتحقق من الأخطاء في Console
