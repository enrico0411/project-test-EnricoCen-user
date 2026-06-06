import Card from "./Card";
import { useState } from "react";

import berita1 from "../assets/berita1.jpg";
import berita2 from "../assets/berita2.webp";

export default function PostList() {
  const dummyPosts = [
    { id: 1, title: "Teknologi AI Mengubah Dunia Pendidikan", date: "2026-06-01", image: berita2, category: "Teknologi", excerpt: "AI kini digunakan untuk personalisasi pembelajaran di sekolah dan universitas..." },
    { id: 2, title: "Tren Influencer Marketing di 2026", date: "2026-05-28", image: berita1, category: "Marketing", excerpt: "Strategi influencer semakin matang dengan segmentasi audiens yang lebih spesifik..." },
    { id: 3, title: "Startup Lokal Menembus Pasar Global", date: "2026-05-20", image: berita2, category: "Bisnis", excerpt: "Banyak startup Indonesia kini berhasil ekspansi ke Asia Tenggara..." },
    { id: 4, title: "Perkembangan Smart City di Jakarta", date: "2026-05-15", image: berita1, category: "Urban", excerpt: "Konsep smart city semakin nyata dengan integrasi IoT dan big data..." },
    { id: 5, title: "E-commerce dan UMKM di Era Digital", date: "2026-05-10", image: berita2, category: "Ekonomi", excerpt: "UMKM semakin terdorong untuk go digital melalui platform e-commerce..." },
    { id: 6, title: "Perkembangan Teknologi Blockchain di Industri", date: "2026-05-05", image: berita1, category: "Teknologi", excerpt: "Blockchain mulai diterapkan di berbagai sektor untuk transparansi dan keamanan..." },
    { id: 7, title: "Tren Pariwisata Digital di Indonesia", date: "2026-05-02", image: berita2, category: "Pariwisata", excerpt: "Digitalisasi pariwisata mempermudah wisatawan dalam merencanakan perjalanan..." },
    { id: 8, title: "Inovasi Energi Terbarukan untuk Masa Depan", date: "2026-04-28", image: berita1, category: "Lingkungan", excerpt: "Energi terbarukan semakin menjadi fokus utama dalam pembangunan berkelanjutan..." }
  ];

  const [page, setPage] = useState(1);
  const [size, setSize] = useState(10);
  const [sort, setSort] = useState("-published_at");

  const sortedPosts = [...dummyPosts].sort((a, b) =>
    sort === "-published_at"
      ? new Date(b.date) - new Date(a.date)
      : new Date(a.date) - new Date(b.date)
  );

  const totalItems = sortedPosts.length;
  const totalPages = Math.ceil(totalItems / size);
  const startIndex = (page - 1) * size + 1;
  const endIndex = Math.min(page * size, totalItems);
  const showingPosts = sortedPosts.slice(startIndex - 1, endIndex);

  return (
    <div className="post-list">
      {/* Top bar: info kiri, controls kanan */}
      <div className="top-bar">
        <div className="showing-info">
          Showing {startIndex} – {endIndex} of {totalItems}
        </div>
        <div className="controls">
          <label>
            Show per page:
            <select value={size} onChange={e => { setSize(Number(e.target.value)); setPage(1); }}>
              <option value="10">10</option>
              <option value="20">20</option>
              <option value="50">50</option>
            </select>
          </label>
          <label>
            Sort by:
            <select value={sort} onChange={e => { setSort(e.target.value); setPage(1); }}>
              <option value="-published_at">Newest</option>
              <option value="published_at">Oldest</option>
            </select>
          </label>
        </div>
      </div>

      <div className="grid">
        {showingPosts.map(post => (
          <Card key={post.id} post={{
            title: post.title,
            date: new Date(post.date).toLocaleDateString("id-ID", { day: "numeric", month: "long", year: "numeric" }),
            image: post.image,
            category: post.category,
            excerpt: post.excerpt
          }} />
        ))}
      </div>

      <div className="pagination">
        <button disabled={page === 1} onClick={() => setPage(1)}>
          «
        </button>

        <button disabled={page === 1} onClick={() => setPage(page - 1)}>
          ‹
        </button>

        {Array.from({ length: totalPages }, (_, i) => i + 1)
          .slice(0, 5)
          .map(num => (
            <button
              key={num}
              className={page === num ? "active" : ""}
              onClick={() => setPage(num)}
            >
              {num}
            </button>
          ))}

        <button disabled={page === totalPages} onClick={() => setPage(page + 1)}>
          ›
        </button>

        <button disabled={page === totalPages} onClick={() => setPage(totalPages)}>
          »
        </button>
      </div>

    </div>
  );
}
