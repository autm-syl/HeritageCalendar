const LANGUAGES = [
  { code: "en", label: "English" },
  { code: "vi", label: "Tiếng Việt" },
  { code: "zh-Hans", label: "简体中文" },
  { code: "id", label: "Bahasa Indonesia" },
  { code: "ar", label: "العربية" }
];

const SHARED = {
  en: {
    brand: "Heritage Calendar",
    navTerms: "Terms",
    navPrivacy: "Privacy",
    navSupport: "Support",
    contact: "Contact",
    updated: "Last updated: June 22, 2026",
    contactEmail: "Contact: lecuong.bka@gmail.com",
    language: "Language"
  },
  vi: {
    brand: "Lịch Cổ Truyền",
    navTerms: "Điều khoản",
    navPrivacy: "Quyền riêng tư",
    navSupport: "Hỗ trợ",
    contact: "Liên hệ",
    updated: "Cập nhật lần cuối: 22/06/2026",
    contactEmail: "Liên hệ: lecuong.bka@gmail.com",
    language: "Ngôn ngữ"
  },
  "zh-Hans": {
    brand: "Heritage Calendar",
    navTerms: "条款",
    navPrivacy: "隐私",
    navSupport: "支持",
    contact: "联系",
    updated: "最后更新：2026 年 6 月 22 日",
    contactEmail: "联系邮箱：lecuong.bka@gmail.com",
    language: "语言"
  },
  id: {
    brand: "Heritage Calendar",
    navTerms: "Ketentuan",
    navPrivacy: "Privasi",
    navSupport: "Dukungan",
    contact: "Kontak",
    updated: "Terakhir diperbarui: 22 Juni 2026",
    contactEmail: "Kontak: lecuong.bka@gmail.com",
    language: "Bahasa"
  },
  ar: {
    brand: "Heritage Calendar",
    navTerms: "الشروط",
    navPrivacy: "الخصوصية",
    navSupport: "الدعم",
    contact: "التواصل",
    updated: "آخر تحديث: 22 يونيو 2026",
    contactEmail: "التواصل: lecuong.bka@gmail.com",
    language: "اللغة"
  }
};

const PAGES = {
  home: {
    en: {
      eyebrow: "Legal and support",
      title: "Heritage Calendar",
      lede: "Terms, privacy information, and support for Heritage Calendar.",
      cards: [
        ["Terms of Use", "Rules for using the app, widgets, calendar information, and educational astronomy features.", "terms.html"],
        ["Privacy Policy", "How location, feedback, widget settings, and purchase status are handled.", "privacy.html"],
        ["Support", "Get help with widgets, app settings, purchases, and contact the developer.", "support.html"]
      ]
    },
    vi: {
      eyebrow: "Pháp lý và hỗ trợ",
      title: "Lịch Cổ Truyền",
      lede: "Điều khoản, chính sách quyền riêng tư và hỗ trợ cho ứng dụng Lịch Cổ Truyền.",
      cards: [
        ["Điều khoản sử dụng", "Quy định khi sử dụng ứng dụng, widget, thông tin lịch và mô phỏng thiên văn giáo dục.", "terms.html"],
        ["Chính sách quyền riêng tư", "Cách ứng dụng xử lý vị trí, góp ý, cài đặt widget và trạng thái mua hàng.", "privacy.html"],
        ["Hỗ trợ", "Trợ giúp về widget, cài đặt, mua hàng và liên hệ nhà phát triển.", "support.html"]
      ]
    },
    "zh-Hans": {
      eyebrow: "法律与支持",
      title: "Heritage Calendar",
      lede: "Heritage Calendar 的使用条款、隐私信息和支持页面。",
      cards: [
        ["使用条款", "关于使用应用、小组件、历法信息和教育性天文模拟的规则。", "terms.html"],
        ["隐私政策", "说明位置、反馈、小组件设置和购买状态的处理方式。", "privacy.html"],
        ["支持", "获取小组件、设置、购买和联系开发者的帮助。", "support.html"]
      ]
    },
    id: {
      eyebrow: "Legal dan dukungan",
      title: "Heritage Calendar",
      lede: "Ketentuan, informasi privasi, dan dukungan untuk Heritage Calendar.",
      cards: [
        ["Ketentuan Penggunaan", "Aturan penggunaan app, widget, informasi kalender, dan simulasi astronomi edukatif.", "terms.html"],
        ["Kebijakan Privasi", "Cara app menangani lokasi, masukan, pengaturan widget, dan status pembelian.", "privacy.html"],
        ["Dukungan", "Bantuan untuk widget, pengaturan app, pembelian, dan kontak pengembang.", "support.html"]
      ]
    },
    ar: {
      eyebrow: "الشؤون القانونية والدعم",
      title: "Heritage Calendar",
      lede: "شروط الاستخدام ومعلومات الخصوصية والدعم لتطبيق Heritage Calendar.",
      cards: [
        ["شروط الاستخدام", "قواعد استخدام التطبيق والويدجت ومعلومات التقاويم ومحاكاة الفلك التعليمية.", "terms.html"],
        ["سياسة الخصوصية", "كيفية التعامل مع الموقع والملاحظات وإعدادات الويدجت وحالة الشراء.", "privacy.html"],
        ["الدعم", "مساعدة في الويدجت والإعدادات والمشتريات والتواصل مع المطور.", "support.html"]
      ]
    }
  },
  terms: {
    en: {
      eyebrow: "Terms of Use",
      title: "Terms of Use",
      lede: "Please read these terms before using Heritage Calendar.",
      sections: [
        ["Use of the app", ["Heritage Calendar is provided for personal, educational, cultural, and reference use.", "The app visualizes traditional calendar systems, Moon phases, daylight, and related astronomical approximations."]],
        ["Calendar and astronomy accuracy", ["Traditional calendars can vary by region, community, religious authority, and calculation method.", "Astronomy simulations, Moon visibility, shadows, scale, festivals, and calendar notes may be approximate and should not be used for professional astronomy, navigation, legal, medical, financial, or safety-critical decisions."]],
        ["Widgets and notes", ["Home Screen and Lock Screen widgets display information from your selected calendar and settings.", "Widget notes are user-created reminders. You are responsible for the text you enter."]],
        ["Purchases", ["Optional in-app purchases are handled by Apple through the App Store. The app does not receive or store your payment card details.", "Purchase availability, refunds, and family sharing follow Apple App Store rules."]],
        ["Acceptable use", ["Do not misuse the app, attempt to reverse engineer protected parts of the service, interfere with app operation, or use the app in a way that violates applicable laws."]],
        ["Changes and contact", ["These terms may be updated as the app evolves. Continued use of the app means you accept the updated terms.", "For questions, contact lecuong.bka@gmail.com."]]
      ]
    },
    vi: {
      eyebrow: "Điều khoản sử dụng",
      title: "Điều khoản sử dụng",
      lede: "Vui lòng đọc các điều khoản này trước khi sử dụng Lịch Cổ Truyền.",
      sections: [
        ["Mục đích sử dụng", ["Lịch Cổ Truyền được cung cấp cho mục đích cá nhân, giáo dục, văn hóa và tham khảo.", "Ứng dụng hiển thị các hệ lịch cổ truyền, pha Mặt Trăng, ngày đêm và các mô phỏng thiên văn gần đúng."]],
        ["Độ chính xác của lịch và thiên văn", ["Các loại lịch như âm lịch, lịch Hijri, lịch Phật giáo và các hệ lịch truyền thống khác có thể khác nhau theo vùng, cộng đồng, thẩm quyền tôn giáo và phương pháp tính.", "Mô phỏng thiên văn, khả năng nhìn thấy Mặt Trăng, bóng đổ, tỷ lệ, lễ hội và ghi chú lịch có thể chỉ mang tính gần đúng, không dùng cho thiên văn chuyên nghiệp, hàng hải, pháp lý, y tế, tài chính hoặc các quyết định an toàn quan trọng."]],
        ["Widget và ghi chú", ["Widget màn hình chính và màn hình khóa hiển thị thông tin theo lịch và cài đặt bạn chọn.", "Ghi chú widget là nội dung do người dùng tự tạo. Bạn chịu trách nhiệm với nội dung đã nhập."]],
        ["Mua hàng", ["Các giao dịch mua trong ứng dụng tùy chọn được Apple xử lý qua App Store. Ứng dụng không nhận hoặc lưu thông tin thẻ thanh toán của bạn.", "Khả năng mua, hoàn tiền và chia sẻ gia đình tuân theo quy định của Apple App Store."]],
        ["Sử dụng hợp lệ", ["Không lạm dụng ứng dụng, cố gắng đảo ngược các phần được bảo vệ, can thiệp hoạt động của ứng dụng hoặc sử dụng ứng dụng trái pháp luật."]],
        ["Thay đổi và liên hệ", ["Điều khoản có thể được cập nhật khi ứng dụng phát triển. Việc tiếp tục sử dụng ứng dụng nghĩa là bạn chấp nhận điều khoản mới.", "Nếu có câu hỏi, liên hệ lecuong.bka@gmail.com."]]
      ]
    },
    "zh-Hans": {
      eyebrow: "使用条款",
      title: "使用条款",
      lede: "使用 Heritage Calendar 前，请阅读这些条款。",
      sections: [
        ["应用用途", ["Heritage Calendar 供个人、教育、文化和参考用途使用。", "应用展示传统历法、月相、昼夜变化及相关的近似天文模拟。"]],
        ["历法与天文准确性", ["农历/阴历、Hijri 历、佛历等传统历法可能因地区、社区、宗教机构和计算方法而不同。", "天文模拟、月亮可见性、阴影、比例、节日和历法注释可能为近似值，不应用于专业天文、导航、法律、医疗、金融或安全关键决策。"]],
        ["小组件与备注", ["主屏幕和锁屏小组件会根据你选择的历法和设置显示信息。", "小组件备注由用户自行创建，你需要对输入的内容负责。"]],
        ["购买", ["可选的应用内购买由 Apple 通过 App Store 处理。应用不会接收或保存你的银行卡信息。", "购买可用性、退款和家庭共享遵循 Apple App Store 规则。"]],
        ["合理使用", ["请勿滥用应用、尝试逆向受保护部分、干扰应用运行或以违反适用法律的方式使用应用。"]],
        ["变更与联系", ["这些条款可能随应用发展而更新。继续使用应用表示你接受更新后的条款。", "如有问题，请联系 lecuong.bka@gmail.com。"]]
      ]
    },
    id: {
      eyebrow: "Ketentuan Penggunaan",
      title: "Ketentuan Penggunaan",
      lede: "Harap baca ketentuan ini sebelum menggunakan Heritage Calendar.",
      sections: [
        ["Penggunaan app", ["Heritage Calendar disediakan untuk penggunaan pribadi, pendidikan, budaya, dan referensi.", "App menampilkan sistem kalender tradisional, fase Bulan, siang-malam, dan simulasi astronomi perkiraan."]],
        ["Akurasi kalender dan astronomi", ["Kalender Hijriah, kalender lunar, kalender Buddha, dan kalender tradisional lain dapat berbeda menurut wilayah, komunitas, otoritas agama, dan metode perhitungan.", "Simulasi astronomi, visibilitas Bulan, bayangan, skala, festival, dan catatan kalender dapat bersifat perkiraan dan tidak boleh digunakan untuk astronomi profesional, navigasi, keputusan hukum, medis, keuangan, atau keselamatan penting."]],
        ["Widget dan catatan", ["Widget Layar Utama dan Layar Kunci menampilkan informasi dari kalender dan pengaturan yang Anda pilih.", "Catatan widget dibuat oleh pengguna. Anda bertanggung jawab atas teks yang Anda masukkan."]],
        ["Pembelian", ["Pembelian dalam app opsional ditangani oleh Apple melalui App Store. App tidak menerima atau menyimpan detail kartu pembayaran Anda.", "Ketersediaan pembelian, pengembalian dana, dan Family Sharing mengikuti aturan Apple App Store."]],
        ["Penggunaan yang diperbolehkan", ["Jangan menyalahgunakan app, mencoba merekayasa balik bagian terlindungi, mengganggu operasi app, atau menggunakan app dengan cara yang melanggar hukum."]],
        ["Perubahan dan kontak", ["Ketentuan ini dapat diperbarui seiring perkembangan app. Penggunaan berkelanjutan berarti Anda menerima ketentuan yang diperbarui.", "Untuk pertanyaan, hubungi lecuong.bka@gmail.com."]]
      ]
    },
    ar: {
      eyebrow: "شروط الاستخدام",
      title: "شروط الاستخدام",
      lede: "يرجى قراءة هذه الشروط قبل استخدام Heritage Calendar.",
      sections: [
        ["استخدام التطبيق", ["يوفر Heritage Calendar للاستخدام الشخصي والتعليمي والثقافي والمرجعي.", "يعرض التطبيق أنظمة تقويم تقليدية وأطوار القمر والليل والنهار ومحاكاة فلكية تقريبية."]],
        ["دقة التقاويم والفلك", ["قد تختلف التقاويم مثل التقويم الهجري والتقاويم القمرية والتقويم البوذي وغيرها حسب المنطقة والمجتمع والمرجعية الدينية وطريقة الحساب.", "قد تكون المحاكاة الفلكية ورؤية القمر والظلال والمقاييس والمناسبات وملاحظات التقويم تقريبية، ولا تستخدم في الفلك المهني أو الملاحة أو القرارات القانونية أو الطبية أو المالية أو قرارات السلامة المهمة."]],
        ["الويدجت والملاحظات", ["تعرض ويدجت الشاشة الرئيسية وشاشة القفل معلومات من التقويم والإعدادات التي تختارها.", "ملاحظات الويدجت ينشئها المستخدم. أنت مسؤول عن النص الذي تدخله."]],
        ["المشتريات", ["تعالج Apple عمليات الشراء الاختيارية داخل التطبيق عبر App Store. لا يستلم التطبيق أو يخزن تفاصيل بطاقة الدفع الخاصة بك.", "توفر الشراء والاسترداد والمشاركة العائلية تخضع لقواعد Apple App Store."]],
        ["الاستخدام المقبول", ["لا تسيء استخدام التطبيق أو تحاول عكس هندسة الأجزاء المحمية أو تعطل عمل التطبيق أو تستخدمه بطريقة تخالف القوانين المعمول بها."]],
        ["التغييرات والتواصل", ["قد يتم تحديث هذه الشروط مع تطور التطبيق. استمرار استخدام التطبيق يعني قبولك للشروط المحدثة.", "للاستفسارات، تواصل عبر lecuong.bka@gmail.com."]]
      ]
    }
  },
  privacy: {
    en: {
      eyebrow: "Privacy Policy",
      title: "Privacy Policy",
      lede: "This policy explains how Heritage Calendar handles information.",
      sections: [
        ["Information stored on your device", ["Your selected calendar, language, widget settings, widget notes, selected location, and purchase entitlement status may be stored locally on your device and in the app group shared with the widget.", "This information is used to make the app and widgets work consistently."]],
        ["Location", ["If you allow location access, iOS provides your approximate/current location so the app can show daylight, Moon visibility, local time, and calendar context for your area.", "You can also select a location manually on the Earth model. Location values are stored locally so the app can reopen at the same place.", "The app does not send your location to the developer. Reverse geocoding may be performed by Apple system services to show an approximate place name."]],
        ["Feedback", ["If you use the feedback form, the name and message you enter, along with the app language, may be sent to the developer's Telegram room for support and improvement purposes.", "Do not include sensitive personal information in feedback messages."]],
        ["Purchases", ["In-app purchases are processed by Apple. The app uses StoreKit to check whether a feature is unlocked, but it does not receive your payment card details."]],
        ["Ads and tracking", ["This version does not include third-party advertising tracking."]],
        ["Contact", ["For privacy questions or deletion requests related to feedback messages, contact lecuong.bka@gmail.com."]]
      ]
    },
    vi: {
      eyebrow: "Chính sách quyền riêng tư",
      title: "Chính sách quyền riêng tư",
      lede: "Chính sách này giải thích cách Lịch Cổ Truyền xử lý thông tin.",
      sections: [
        ["Thông tin lưu trên thiết bị", ["Lịch đã chọn, ngôn ngữ, cài đặt widget, ghi chú widget, vị trí đã chọn và trạng thái mở khóa mua hàng có thể được lưu cục bộ trên thiết bị và trong App Group dùng chung với widget.", "Thông tin này dùng để ứng dụng và widget hoạt động nhất quán."]],
        ["Vị trí", ["Nếu bạn cho phép truy cập vị trí, iOS cung cấp vị trí hiện tại/tương đối để ứng dụng hiển thị ngày đêm, khả năng nhìn thấy Mặt Trăng, giờ địa phương và ngữ cảnh lịch cho khu vực của bạn.", "Bạn cũng có thể chọn vị trí thủ công trên mô hình Trái Đất. Tọa độ được lưu cục bộ để lần sau app mở lại đúng vị trí.", "Ứng dụng không gửi vị trí của bạn cho nhà phát triển. Việc đổi tọa độ thành tên địa điểm có thể được thực hiện bởi dịch vụ hệ thống của Apple."]],
        ["Góp ý", ["Nếu bạn dùng form góp ý, tên và nội dung bạn nhập cùng ngôn ngữ app có thể được gửi tới phòng Telegram của nhà phát triển để hỗ trợ và cải thiện ứng dụng.", "Không gửi thông tin cá nhân nhạy cảm trong nội dung góp ý."]],
        ["Mua hàng", ["Mua trong ứng dụng được Apple xử lý. Ứng dụng dùng StoreKit để kiểm tra tính năng đã mở khóa, nhưng không nhận thông tin thẻ thanh toán của bạn."]],
        ["Quảng cáo và theo dõi", ["Phiên bản này không có theo dõi quảng cáo bên thứ ba."]],
        ["Liên hệ", ["Nếu có câu hỏi về quyền riêng tư hoặc muốn xóa nội dung góp ý đã gửi, liên hệ lecuong.bka@gmail.com."]]
      ]
    },
    "zh-Hans": {
      eyebrow: "隐私政策",
      title: "隐私政策",
      lede: "本政策说明 Heritage Calendar 如何处理信息。",
      sections: [
        ["存储在设备上的信息", ["你选择的历法、语言、小组件设置、小组件备注、所选位置和购买解锁状态可能会存储在设备本地以及与小组件共享的 App Group 中。", "这些信息用于让应用和小组件保持一致。"]],
        ["位置", ["如果你允许位置访问，iOS 会提供你的当前位置或近似位置，用于显示昼夜、月亮可见性、本地时间和区域历法信息。", "你也可以在地球模型上手动选择位置。位置值会本地保存，以便下次打开应用时回到同一地点。", "应用不会将你的位置发送给开发者。地点名称可能由 Apple 系统服务进行反向地理编码。"]],
        ["反馈", ["如果你使用反馈表单，你输入的姓名和消息以及应用语言可能会发送到开发者的 Telegram 房间，用于支持和改进。", "请不要在反馈中包含敏感个人信息。"]],
        ["购买", ["应用内购买由 Apple 处理。应用使用 StoreKit 检查功能是否解锁，但不会接收你的银行卡信息。"]],
        ["广告与跟踪", ["此版本不包含第三方广告跟踪。"]],
        ["联系", ["如有隐私问题或希望删除已发送的反馈消息，请联系 lecuong.bka@gmail.com。"]]
      ]
    },
    id: {
      eyebrow: "Kebijakan Privasi",
      title: "Kebijakan Privasi",
      lede: "Kebijakan ini menjelaskan cara Heritage Calendar menangani informasi.",
      sections: [
        ["Informasi yang disimpan di perangkat", ["Kalender pilihan, bahasa, pengaturan widget, catatan widget, lokasi pilihan, dan status hak pembelian dapat disimpan secara lokal di perangkat dan App Group yang dibagikan dengan widget.", "Informasi ini digunakan agar app dan widget bekerja konsisten."]],
        ["Lokasi", ["Jika Anda mengizinkan akses lokasi, iOS menyediakan lokasi saat ini/perkiraan agar app dapat menampilkan siang-malam, visibilitas Bulan, waktu lokal, dan konteks kalender untuk wilayah Anda.", "Anda juga dapat memilih lokasi secara manual pada model Bumi. Nilai lokasi disimpan lokal agar app dapat dibuka kembali di tempat yang sama.", "App tidak mengirim lokasi Anda kepada pengembang. Reverse geocoding dapat dilakukan oleh layanan sistem Apple untuk menampilkan nama tempat perkiraan."]],
        ["Masukan", ["Jika Anda menggunakan formulir masukan, nama dan pesan yang Anda masukkan, bersama bahasa app, dapat dikirim ke ruang Telegram pengembang untuk dukungan dan peningkatan.", "Jangan menyertakan informasi pribadi sensitif dalam pesan masukan."]],
        ["Pembelian", ["Pembelian dalam app diproses oleh Apple. App menggunakan StoreKit untuk memeriksa apakah fitur sudah terbuka, tetapi tidak menerima detail kartu pembayaran Anda."]],
        ["Iklan dan pelacakan", ["Versi ini tidak menyertakan pelacakan iklan pihak ketiga."]],
        ["Kontak", ["Untuk pertanyaan privasi atau permintaan penghapusan pesan masukan, hubungi lecuong.bka@gmail.com."]]
      ]
    },
    ar: {
      eyebrow: "سياسة الخصوصية",
      title: "سياسة الخصوصية",
      lede: "توضح هذه السياسة كيفية تعامل Heritage Calendar مع المعلومات.",
      sections: [
        ["المعلومات المخزنة على جهازك", ["قد يتم تخزين التقويم المختار واللغة وإعدادات الويدجت وملاحظات الويدجت والموقع المختار وحالة فتح الشراء محليا على جهازك وفي App Group المشترك مع الويدجت.", "تستخدم هذه المعلومات لجعل التطبيق والويدجت يعملان بشكل متسق."]],
        ["الموقع", ["إذا سمحت بالوصول إلى الموقع، يوفر iOS موقعك الحالي أو التقريبي ليعرض التطبيق الليل والنهار ورؤية القمر والوقت المحلي وسياق التقويم لمنطقتك.", "يمكنك أيضا اختيار موقع يدويا على نموذج الأرض. تحفظ قيم الموقع محليا حتى يفتح التطبيق في المكان نفسه لاحقا.", "لا يرسل التطبيق موقعك إلى المطور. قد تستخدم خدمات نظام Apple لتحويل الإحداثيات إلى اسم مكان تقريبي."]],
        ["الملاحظات", ["إذا استخدمت نموذج الملاحظات، فقد يتم إرسال الاسم والرسالة التي تدخلها مع لغة التطبيق إلى غرفة Telegram الخاصة بالمطور لأغراض الدعم والتحسين.", "لا تضع معلومات شخصية حساسة في رسائل الملاحظات."]],
        ["المشتريات", ["تعالج Apple عمليات الشراء داخل التطبيق. يستخدم التطبيق StoreKit للتحقق من فتح الميزة، لكنه لا يستلم تفاصيل بطاقة الدفع الخاصة بك."]],
        ["الإعلانات والتتبع", ["لا يتضمن هذا الإصدار تتبع إعلانات من طرف ثالث."]],
        ["التواصل", ["لأسئلة الخصوصية أو طلب حذف رسائل الملاحظات، تواصل عبر lecuong.bka@gmail.com."]]
      ]
    }
  },
  support: {
    en: {
      eyebrow: "Support",
      title: "Support",
      lede: "Need help with Heritage Calendar? Start here.",
      sections: [
        ["Contact", ["Email: lecuong.bka@gmail.com", "When contacting support, include your device model, iOS version, app version, and a short description of the issue."]],
        ["Widgets", ["After installing or updating the app, open Heritage Calendar once so iOS can discover the widget.", "For Home Screen widgets, touch and hold the Home Screen, tap Add Widget, then choose Heritage Calendar.", "For Lock Screen widgets, touch and hold the Lock Screen, choose Customize, tap the widget area, then choose Heritage Calendar. If the widget does not appear, restart the device or remove and reinstall the app."]],
        ["Location", ["The app starts at Mount Everest until you allow current location or select a place manually on Earth.", "If location permission was denied, enable it in iOS Settings > Heritage Calendar > Location."]],
        ["Purchases and widget notes", ["Widget notes require the optional one-time unlock. Purchases are handled by Apple. If an unlock does not appear, use Restore Purchases in the app."]],
        ["Calendar differences", ["Traditional calendar dates and festivals may vary by region and authority. Values marked approximate should be treated as reference information."]]
      ]
    },
    vi: {
      eyebrow: "Hỗ trợ",
      title: "Hỗ trợ",
      lede: "Bạn cần trợ giúp về Lịch Cổ Truyền? Bắt đầu tại đây.",
      sections: [
        ["Liên hệ", ["Email: lecuong.bka@gmail.com", "Khi liên hệ hỗ trợ, vui lòng gửi model thiết bị, phiên bản iOS, phiên bản app và mô tả ngắn lỗi gặp phải."]],
        ["Widget", ["Sau khi cài hoặc cập nhật app, hãy mở Lịch Cổ Truyền một lần để iOS nhận diện widget.", "Với widget màn hình chính, nhấn giữ màn hình chính, chọn thêm widget, rồi chọn Lịch Cổ Truyền.", "Với widget màn hình khóa, nhấn giữ màn hình khóa, chọn Tùy chỉnh, chạm vùng widget, rồi chọn Lịch Cổ Truyền. Nếu chưa thấy widget, hãy khởi động lại máy hoặc xóa và cài lại app."]],
        ["Vị trí", ["App bắt đầu ở đỉnh Everest cho tới khi bạn cho phép dùng vị trí hiện tại hoặc chọn thủ công một điểm trên Trái Đất.", "Nếu đã từ chối quyền vị trí, bật lại trong Cài đặt iOS > Lịch Cổ Truyền > Vị trí."]],
        ["Mua hàng và ghi chú widget", ["Ghi chú widget cần mở khóa một lần tùy chọn. Apple xử lý việc mua hàng. Nếu chưa thấy mở khóa, dùng Khôi phục mua hàng trong app."]],
        ["Khác biệt lịch", ["Ngày và lễ hội trong các hệ lịch truyền thống có thể khác nhau theo vùng và thẩm quyền. Các giá trị ghi gần đúng chỉ nên dùng để tham khảo."]]
      ]
    },
    "zh-Hans": {
      eyebrow: "支持",
      title: "支持",
      lede: "需要 Heritage Calendar 的帮助？请从这里开始。",
      sections: [
        ["联系", ["邮箱：lecuong.bka@gmail.com", "联系支持时，请提供设备型号、iOS 版本、应用版本和问题简述。"]],
        ["小组件", ["安装或更新应用后，请先打开 Heritage Calendar 一次，以便 iOS 发现小组件。", "主屏幕小组件：长按主屏幕，添加小组件，然后选择 Heritage Calendar。", "锁屏小组件：长按锁屏，选择自定，点击小组件区域，然后选择 Heritage Calendar。如果没有出现，请重启设备或删除并重新安装应用。"]],
        ["位置", ["应用首次会显示珠穆朗玛峰，直到你允许当前位置或在地球上手动选择位置。", "如果位置权限被拒绝，请在 iOS 设置 > Heritage Calendar > 位置 中重新开启。"]],
        ["购买与小组件备注", ["小组件备注需要可选的一次性解锁。购买由 Apple 处理。如果解锁未出现，请在应用中使用恢复购买。"]],
        ["历法差异", ["传统历法日期和节日可能因地区和权威来源而不同。标记为近似的值仅供参考。"]]
      ]
    },
    id: {
      eyebrow: "Dukungan",
      title: "Dukungan",
      lede: "Butuh bantuan dengan Heritage Calendar? Mulai di sini.",
      sections: [
        ["Kontak", ["Email: lecuong.bka@gmail.com", "Saat menghubungi dukungan, sertakan model perangkat, versi iOS, versi app, dan deskripsi singkat masalah."]],
        ["Widget", ["Setelah memasang atau memperbarui app, buka Heritage Calendar sekali agar iOS dapat menemukan widget.", "Untuk widget Layar Utama, sentuh dan tahan Layar Utama, tambahkan widget, lalu pilih Heritage Calendar.", "Untuk widget Layar Kunci, sentuh dan tahan Layar Kunci, pilih Customize, ketuk area widget, lalu pilih Heritage Calendar. Jika widget belum muncul, mulai ulang perangkat atau hapus dan pasang ulang app."]],
        ["Lokasi", ["App dimulai di Gunung Everest sampai Anda mengizinkan lokasi saat ini atau memilih tempat secara manual di Bumi.", "Jika izin lokasi ditolak, aktifkan kembali di Pengaturan iOS > Heritage Calendar > Lokasi."]],
        ["Pembelian dan catatan widget", ["Catatan widget memerlukan unlock satu kali opsional. Pembelian ditangani oleh Apple. Jika unlock belum muncul, gunakan Restore Purchases di app."]],
        ["Perbedaan kalender", ["Tanggal dan festival kalender tradisional dapat berbeda menurut wilayah dan otoritas. Nilai yang bertanda perkiraan hanya untuk referensi."]]
      ]
    },
    ar: {
      eyebrow: "الدعم",
      title: "الدعم",
      lede: "هل تحتاج إلى مساعدة في Heritage Calendar؟ ابدأ من هنا.",
      sections: [
        ["التواصل", ["البريد الإلكتروني: lecuong.bka@gmail.com", "عند التواصل للدعم، أرسل طراز الجهاز وإصدار iOS وإصدار التطبيق ووصفا قصيرا للمشكلة."]],
        ["الويدجت", ["بعد تثبيت التطبيق أو تحديثه، افتح Heritage Calendar مرة واحدة حتى يتعرف iOS على الويدجت.", "لويدجت الشاشة الرئيسية، المس الشاشة الرئيسية مطولا ثم أضف ويدجت واختر Heritage Calendar.", "لويدجت شاشة القفل، المس شاشة القفل مطولا واختر تخصيص، ثم اضغط منطقة الويدجت واختر Heritage Calendar. إذا لم يظهر، أعد تشغيل الجهاز أو احذف التطبيق وثبته من جديد."]],
        ["الموقع", ["يبدأ التطبيق عند جبل إيفرست حتى تسمح باستخدام الموقع الحالي أو تختار مكانا يدويا على الأرض.", "إذا تم رفض إذن الموقع، فعله من إعدادات iOS > Heritage Calendar > الموقع."]],
        ["المشتريات وملاحظات الويدجت", ["تتطلب ملاحظات الويدجت فتحا اختياريا لمرة واحدة. تعالج Apple عمليات الشراء. إذا لم يظهر الفتح، استخدم استعادة المشتريات داخل التطبيق."]],
        ["اختلافات التقويم", ["قد تختلف تواريخ ومناسبات التقاويم التقليدية حسب المنطقة والمرجعية. القيم الموسومة كتقريبية مخصصة للمرجع فقط."]]
      ]
    }
  }
};

function detectLanguage() {
  const stored = localStorage.getItem("hc-language");
  if (LANGUAGES.some((l) => l.code === stored)) return stored;

  const nav = (navigator.language || "en").toLowerCase();
  if (nav.startsWith("vi")) return "vi";
  if (nav.startsWith("zh")) return "zh-Hans";
  if (nav.startsWith("id") || nav.startsWith("in")) return "id";
  if (nav.startsWith("ar")) return "ar";
  return "en";
}

function pageName() {
  return document.body.dataset.page || "home";
}

function t(lang) {
  return {
    shared: SHARED[lang] || SHARED.en,
    page: (PAGES[pageName()] || PAGES.home)[lang] || (PAGES[pageName()] || PAGES.home).en
  };
}

function el(tag, attrs = {}, children = []) {
  const node = document.createElement(tag);
  Object.entries(attrs).forEach(([key, value]) => {
    if (key === "class") node.className = value;
    else if (key === "text") node.textContent = value;
    else node.setAttribute(key, value);
  });
  children.forEach((child) => node.append(child));
  return node;
}

function renderLanguageSelect(active) {
  const select = document.querySelector("[data-language-select]");
  select.setAttribute("aria-label", t(active).shared.language);
  select.innerHTML = "";
  LANGUAGES.forEach((language) => {
    const option = el("option", { value: language.code, text: language.label });
    if (language.code === active) option.selected = true;
    select.append(option);
  });
  select.onchange = () => {
    localStorage.setItem("hc-language", select.value);
    render(select.value);
  };
}

function renderNav(shared) {
  document.querySelector("[data-brand]").textContent = shared.brand;
  document.querySelector("[data-nav-terms]").textContent = shared.navTerms;
  document.querySelector("[data-nav-privacy]").textContent = shared.navPrivacy;
  document.querySelector("[data-nav-support]").textContent = shared.navSupport;
}

function renderHome(page) {
  const mount = document.querySelector("[data-content]");
  mount.innerHTML = "";
  const grid = el("div", { class: "grid" });
  page.cards.forEach(([title, body, href]) => {
    grid.append(el("a", { class: "card", href }, [
      el("h2", { text: title }),
      el("p", { text: body })
    ]));
  });
  mount.append(grid);
}

function renderSections(page) {
  const mount = document.querySelector("[data-content]");
  mount.innerHTML = "";
  const card = el("article", { class: "content-card" });
  page.sections.forEach(([heading, paragraphs]) => {
    card.append(el("h2", { text: heading }));
    const list = el("ul");
    paragraphs.forEach((paragraph) => list.append(el("li", { text: paragraph })));
    card.append(list);
  });
  mount.append(card);
}

function render(lang = detectLanguage()) {
  const { shared, page } = t(lang);
  document.documentElement.lang = lang;
  document.documentElement.dir = lang === "ar" ? "rtl" : "ltr";
  document.title = `${page.title} | ${shared.brand}`;

  renderLanguageSelect(lang);
  renderNav(shared);

  document.querySelector("[data-eyebrow]").textContent = page.eyebrow;
  document.querySelector("[data-title]").textContent = page.title;
  document.querySelector("[data-lede]").textContent = page.lede;
  document.querySelector("[data-updated]").textContent = shared.updated;
  document.querySelector("[data-contact]").textContent = shared.contactEmail;
  document.querySelector("[data-mail]").textContent = "lecuong.bka@gmail.com";

  if (pageName() === "home") renderHome(page);
  else renderSections(page);
}

document.addEventListener("DOMContentLoaded", () => render());
