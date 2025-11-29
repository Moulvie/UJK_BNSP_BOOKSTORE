export default function Testimonial() {
  return (
    <section className="bg-gradient-to-b from-white to-gray-50 dark:from-gray-900 dark:to-gray-800 py-16 lg:py-24">
      <div className="max-w-screen-xl px-4 mx-auto text-center lg:px-6">
        <figure className="max-w-3xl mx-auto">
          <div className="mb-8">
            <svg
              className="h-16 w-16 mx-auto text-gray-600 dark:text-gray-400"
              viewBox="0 0 24 27"
              fill="currentColor"
            >
              <path
                d="M14.017 18L14.017 10.609C14.017 4.905 17.748 1.039 23 0L23.995 2.151C21.563 3.068 20 5.789 20 8H24V18H14.017ZM0 18V10.609C0 4.905 3.748 1.038 9 0L9.996 2.151C7.563 3.068 6 5.789 6 8H9.983L9.983 18L0 18Z"
              />
            </svg>
          </div>
          <blockquote>
            <p className="text-3xl lg:text-4xl font-bold text-gray-900 dark:text-white leading-relaxed">
              Temukan Cerita yang Menginspirasi{" "}
              <span className="text-gray-800 dark:text-gray-200">
                Di dalam Buku
              </span>
            </p>
          </blockquote>
          <figcaption className="flex flex-col items-center mt-8 space-y-2">
            <div className="flex items-center space-x-4">
              <div className="h-12 w-12 rounded-full bg-gray-700 dark:bg-gray-600 flex items-center justify-center text-white font-bold text-lg">
                RM
              </div>
              <div className="text-left">
                <div className="font-semibold text-gray-900 dark:text-white text-lg">
                  Rizky Maulana
                </div>
                <div className="text-sm text-gray-600 dark:text-gray-400">
                  Full Stack Developer
                </div>
              </div>
            </div>
          </figcaption>
        </figure>
      </div>
    </section>
  );
}
