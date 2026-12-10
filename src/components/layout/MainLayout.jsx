
import Navbar from "./Navbar";
import Footer from "./Footer";

const MainLayout = ({
  children,
  wishlistCount,
  cartCount,
}) => {
  return (
    <div className="min-h-screen w-full m-0 p-0">
      <Navbar
        wishlistCount={wishlistCount}
        cartCount={cartCount}
      />

      <main
        className="m-0 min-h-screen w-full p-0"
        style={{
          boxSizing: "border-box",
          backgroundColor: "var(--bg-app)",
          color: "var(--text-primary)",
        }}
      >
        {children}
      </main>

      <Footer />
    </div>
  );
};

export default MainLayout;
