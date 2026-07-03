import { NavProvider, useNav } from "./router";
import { BrowserRouter, Navigate, Route, Routes, useLocation, useParams, useSearchParams } from "react-router";
import type { ReactNode } from "react";
import { useEffect } from "react";
import { TopNav } from "./components/layout/TopNav";
import { CategoryNav } from "./components/layout/CategoryNav";
import { Footer } from "./components/layout/Footer";
import { Home } from "./pages/Home";
import { CategoryPage } from "./pages/CategoryPage";
import { ListingDetail } from "./pages/ListingDetail";
import { Sell } from "./pages/Sell";
import { Auth } from "./pages/Auth";
import { Profile } from "./pages/Profile";
import { Saved } from "./pages/Saved";
import { Messages } from "./pages/Messages";
import { Dashboard } from "./pages/Dashboard";
import { About } from "./pages/About";
import { Contact } from "./pages/Contact";
import { SavedListingsProvider } from "./saved-listings";
import { MarketplaceProvider } from "./marketplace-state";
import { Admin } from "./pages/Admin";
import { currentUser } from "./data/listings";
import { ThemeProvider } from "./theme";

function Shell() {
  const { route } = useNav();
  const hideChrome = route.name === "auth";
  return (
    <div className="min-h-screen bg-background text-foreground">
      <TopNav />
      {!hideChrome && <CategoryNav />}
      <main>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/cars" element={<CategoryPage category="cars" />} />
          <Route path="/parts" element={<CategoryPage category="parts" />} />
          <Route path="/watches" element={<CategoryPage category="watches" />} />
          <Route path="/cool-stuff" element={<CategoryPage category="cool-stuff" />} />
          <Route path="/listing/:id" element={<ListingRoute />} />
          <Route path="/saved" element={<ProtectedRoute><Saved /></ProtectedRoute>} />
          <Route path="/messages" element={<ProtectedRoute><Messages /></ProtectedRoute>} />
          <Route path="/messages/:conversationId" element={<ProtectedRoute><MessagesRoute /></ProtectedRoute>} />
          <Route path="/sell" element={<Sell />} />
          <Route path="/dashboard" element={<ProtectedRoute><Dashboard /></ProtectedRoute>} />
          <Route path="/admin" element={<AdminRoute />} />
          <Route path="/profile" element={<ProtectedRoute><Profile /></ProtectedRoute>} />
          <Route path="/login" element={<AuthRoute />} />
          <Route path="/about" element={<About />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </main>
      {!hideChrome && <Footer />}
    </div>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <ScrollToTop />
      <ThemeProvider>
        <NavProvider>
          <MarketplaceProvider>
            <SavedListingsProvider>
              <Shell />
            </SavedListingsProvider>
          </MarketplaceProvider>
        </NavProvider>
      </ThemeProvider>
    </BrowserRouter>
  );
}

function ScrollToTop() {
  const { pathname, search } = useLocation();

  useEffect(() => {
    window.scrollTo({ top: 0, left: 0 });
  }, [pathname, search]);

  return null;
}

function ListingRoute() {
  const { id } = useParams();
  return <ListingDetail id={id ?? ""} />;
}

function MessagesRoute() {
  const { conversationId } = useParams();
  return <Messages initialId={conversationId} />;
}

function AuthRoute() {
  const [params] = useSearchParams();
  const mode = params.get("mode");
  return <Auth initialMode={mode === "signup" || mode === "forgot" ? mode : "login"} />;
}

function ProtectedRoute({ children }: { children: ReactNode }) {
  const { isLoggedIn } = useNav();
  return isLoggedIn ? children : <Navigate to="/login" replace />;
}

function AdminRoute() {
  const { isLoggedIn } = useNav();
  if (!isLoggedIn) return <Navigate to="/login" replace />;
  return currentUser.role === "admin" ? <Admin /> : <Navigate to="/dashboard" replace />;
}
