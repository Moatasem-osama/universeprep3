"use client";

import Image from 'next/image'
import Link from 'next/link'
import React from 'react'

export default function Galaxyclusters() {
  return (
    <main dir="rtl" className="min-h-screen bg-gradient-to-b from-gray-900 to-gray-800 p-6">
      <div className="mx-auto max-w-4xl">
        {/* Hero image with overlay title */}
        <section className="relative rounded-lg overflow-hidden shadow-lg">
          <Image
            src="/Galaxycluster.webp"
            alt="صورة لعناقيد المجرات"
            width={1200}
            height={600}
            className="w-full object-cover h-64 sm:h-96 hover:scale-105 transition-transform duration-300"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent flex items-end p-6">
            <div>
              <h1 className="text-white text-3xl sm:text-5xl font-extrabold">عناقيد المجرات</h1>
              <p className="text-gray-200 text-sm sm:text-base mt-2">استكشف أكبر الهياكل في الكون</p>
            </div>
          </div>
        </section>

        {/* Content card */}
        <article className="mt-8 bg-white/5 backdrop-blur-md p-8 rounded-lg shadow-lg border border-white/10">
          <h2 className="text-2xl font-semibold text-white mb-4">ما هي عناقيد المجرات؟</h2>
          <p className="text-gray-200 leading-relaxed mb-6">
            عناقيد المجرات هي أكبر الهياكل المعروفة في الكون، تتكون من مئات إلى آلاف المجرات مترابطة بواسطة الجاذبية.
            تُستخدم لدراسة بنية الكون، المادة المظلمة وتطور المجرات عبر الزمن.
          </p>

          <h3 className="text-lg font-semibold text-white mb-4">الخصائص الرئيسية:</h3>
          <ul className="space-y-3">
            <li className="text-gray-200 flex items-start">
              <span className="text-blue-400 ml-3">✦</span>
              <span>تتضمن مئات إلى آلاف المجرات.</span>
            </li>
            <li className="text-gray-200 flex items-start">
              <span className="text-blue-400 ml-3">✦</span>
              <span>جاذبيتها تؤثر على حركات المجرات وغاز الفضاء بينها.</span>
            </li>
            <li className="text-gray-200 flex items-start">
              <span className="text-blue-400 ml-3">✦</span>
              <span>مفيدة في تتبع توزيع المادة المظلمة والكتل الكبيرة.</span>
            </li>
          </ul>

          <div className="mt-8 flex flex-col sm:flex-row gap-4">
            <Link
              href="/glaxies"
              className="inline-block text-center px-6 py-3 bg-blue-600 text-white rounded-md hover:bg-blue-700 transition font-semibold shadow-md hover:shadow-lg"
              aria-label="عرض المجرات داخل العناقيد"
            >
              عرض المجرات →
            </Link>
            <Link
              href="/"
              className="inline-block text-center px-6 py-3 bg-transparent text-white border-2 border-blue-500 rounded-md hover:bg-blue-600/20 transition font-semibold"
              aria-label="العودة إلى الصفحة الرئيسية"
            >
              العودة ←
            </Link>
          </div>
        </article>

        <footer className="mt-8 text-center text-gray-400 text-sm">
          <p>اضغط على "عرض المجرات" لرؤية تفاصيل أكثر وصور لكل مجرة داخل العناقيد.</p>
        </footer>
      </div>
    </main>
  )
}