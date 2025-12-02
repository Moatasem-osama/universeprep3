"use client";

import Image from "next/image";
import Link from "next/link";

export default function milkyway() {
  return (
    <main dir="rtl" className="min-h-screen bg-gradient-to-b from-gray-900 to-gray-800 p-6">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <section className="text-center mb-8">
          <h1 className="text-4xl sm:text-5xl font-extrabold text-white mb-3">
            مجرة درب التبانة
          </h1>
          <p className="text-gray-300 text-lg">
            اكتشف أعظم مجرة في كوننا
          </p>
        </section>

        {/* Hero Image */}
        <section className="mb-8 rounded-lg overflow-hidden shadow-lg">
          <Image
            src="/milkyway.jpg"
            alt="مجرة درب التبانة"
            width={800}
            height={400}
            className="w-full h-96 object-cover"
          />
        </section>

        {/* Content Cards */}
        <div className="space-y-6">
          {/* Card 1 */}
          <div className="bg-white/5 backdrop-blur-md border border-white/10 rounded-lg p-6 shadow-lg">
            <h2 className="text-2xl font-semibold text-white mb-4">
              تعرف مجرتنا في الكون باسم:
            </h2>
            <ul className="space-y-3">
              <li className="text-gray-200 flex items-start">
                <span className="text-blue-500 ml-3">•</span>
                <span>مجرة الطريق اللبني</span>
              </li>
              <li className="text-gray-200 flex items-start">
                <span className="text-blue-500 ml-3">•</span>
                <span>
                  مجرة درب التبانة
                  <span className="text-gray-400 mr-2">
                    (لأن تجمع النجوم بها يشبه التبن المنثور)
                  </span>
                </span>
              </li>
            </ul>
          </div>

          {/* Card 2 */}
          <div className="bg-white/5 backdrop-blur-md border border-white/10 rounded-lg p-6 shadow-lg">
            <h3 className="text-xl font-semibold text-white mb-4">
              الخصائص الأساسية
            </h3>
            <p className="text-gray-200 leading-relaxed mb-4">
              تعتبر مجرة درب التبانة من المجرات
              <span className="text-blue-400 font-semibold mx-2">
                اللولبية (الحلزونية)
              </span>
            </p>
            <p className="text-gray-200 leading-relaxed">
              تحتوي على مليارات من النجوم التي تدور حول مركز المجرة في مدارات ثابتة
            </p>
          </div>

          {/* Card 3 */}
          <div className="bg-white/5 backdrop-blur-md border border-white/10 rounded-lg p-6 shadow-lg">
            <h3 className="text-xl font-semibold text-white mb-4">
              توزيع النجوم
            </h3>
            <ul className="space-y-3">
              <li className="text-gray-200 flex items-start">
                <span className="text-blue-500 ml-3">•</span>
                <span>
                  يتجمع في مركز المجرة النجوم القديمة الأكبر عمراً
                </span>
              </li>
              <li className="text-gray-200 flex items-start">
                <span className="text-blue-500 ml-3">•</span>
                <span>
                  تحاط بهالة من النجوم الصغيرة الأحدث عمراً الواقعة في
                  <span className="text-blue-400 font-semibold mx-2">
                    الأذرع اللولبية للمجرة
                  </span>
                </span>
              </li>
              <li className="text-gray-200 flex items-start">
                <span className="text-blue-500 ml-3">•</span>
                <span>
                  يعد نجم الشمس أحد النجوم التي تقع في إحدى الأذرع اللولبية للمجرة
                </span>
              </li>
            </ul>
          </div>
        </div>

        {/* Back Button */}
        <div className="mt-12 text-center">

          <Link
            href="/solarSystem"
            className="inline-block px-6 py-3 bg-blue-600 text-white rounded-md hover:bg-blue-700 transition font-medium"
          >
            انتقل إلى النظام الشمسي
          </Link>
          <Link
            href="/glaxies"
            className="inline-block px-6 py-3 bg-blue-600 text-white rounded-md hover:bg-blue-700 transition font-medium"
          >
            العودة إلى المجرات
          </Link>

        </div>
      </div>
    </main>
  );
}