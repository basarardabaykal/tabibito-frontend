import { Button } from "pixel-retroui";
import { Outlet, useNavigate } from "react-router-dom";
import github from "../assets/github.svg";
import kasane from "../assets/kasane.gif";
import kaworu from "../assets/kaworu.gif";
import len from "../assets/len.gif";
import miku from "../assets/miku.gif";
import { useAuth } from "../context/AuthContext";

function Layout() {
  const authContext = useAuth();
  const navigate = useNavigate();

  const handleLoginButtonClick = () => {
    navigate("/login");
  };

  const handleLogoutButtonClick = () => {
    authContext?.logout();
  };

  return (
    <div className="h-screen flex flex-col w-full bg-[#f5dfe4] bg-[repeating-linear-gradient(transparent,transparent_31px,#b8c5d6_31px,#b8c5d6_32px)]">
      <div id="gifs">
        <div className="fixed top-1/3 left-10 w-48">
          <img src={kaworu} alt="best boy" className="rounded-sm" />
        </div>
        <div className="fixed top-2/3 left-10 w-48">
          <img src={kasane} alt="kasane" className="rounded-sm" />
        </div>
        <div className="fixed top-1/3 right-10 w-48">
          <img src={miku} alt="miku" className="rounded-sm" />
        </div>
        <div className="fixed top-2/3 right-10 w-48">
          <img src={len} alt="len" className="rounded-sm" />
        </div>
      </div>
      <div className="fixed top-1/10 left-20">
        {authContext?.isAuthenticated ? (
          <Button onClick={handleLogoutButtonClick}>Logout</Button>
        ) : (
          <Button onClick={handleLoginButtonClick}>Login</Button>
        )}
      </div>
      <a
        href="https://github.com/basarardabaykal/tabibito-backend"
        target="_blank"
        className="fixed top-1/10 right-28 "
      >
        <img src={github} alt="" className="w-12" />
      </a>
      <main className="flex-1 overflow-y-auto mx-auto w-3/5 bg-white scrollbar-none rounded-xl mt-16">
        <Outlet />
      </main>
    </div>
  );
}

export default Layout;
