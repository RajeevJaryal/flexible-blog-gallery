const NavBar = ({ count }) => {
  return (
    <nav className="navbar navbar-dark bg-primary px-4 py-3">
      <h1 className="navbar-brand fw-bold text-light m-0">Your Blog</h1>

      <span className="badge bg-light text-primary fs-5">
        Total Blogs: {count}
      </span>
    </nav>
  );
};

export default NavBar;
