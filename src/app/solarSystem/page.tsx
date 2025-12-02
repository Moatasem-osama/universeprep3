import Image from 'next/image'
import Link from 'next/link'

export default function solarSystem() {
  return (
      <main className="min-h-screen bg-gradient-to-b from-gray-900 to-gray-800 p-6">
          <div className="mx-auto max-w-4xl">
         
            <section className="relative rounded-lg overflow-hidden shadow-lg">
              <Image
                src="/solar.jpeg"
                alt="صورة للنظام الشمسي"
                width={1200}
                height={600}
                className="w-full object-cover h-64 sm:h-96 hover:scale-105 transition-transform duration-300"
              />
             
            </section>
    <h2>انتظرو قريبا</h2>
          </div>
        </main>
  )
}
