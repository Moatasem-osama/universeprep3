"use client";
import Image from "next/image";
import Link from "next/link";
import { useState, useEffect } from "react";

export default function Home() {
  const [openModal, setOpenModal] = useState(false);
  const [greet, setGreet] = useState(false);
  const [isClient, setIsClient] = useState(false);

  useEffect(() => {
    setIsClient(true);
    const modalShown = localStorage.getItem("greetShown");
    if (!modalShown) {
      setGreet(true);
      localStorage.setItem("greetShown", "true");
    }
  }, []);

  if (!isClient) return null;

  return (
    <>
      {/* Greet Modal - Shows once on first load */}
      {greet && (
        <div className="fixed inset-0 bg-black/70 flex items-center justify-center z-50 p-4">
          <div className="bg-gradient-to-b from-gray-900 to-gray-800 rounded-lg shadow-2xl w-full max-w-md p-6 border border-blue-500/20">
            <div className="flex justify-between items-center mb-4">
              <h2 className="text-2xl font-bold text-white">مرحباً بك في استكشاف الكون!</h2>
              <button
                className="text-gray-400 hover:text-white text-2xl transition"
                onClick={() => setGreet(false)}
              >
                ✕
              </button>
            </div>
            <p className="text-gray-200 mb-4">
              استعد لرحلة رائعة عبر أعماق الكون واستكشف أسرار الفضاء الشاسع
            </p>
            <button
              onClick={() => setGreet(false)}
              className="w-full px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 transition font-semibold"
            >
              حسناً
            </button>
          </div>
        </div>
      )}

      {/* Main Page */}
      <div className="bg-[url(../../public/universe.jpg)] bg-cover bg-center h-screen flex items-center justify-center relative">
        {/* Overlay */}
        <div className="absolute inset-0 bg-black/30"></div>

        {/* Button */}
        <button
          className="relative z-10 bg-gradient-to-r from-blue-600 to-blue-800 hover:from-blue-700 hover:to-blue-900 rounded-full text-white px-8 py-4 font-semibold text-lg shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:scale-105"
          onClick={() => setOpenModal(true)}
        >
          🌌 استكشف الكون
        </button>

        {/* Main Modal */}
        {openModal && (
          <div className="fixed inset-0 bg-black/60 flex items-center justify-center z-50 p-4">
            <div className="bg-gradient-to-b from-gray-900 to-gray-800 rounded-lg shadow-2xl w-full max-w-2xl max-h-96 overflow-hidden border border-blue-500/20">
              {/* Header */}
              <div className="px-6 py-4 border-b border-blue-500/20 flex justify-between items-center bg-gray-800/50">
                <h2 className="text-2xl font-bold text-white">🌍 ماهو الكون</h2>
                <button
                  className="text-gray-400 hover:text-white text-2xl transition"
                  onClick={() => setOpenModal(false)}
                >
                  ✕
                </button>
              </div>

              {/* Body */}
              <div className="px-6 py-6 space-y-4 overflow-y-auto max-h-80">
                <p className="text-gray-200 leading-relaxed">
                  الكون هو الفضاء الممتد الذي يحتوي على كل المادة والطاقة، بما في ذلك الكواكب والنجوم والمجرات
                </p>
                <p className="text-gray-200 leading-relaxed">
                  الكون شاسع بما يفوق التصور، فالشمس والأرض معا ما هما إلا جزء متناهي الصغر منه
                </p>
                <p className="text-gray-200 leading-relaxed">
                  وحدة بناء الكون هي
                  <span className="text-blue-400 font-semibold mx-2">المجرة</span>
                  <br />
                  ويحتوي الكون على 100 ألف مليون مجرة تتجمع معا مكونة
                  <span className="text-blue-400 font-semibold mx-2">عناقيد المجرات</span>
                </p>

                {/* Image */}
                <div className="rounded-lg overflow-hidden mt-4">
                  <Image
                    src="/Galaxyclusters.jpeg"
                    alt="مجموعة مجرات"
                    width={600}
                    height={360}
                    className="w-full h-auto object-cover"
                  />
                </div>

                {/* CTA Link */}
                <Link
                  href="/galaxy_clusters"
                  className="inline-block w-full text-center px-4 py-3 bg-blue-600 text-white rounded-md hover:bg-blue-700 transition font-semibold mt-4"
                >
                  📺 اضغط هنا لرؤية عناقيد المجرات
                </Link>
              </div>
            </div>
          </div>
        )}
      </div>
    </>
  );
}