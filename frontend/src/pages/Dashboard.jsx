import { useEffect, useState } from 'react';
import Navbar from '../components/Navbar';
import api from '../services/api';
import '../styles/Dashboard.css';

function Dashboard() {
  const [barang, setBarang] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function getBarang() {
      try {
        const response = await api.get('/barang');
        setBarang(response.data);
      } catch (error) {
        console.error('Gagal mengambil data barang:', error);
      } finally {
        setLoading(false);
      }
    }

    getBarang();
  }, []);

  const totalBarang = barang.length;

  const totalStok = barang.reduce((total, item) => {
    return total + item.stok;
  }, 0);

  const totalNilai = barang.reduce((total, item) => {
    return total + item.stok * item.harga;
  }, 0);

  return (
    <div>
      <Navbar />

      <main className="dashboard-container">
        <h1 className="dashboard-title">Dashboard GudangKu</h1>

        <p className="dashboard-description">
          Selamat datang di aplikasi manajemen pergudangan.
          Berikut ringkasan data gudang saat ini.
        </p>

        <div className="dashboard-cards">
          <div className="dashboard-card">
            <h3>Total Jenis Barang</h3>
            <p>{loading ? '...' : totalBarang}</p>
          </div>

          <div className="dashboard-card">
            <h3>Total Stok Barang</h3>
            <p>{loading ? '...' : totalStok}</p>
          </div>

          <div className="dashboard-card">
            <h3>Nilai Persediaan</h3>
            <p className="dashboard-value">
              {loading
                ? '...'
                : `Rp ${totalNilai.toLocaleString('id-ID')}`}
            </p>
          </div>
        </div>

        <div className="dashboard-info">
          <h2>Informasi GudangKu</h2>
          <p>
            GudangKu merupakan aplikasi sederhana untuk membantu
            mengelola data barang di gudang, mulai dari menambahkan,
            melihat, mengubah, hingga menghapus data barang.
          </p>
        </div>
      </main>
    </div>
  );
}

export default Dashboard;
