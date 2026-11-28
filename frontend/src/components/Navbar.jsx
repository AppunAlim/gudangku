import { Link, useNavigate } from 'react-router-dom';

function Navbar() {
  const navigate = useNavigate();

  function handleLogout() {
    localStorage.removeItem('accessToken');
    navigate('/login');
  }

  return (
    <aside className="sidebar">
      <h2>GudangKu</h2>

      <p className="sidebar-label">MENU UTAMA</p>

      <nav>
        <Link to="/dashboard">Dashboard</Link>
        <Link to="/barang">Data Barang</Link>
      </nav>

      <button
        onClick={handleLogout}
        className="logout-button"
      >
        Logout
      </button>
    </aside>
  );
}

export default Navbar;
