import { useEffect, useState } from "react";
import { getBooks } from "../../../_services/books";
import { createTransaction } from "../../../_services/transactions";
import { useNavigate } from "react-router-dom";

// Komponen untuk menampilkan gambar dengan error handling
// image_url dari backend sudah lengkap, langsung digunakan
const BookImage = ({ imageUrl, title }) => {
  const [imageError, setImageError] = useState(false);

  if (!imageUrl || imageError) {
    return (
      <div className="w-full h-full flex flex-col items-center justify-center bg-gray-200 dark:bg-gray-700">
        <svg className="w-24 h-24 text-gray-400 mb-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
        </svg>
        <p className="text-xs text-gray-500 dark:text-gray-400 text-center px-2 line-clamp-2">
          {title || 'Tidak ada gambar'}
        </p>
      </div>
    );
  }

  return (
    <img
      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
      src={imageUrl}
      alt={title || 'Cover Buku'}
      onError={() => setImageError(true)}
      loading="lazy"
    />
  );
};

export default function Books() {
  const [books, setBooks] = useState([]);
  const [quantities, setQuantities] = useState(Array(books.length).fill(1));
  const token = localStorage.getItem("token");
  const navigate = useNavigate();

  const handleSubmit = async (i, id, e) => {
    e.preventDefault();

    if (!token) {
      navigate("/login");
      alert("Must login");
      return;
    }

    const fetchData = async () => {
      const [booksData] = await Promise.all([getBooks()]);

      setBooks(booksData);
    };

    try {
      const payload = {
        book_id: id,
        quantity: quantities[i],
      };

      await createTransaction(payload);
      alert("Pembelian berhasil");
      fetchData();
    } catch (error) {
      console.log(error);
    }
  };

  const handleQuantityChange = (i, e) => {
    const newQuantities = [...quantities];
    newQuantities[i] = Number(e.target.value);
    setQuantities(newQuantities);
  };

  useEffect(() => {
    const fetchData = async () => {
      const [booksData] = await Promise.all([getBooks()]);

      setBooks(booksData);
    };

    fetchData();
  }, []);

  return (
    <section className="bg-gradient-to-b from-gray-50 to-white dark:from-gray-900 dark:to-gray-800 py-12 min-h-screen">
      <div className="mx-auto max-w-screen-xl px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mb-8 text-center">
          <h1 className="text-4xl font-bold text-gray-900 dark:text-white mb-2">
            Koleksi Buku
          </h1>
          <p className="text-lg text-gray-600 dark:text-gray-400">
            Temukan buku impian Anda dari koleksi terbaik kami
          </p>
        </div>

        {/* Books Grid */}
        {books.length > 0 ? (
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {books.map((book, i) => (
              <div
                key={book.id}
                className="group relative bg-white dark:bg-gray-800 rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2 overflow-hidden border border-gray-200 dark:border-gray-700"
              >
                {/* Image Container */}
                <div className="relative h-64 w-full overflow-hidden bg-gradient-to-br from-gray-100 to-gray-200 dark:from-gray-700 dark:to-gray-900">
                  <BookImage imageUrl={book.image_url} title={book.title} />
                  {/* Stock Badge */}
                  <div className="absolute top-3 right-3">
                    <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${
                      book.stock > 10 
                        ? 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200' 
                        : book.stock > 0 
                        ? 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200'
                        : 'bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200'
                    }`}>
                      {book.stock > 0 ? `${book.stock} tersedia` : 'Habis'}
                    </span>
                  </div>
                </div>

                {/* Content */}
                <div className="p-6">
                  <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-3 line-clamp-2 group-hover:text-gray-800 dark:group-hover:text-gray-100 transition-colors">
                    {book.title}
                  </h3>

                  <div className="flex items-center gap-4 mb-4 text-sm text-gray-600 dark:text-gray-400">
                    <div className="flex items-center gap-1">
                      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                      </svg>
                      <span>Stok: {book.stock}</span>
                    </div>
                  </div>

                  <form
                    onSubmit={(e) => handleSubmit(i, book.id, e)}
                    className="space-y-4"
                  >
                    <div>
                      <label htmlFor={`quantity-${book.id}`} className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                        Jumlah
                      </label>
                      <input
                        name="quantity"
                        id={`quantity-${book.id}`}
                        type="number"
                        placeholder="1"
                        min={1}
                        max={book.stock}
                        value={quantities[i] || 1}
                        onChange={(e) => handleQuantityChange(i, e)}
                        className="block w-full px-3 py-2 border border-gray-300 rounded-lg shadow-sm focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 dark:bg-gray-700 dark:border-gray-600 dark:text-white dark:placeholder-gray-400 transition-colors"
                      />
                    </div>

                    <div className="flex items-center justify-between pt-4 border-t border-gray-200 dark:border-gray-700">
                      <div>
                        <p className="text-xs text-gray-600 dark:text-gray-400 mb-1">Harga</p>
                        <p className="text-2xl font-bold text-gray-800 dark:text-gray-100">
                          Rp{book.price?.toLocaleString('id-ID')}
                        </p>
                      </div>

                      <button
                        type="submit"
                        disabled={book.stock === 0}
                        className="inline-flex items-center px-5 py-2.5 text-sm font-medium text-white bg-gray-800 hover:bg-gray-900 dark:bg-gray-700 dark:hover:bg-gray-600 rounded-lg focus:ring-4 focus:ring-gray-300 dark:focus:ring-gray-600 shadow-lg disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-200 transform hover:scale-105"
                      >
                        <svg
                          className="mr-2 h-5 w-5"
                          fill="none"
                          stroke="currentColor"
                          viewBox="0 0 24 24"
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth={2}
                            d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z"
                          />
                        </svg>
                        {book.stock > 0 ? 'Tambah ke Keranjang' : 'Stok Habis'}
                      </button>
                    </div>
                  </form>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="text-center py-20">
            <svg className="mx-auto h-24 w-24 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
            </svg>
            <h3 className="mt-4 text-lg font-medium text-gray-900 dark:text-white">Tidak ada buku ditemukan</h3>
            <p className="mt-2 text-sm text-gray-500 dark:text-gray-400">
              Coba lagi nanti atau hubungi administrator
            </p>
          </div>
        )}
      </div>
    </section>
  );
}