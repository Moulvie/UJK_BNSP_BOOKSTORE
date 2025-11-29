import { Link } from "react-router-dom";

export default function Hero() {
  return (
    <section className="relative bg-gradient-to-br from-gray-50 via-white to-gray-100 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900 overflow-hidden">
      {/* Decorative Background Elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute -top-40 -right-40 w-80 h-80 bg-gray-200 rounded-full mix-blend-multiply filter blur-xl opacity-30 animate-blob"></div>
        <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-gray-300 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-blob animation-delay-2000"></div>
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-80 h-80 bg-gray-200 rounded-full mix-blend-multiply filter blur-xl opacity-25 animate-blob animation-delay-4000"></div>
      </div>

      <div className="relative py-16 px-4 mx-auto max-w-screen-xl text-center lg:py-24 lg:px-12">
        {/* Badge */}
        <div className="inline-flex items-center justify-center mb-8">
          <span className="inline-flex items-center px-4 py-2 text-sm font-semibold text-gray-800 bg-gray-100 rounded-full dark:bg-gray-800 dark:text-gray-200 border border-gray-200 dark:border-gray-700">
            <span className="flex h-2 w-2 mr-2">
              <span className="animate-ping absolute inline-flex h-2 w-2 rounded-full bg-gray-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-gray-600"></span>
            </span>
            New: Temukan Buku yang Ingin Kamu Cari!
            <svg className="ml-2 w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
              <path fillRule="evenodd" d="M7.293 14.707a1 1 0 010-1.414L10.586 10 7.293 6.707a1 1 0 011.414-1.414l4 4a1 1 0 010 1.414l-4 4a1 1 0 01-1.414 0z" clipRule="evenodd" />
            </svg>
          </span>
        </div>

        {/* Main Heading */}
        <h1 className="mb-6 text-4xl font-extrabold tracking-tight leading-tight text-gray-900 md:text-5xl lg:text-6xl dark:text-white">
          <span className="block">Buku Adalah</span>
          <span className="block text-gray-800 dark:text-gray-100">
            Jendela Dunia
          </span>
        </h1>

        {/* Description */}
        <p className="mb-10 text-lg font-normal text-gray-700 lg:text-xl sm:px-16 xl:px-48 dark:text-gray-300 max-w-3xl mx-auto leading-relaxed">
          Dari buku pelajaran, referensi ilmiah, hingga e-book kampus — semua tersedia dalam satu tempat. Belanja mudah, cepat, dan terpercaya.
        </p>

        {/* CTA Buttons */}
        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-12">
          <Link
            to="/books"
            className="inline-flex items-center justify-center px-8 py-3 text-base font-medium text-white bg-gray-800 hover:bg-gray-900 dark:bg-gray-700 dark:hover:bg-gray-600 rounded-lg focus:ring-4 focus:ring-gray-300 dark:focus:ring-gray-600 shadow-lg transition-all duration-200 transform hover:scale-105"
          >
            Jelajahi Buku
            <svg className="ml-2 w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
            </svg>
          </Link>
          <Link
            to="/register"
            className="inline-flex items-center justify-center px-8 py-3 text-base font-medium text-gray-800 bg-white border-2 border-gray-300 rounded-lg hover:bg-gray-50 focus:ring-4 focus:ring-gray-200 dark:bg-gray-800 dark:text-gray-100 dark:border-gray-600 dark:hover:bg-gray-700 dark:focus:ring-gray-700 transition-all duration-200"
          >
            Daftar Sekarang
          </Link>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-8 max-w-3xl mx-auto mt-16">
          <div className="text-center">
            <div className="text-3xl font-bold text-gray-800 dark:text-gray-100 mb-2">1000+</div>
            <div className="text-sm text-gray-700 dark:text-gray-300">Buku Tersedia</div>
          </div>
          <div className="text-center">
            <div className="text-3xl font-bold text-gray-800 dark:text-gray-100 mb-2">500+</div>
            <div className="text-sm text-gray-700 dark:text-gray-300">Pelanggan Aktif</div>
          </div>
          <div className="text-center">
            <div className="text-3xl font-bold text-gray-800 dark:text-gray-100 mb-2">4.8★</div>
            <div className="text-sm text-gray-700 dark:text-gray-300">Rating Rata-rata</div>
          </div>
        </div>
      </div>

      <style>{`
        @keyframes blob {
          0% { transform: translate(0px, 0px) scale(1); }
          33% { transform: translate(30px, -50px) scale(1.1); }
          66% { transform: translate(-20px, 20px) scale(0.9); }
          100% { transform: translate(0px, 0px) scale(1); }
        }
        .animate-blob {
          animation: blob 7s infinite;
        }
        .animation-delay-2000 {
          animation-delay: 2s;
        }
        .animation-delay-4000 {
          animation-delay: 4s;
        }
      `}</style>
    </section>
  );
}