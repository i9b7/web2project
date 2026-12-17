# CarRental — IS345

موقع لتأجير السيارات. يتيح للعميل تصفح السيارات والبحث فيها، ومعرفة مواصفاتها وأسعارها، وحجز سيارة ومتابعة حجوزاته. يتيح حساب المسؤول إدارة السيارات والاطلاع على حجوزات العملاء.

## التقنيات

- JavaScript وNode.js وExpress.
- HTML داخل قوالب EJS وCSS للواجهات العربية باتجاه RTL.
- SQLite وSequelize لقاعدة البيانات.
- express-session وcookie-parser للجلسات وملفات الارتباط.
- nodemon أثناء التطوير.

## أعضاء الفريق

| العضو | الاسم | الرقم الجامعي | المسؤولية |
|---|---|---|---|
| 1 | نجاح لبيب تكروني | 4550412 | config/ وmodels/ وseed.js |
| 2 | رسيل ماهر الحازمي | 4552656 | routes/ وcontrollers/ وCRUD وAPI |
| 3 | اجيال رجاء الجهني | 4555549 | التسجيل والجلسات والكوكي وmiddleware وapp.js |
| 4 | هاجر ابراهيم الصبحي | 4551101 | views/ وpublic/ وutils/Validator.js وREADME |

## التشغيل

يتطلب المشروع تثبيت Node.js وnpm. تُنفذ الأوامر التالية من مجلد المشروع:

```sh
npm install
node seed.js
npm start
```

الموقع: http://localhost:3000

للتطوير وإعادة تشغيل الخادم عند تعديل الملفات:

```sh
npm run dev
```

ينشئ seed الحسابات التجريبية وعشر سيارات، ويحتفظ بالسجلات الموجودة عند تكرار تشغيله. يبدأ التطبيق أيضًا على قاعدة فارغة باستخدام npm install ثم npm start، مع إنشاء البيانات الأولية تلقائيًا.

## الحسابات التجريبية

| الصلاحية | البريد الإلكتروني | كلمة المرور |
|---|---|---|
| مسؤول | admin@carrental.com | admin123 |
| عميل | sara@carrental.com | user123 |

ينتقل المسؤول إلى لوحة التحكم بعد تسجيل الدخول، وينتقل العميل إلى قائمة السيارات. يحتفظ seed بكلمة مرور أي حساب موجود مسبقًا.

## الصفحات والوظائف

| الصفحة | الوظيفة |
|---|---|
| `/` | نبذة عن الموقع وأربع سيارات مع رابط لجميع السيارات. |
| `/cars` | عرض السيارات والبحث والتصفية حسب الفئة والحالة والسعر، وحفظ ترتيب العرض. |
| `/cars/:id` | مواصفات السيارة وسعرها ونموذج الحجز. |
| `/register` و`/login` | إنشاء حساب وتسجيل الدخول. |
| `/rentals` | حجوزات العميل وإلغاء الحجز النشط. |
| `/admin` | ملخص السيارات والحجوزات ورابط إدارة السيارات. |
| `/admin/cars` | إضافة السيارات وتعديلها وحذفها. |
| `/admin/rentals` | جميع حجوزات العملاء. |
| `/admin/reports` | أعداد الحجوزات وقيمتها. |
| `/api/cars` و`/api/cars/:id` | بيانات السيارات بصيغة JSON. |

تظهر السيارات المتاحة قبل غير المتاحة في جميع خيارات الترتيب. يتطلب الحجز تسجيل الدخول، وتتطلب إدارة السيارات صلاحية المسؤول.

## الحجز والبيانات

- يبدأ الحجز من تاريخ اليوم أو بعده، ويكون الإرجاع بعد الاستلام بيوم على الأقل.
- يحسب الخادم المبلغ من عدد الأيام والسعر اليومي المسجل للسيارة.
- تربط معاملة قاعدة البيانات إنشاء الحجز بتغيير إتاحة السيارة، وكذلك إلغاء الحجز بإعادتها إلى الحالة المتاحة.
- لا تقبل السيارة حجزًا آخر ما دام لها حجز نشط. الإتاحة على مستوى السيارة، دون تقويم لحجوزات متعددة في فترات مختلفة.
- يرى العميل حجوزاته فقط، ويرى المسؤول جميع الحجوزات.
- لا تُحذف سيارة مرتبطة بسجل حجز؛ يمكن تعديل بياناتها أو جعلها غير متاحة.
- تُخزن كلمات المرور باستخدام scrypt، ويُتحقق منها عند تسجيل الدخول.
- تُحفظ الجلسات في ذاكرة الخادم؛ إعادة تشغيله تتطلب تسجيل الدخول مجددًا.

## الصور

صور السيارات محفوظة محليًا داخل `public/images/cars/`. يدعم نموذج السيارة رابط صورة اختياريًا بصيغة HTTP أوHTTPS، وتظهر صورة محلية بديلة عند تعذر تحميله.

## هيكل المشروع

```text
app.js
config/database.js
models/{User,Car,Rental,index}.js
controllers/
routes/
middleware/
utils/{Validator,password,presentation,carImages,seedData}.js
views/{home.ejs,error.ejs,auth/,cars/,rentals/,admin/,partials/}
public/{css,js,images}/
seed.js
README.md
```

تستقبل ملفات routes الطلب وتستدعي controllers. تتعامل controllers مع models وتعرض النتيجة باستخدام views. تمر الطلبات عبر middleware للتحقق من الدخول والصلاحيات ومعالجة الأخطاء.

## قائمة المتطلبات ومواقعها

يوضح الجدول موضع كل متطلب في ملفات المشروع.

| المتطلب | الملف والسطر / الدليل |
|---|---|
| ES Modules، import/export، arrow functions | `package.json:5`؛ `app.js:1`؛ `controllers/carController.js:14` |
| Class لها constructor وgetter/setter ومستخدمة فعليًا | `utils/Validator.js:2`؛ `utils/Validator.js:6`؛ `utils/Validator.js:10`؛ `controllers/authController.js:27` |
| npm start وnpm run dev مع nodemon | `package.json:7`؛ `app.js:60` |
| 12+ route، GET/POST، واثنان على الأقل مع parameters | `routes/carRoutes.js:7`؛ `routes/rentalRoutes.js:8`؛ `routes/apiRoutes.js:12`؛ الجدول أدناه يحتوي 28 route |
| فصل models/views/controllers/routes دون DB في routes | `routes/carRoutes.js:2`؛ `controllers/carController.js:9`؛ `models/Car.js:4` |
| req.params وreq.body وreq.query | `controllers/carController.js:45`؛ `controllers/carController.js:78`؛ `controllers/carController.js:15` |
| res.render وres.redirect وres.status | `controllers/carController.js:39`؛ `controllers/carController.js:80`؛ `controllers/carController.js:46` |
| API JSON وresponse header باستخدام res.set | `controllers/apiController.js:7`؛ `controllers/apiController.js:6` |
| 6+ صفحات EJS، إخراج قيم، loops وconditions وpartials | `views/partials/carCards.ejs:1`؛ `views/partials/carCards.ejs:3`؛ `views/partials/header.ejs:103`؛ مجلد views يحوي 10 قوالب صفحات إضافة إلى القوالب المشتركة |
| Built-in middleware: json وurlencoded | `app.js:21`؛ `app.js:22` |
| Application-level logger: method/path/time وnext | `middleware/logger.js:2`؛ `middleware/logger.js:3` |
| Router-level: checkLogin وcheckAdmin | `middleware/auth.js:1`؛ `middleware/auth.js:5`؛ `routes/carRoutes.js:8` |
| Third-party: cookie-parser وexpress-session | `app.js:23`؛ `app.js:25` |
| Error middleware بأربعة arguments وصفحة أخطاء و404 | `middleware/errorHandler.js:1`؛ `middleware/errorHandler.js:4`؛ `views/error.ejs:4` |
| SQLite وSequelize وثلاثة models منها User | `config/database.js:5`؛ `models/User.js:36`؛ `models/Car.js:4`؛ `models/Rental.js:34` |
| belongsTo مع foreignKey | `models/index.js:6`؛ `models/index.js:7` |
| CRUD: create/findAll/findOne/update/destroy مع where | `controllers/carController.js:80`؛ `controllers/carController.js:9`؛ `controllers/carController.js:45`؛ `controllers/carController.js:93`؛ `controllers/carController.js:101` |
| معالجة أخطاء DB | `controllers/carController.js:11`؛ `app.js:72` |
| Seed data: عشرة سجلات على الأقل | `seed.js:5`؛ `utils/seedData.js:13` |
| Register/login، جلسة بقيم المستخدم والدور، logout/destroy | `controllers/authController.js:24`؛ `controllers/authController.js:40`؛ `controllers/authController.js:14`؛ `controllers/authController.js:49` |
| secret وresave:false وsaveUninitialized:false وmaxAge وhttpOnly | `app.js:26`؛ `app.js:27`؛ `app.js:28` |
| Cookie منفصلة مع maxAge، قراءة، أثر ظاهر ومسح | `controllers/authController.js:57`؛ `controllers/carController.js:16`؛ `views/cars/index.ejs:54`؛ `controllers/authController.js:61` |
| صلاحيات مستخدم وأدمن وحجوزات كل مستخدم فقط | `middleware/auth.js:6`؛ `controllers/rentalController.js:6` |
| README وحسابات تجريبية و.gitignore | `.gitignore:1`؛ أقسام التشغيل والحسابات والفريق أدناه |

## جدول المسارات

| Method | Path | الحماية | Controller / الوظيفة |
|---|---|---|---|
| GET | `/` | عام | getHome |
| GET | `/register` | عام | showRegister |
| POST | `/register` | عام | register |
| GET | `/login` | عام | showLogin |
| POST | `/login` | عام | login |
| GET | `/logout` | عام | logout |
| POST | `/logout` | عام | logout |
| GET | `/sort` | عام | setSortOrder |
| POST | `/sort` | عام | setSortOrder |
| POST | `/sort/clear` | عام | clearSortOrder |
| GET | `/cars` | عام | getCars |
| GET | `/cars/new` | تسجيل دخول + أدمن | addForm |
| POST | `/cars` | تسجيل دخول + أدمن | addCar |
| GET | `/cars/:id` | عام | getCar |
| GET | `/cars/:id/edit` | تسجيل دخول + أدمن | editForm |
| POST | `/cars/:id/edit` | تسجيل دخول + أدمن | editCar |
| POST | `/cars/:id/delete` | تسجيل دخول + أدمن | deleteCar |
| GET | `/rentals` | تسجيل دخول | getRentals |
| GET | `/rentals/new/:carId` | تسجيل دخول | rentForm |
| GET | `/rentals/new` | تسجيل دخول | rentForm |
| POST | `/rentals` | تسجيل دخول | rentCar |
| POST | `/rentals/:id/cancel` | تسجيل دخول | cancelRental |
| GET | `/admin` | تسجيل دخول + أدمن | adminDashboard |
| GET | `/admin/cars` | تسجيل دخول + أدمن | adminDashboard |
| GET | `/admin/rentals` | تسجيل دخول + أدمن | adminDashboard |
| GET | `/admin/reports` | تسجيل دخول + أدمن | adminDashboard |
| GET | `/api/cars` | عام | getCarsJson |
| GET | `/api/cars/:id` | عام | getCarJson |

## الإعدادات

| المتغير | الاستخدام |
|---|---|
| PORT | منفذ الخادم، والقيمة الافتراضية 3000. |
| DATABASE_PATH | مسار ملف SQLite، والقيمة الافتراضية database.sqlite داخل المشروع. |
| SESSION_SECRET | سر توقيع الجلسة؛ توجد قيمة افتراضية للتشغيل المحلي. |

يعمل المشروع مع قاعدة بيانات جديدة. إذا ظهر خطأ no such column بسبب ملف database.sqlite قديم، أوقف الخادم واحذف الملف، ثم شغّل node seed.js وnpm start لإنشاء قاعدة جديدة.
