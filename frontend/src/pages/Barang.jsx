import { useEffect, useState } from 'react';
import api from '../services/api';
import Navbar from '../components/Navbar';
import '../styles/Dashboard.css';

function Barang() {
  const [barang, setBarang] = useState([]);
  const [nama, setNama] = useState('');
  const [kategori, setKategori] = useState('');
  const [stok, setStok] = useState('');
  const [harga, setHarga] = useState('');
  const [editingId, setEditingId] = useState(null);

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  const [deskripsi, setDeskripsi] = useState('');
  const [aiLoading, setAiLoading] = useState(false);

  async function getBarang() {
    try {
      setLoading(true);
      const response = await api.get('/barang');
      setBarang(response.data);
      setError('');
    } catch (error) {
      setError('Gagal mengambil data barang.');
    } finally {
      setLoading(false);
    }
  }

  function resetForm() {
    setNama('');
    setKategori('');
    setStok('');
    setHarga('');
    setEditingId(null);
  }

  function handleEdit(item) {
    setEditingId(item.id);
    setNama(item.nama);
    setKategori(item.kategori);
    setStok(item.stok);
    setHarga(item.harga);
    setSuccess('');
    setError('');
  }

  async function handleParseAI() {
    setError('');
    setSuccess('');

    if (!deskripsi.trim()) {
      setError('Masukkan deskripsi barang terlebih dahulu');
      return;
    }

    try {
      setAiLoading(true);

      const response = await api.post('/ai/parse-barang', {
        text: deskripsi,
      });

      setNama(response.data.nama);
      setKategori(response.data.kategori);
      setStok(String(response.data.stok));
      setHarga(String(response.data.harga));

      setSuccess(
        'Data barang berhasil dibuat oleh AI. Periksa kembali sebelum menyimpan'
      );
    } catch (error) {
      setError('Gagal memproses deskripsi dengan AI');
    } finally {
      setAiLoading(false);
    }
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setError('');
    setSuccess('');

    const data = {
      nama,
      kategori,
      stok: Number(stok),
      harga: Number(harga),
    };

    try {
      if (editingId !== null) {
        await api.patch(`/barang/${editingId}`, data);
        setSuccess('Barang berhasil diperbarui!');
      } else {
        await api.post('/barang', data);
        setSuccess('Barang berhasil ditambahkan!');
      }

      resetForm();
      await getBarang();
    } catch (error) {
      setError('Gagal menyimpan data barang.');
    }
  }

  async function handleHapus(id) {
    const konfirmasi = window.confirm(
      'Apakah kamu yakin ingin menghapus barang ini?'
    );

    if (!konfirmasi) return;

    try {
      await api.delete(`/barang/${id}`);
      setSuccess('Barang berhasil dihapus!');
      setError('');

      if (editingId === id) {
        resetForm();
      }

      await getBarang();
    } catch (error) {
      setError('Gagal menghapus barang.');
      setSuccess('');
    }
  }

  useEffect(() => {
    getBarang();
  }, []);

  return (
    <div>
      <Navbar />

      <main className="dashboard-container">
        <h1 className="dashboard-title">Data Barang</h1>

        <p className="dashboard-description">
          Kelola seluruh barang yang tersedia di gudang GudangKu.
        </p>

        <div className="form-card">
          <h2>
            {editingId !== null ? 'Edit Barang' : 'Tambah Barang Baru'}
          </h2>

          <p className="form-description">
            Isi informasi barang di bawah ini.
          </p>

          <form onSubmit={handleSubmit}>
            <div className="input-group">
              <label>Deskripsi Barang (AI)</label>
              <textarea
                value={deskripsi}
                onChange={(e) => setDeskripsi(e.target.value)}
                placeholder="Contoh: Mouse wireless Logitech warna hitam, kategori elektronik, stok 15 unit, harga 150000 rupiah"
                rows="4"
                disabled={aiLoading}
              />
              <button
                type="button"
                className="primary-button"
                onClick={handleParseAI}
                disabled={aiLoading}
              >
                {aiLoading ? 'Memproses AI...' : 'Buat Data dengan AI'}
              </button>
            </div>
            <div className="form-grid">
              <div className="input-group">
                <label>Nama Barang</label>
                <input
                  type="text"
                  value={nama}
                  onChange={(e) => setNama(e.target.value)}
                  placeholder="Contoh: Mouse Wireless"
                  required
                />
              </div>

              <div className="input-group">
                <label>Kategori</label>
                <input
                  type="text"
                  value={kategori}
                  onChange={(e) => setKategori(e.target.value)}
                  placeholder="Contoh: Elektronik"
                  required
                />
              </div>

              <div className="input-group">
                <label>Stok</label>
                <input
                  type="number"
                  min="0"
                  value={stok}
                  onChange={(e) => setStok(e.target.value)}
                  placeholder="Jumlah stok"
                  required
                />
              </div>

              <div className="input-group">
                <label>Harga (Rp)</label>
                <input
                  type="number"
                  min="0"
                  value={harga}
                  onChange={(e) => setHarga(e.target.value)}
                  placeholder="Harga barang"
                  required
                />
              </div>
            </div>

            <div className="form-actions">
              <button type="submit" className="primary-button">
                {editingId !== null ? 'Simpan Perubahan' : '+ Tambah Barang'}
              </button>

              {editingId !== null && (
                <button
                  type="button"
                  onClick={resetForm}
                  className="secondary-button"
                >
                  Batal
                </button>
              )}
            </div>
          </form>
        </div>

        {success && <p className="success-message">{success}</p>}
        {error && <p className="error-message">{error}</p>}

        <div className="table-section">
          <div className="table-heading">
            <div>
              <h2>Daftar Barang</h2>
              <p>Data inventaris yang tersimpan di database.</p>
            </div>

            <span className="total-badge">
              {barang.length} Barang
            </span>
          </div>

          {loading ? (
            <p>Memuat data barang...</p>
          ) : (
            <div className="table-container">
              <table>
                <thead>
                  <tr>
                    <th>ID</th>
                    <th>Nama Barang</th>
                    <th>Kategori</th>
                    <th>Stok</th>
                    <th>Harga</th>
                    <th>Aksi</th>
                  </tr>
                </thead>

                <tbody>
                  {barang.length > 0 ? (
                    barang.map((item) => (
                      <tr key={item.id}>
                        <td>{item.id}</td>
                        <td><strong>{item.nama}</strong></td>
                        <td>{item.kategori}</td>
                        <td>{item.stok}</td>
                        <td>
                          Rp {item.harga.toLocaleString('id-ID')}
                        </td>
                        <td>
                          <div className="action-buttons">
                            <button
                              type="button"
                              className="edit-button"
                              onClick={() => handleEdit(item)}
                            >
                              Edit
                            </button>

                            <button
                              type="button"
                              className="delete-button"
                              onClick={() => handleHapus(item.id)}
                            >
                              Hapus
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))
                  ) : (
                    <tr>
                      <td colSpan="6" className="empty-data">
                        Belum ada data barang.
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </main>
    </div>
  );
}

export default Barang;
