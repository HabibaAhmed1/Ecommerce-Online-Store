

import Navbar from "./Navbar";
import Footer from "./Footer";

const MainLayout = ({ children, wishlistCount }) => {
  return (
    <div className="min-h-screen w-full">
      <Navbar wishlistCount={wishlistCount} />

      <main
        style={{
          boxSizing: "border-box",
          minHeight: "100vh",
          width: "100%",
          backgroundColor: "var(--bg-app)",
          color: "var(--text-primary)",
          padding: "24px",
        }}
      >
        {children}
      </main>

      <Footer />
    </div>
  );
};

export default MainLayout;
