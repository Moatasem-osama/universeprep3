"use client";

import Image from "next/image";
import Link from "next/link";

export default function Galaxies() {
  const galaxies = [
    {
      id: 1,
      name: "مجرة درب التبانة",
      description: "مجرتنا التي تحتوي على مليارات النجوم",
      image: "/milkyway.jpg",
      href: "/milkyway",
    },
    {
      id: 2,
      name: "مجرة أندروميدا",
      description: "أقرب مجرة حلزونية إلى مجرتنا",
      image: "/galaxy1.jpeg",
      href: "#",
    },
    {
      id: 3,
      name: "مجرة المثلث",
      description: "ثالث أكبر مجرة في المجموعة المحلية",
      image: "/glaxy2.jpg",
      href: "#",
    },
  ];

  return (
    <main dir="rtl" className="min-h-screen bg-gradient-to-b from-gray-900 to-gray-800 p-6">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <section className="text-center mb-12">
          <h1 className="text-4xl sm:text-5xl font-extrabold text-white mb-3">
            المجرات
          </h1>
          <p className="text-gray-300 text-lg">
            تتخذ كل مجرة شكلا مميزا لاختلاف تناسق وترتيب مجموعات النجوم بكل منها
          </p>
        </section>

        {/* Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {galaxies.map((galaxy) => (
            <div
              key={galaxy.id}
              className="bg-white/5 backdrop-blur-md rounded-lg overflow-hidden shadow-lg hover:shadow-2xl hover:scale-105 transition-all duration-300 border border-white/10"
            >
              {/* Image */}
              <div className="relative h-64 overflow-hidden">
                <Image
                  src={galaxy.image}
                  alt={galaxy.name}
                  width={600}
                  height={360}
                  className="w-full h-full object-cover hover:scale-110 transition-transform duration-300"
                />
              </div>

              {/* Content */}
              <div className="p-5">
                <h3 className="text-xl font-semibold text-white mb-2">
                  {galaxy.name}
                </h3>
                <p className="text-gray-300 text-sm mb-4">
                  {galaxy.description}
                </p>

                <Link
                  href={galaxy.href}
                  className="inline-block w-full text-center px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 transition font-medium"
                >
                  اعرف المزيد
                </Link>
              </div>
            </div>
          ))}
        </div>

        {/* Back Button */}
        <div className="mt-12 text-center">
          <Link
            href="/galaxy_clusters"
            className="inline-block px-6 py-3 bg-transparent text-white border-2 border-blue-600 rounded-md hover:bg-blue-600 transition font-medium"
          >
            العودة إلى عناقيد المجرات
          </Link>
        </div>
      </div>
    </main>
  );
}