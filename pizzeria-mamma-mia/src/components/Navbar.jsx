const Navbar = () => {
  const total = 25000;
  const token = false;

  return (
    <nav className="navbar navbar-expand-lg navbar-dark bg-dark text-white">
      <div className="container">
        <a className="navbar-brand" href="#">Pizzería Mamma Mia!</a>
        <div className="d-flex gap-2">
          <button className="btn btn-outline-info text-white">🍕 Home</button>
          
          {token ? (
            <>
              <button className="btn btn-outline-info text-white">🔓 Profile</button>
              <button className="btn btn-outline-info text-white">🔒 Logout</button>
            </>
          ) : (
            <>
              <button className="btn btn-outline-info text-white">🔐 Login</button>
              <button className="btn btn-outline-info text-white">🔐 Register</button>
            </>
          )}
        </div>
        <div className="ms-auto">
          <button className="btn btn-outline-primary text-info">
            🛒 Total: ${total.toLocaleString('es-CL')}
          </button>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;