import type { ReactNode } from "react";
import { Heart, LayoutDashboard, LogIn, LogOut, MessageSquare, Menu, Moon, Shield, Sun, UserRound } from "lucide-react";
import { useNav } from "../../router";
import { Button } from "../ui/button";
import { Avatar, AvatarFallback, AvatarImage } from "../ui/avatar";
import { currentUser } from "../../data/listings";
import { Link } from "react-router";
import { useTheme } from "../../theme";
import { Sheet, SheetClose, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from "../ui/sheet";

export function TopNav() {
  const { navigate, isLoggedIn, setLoggedIn } = useNav();
  const { theme, toggleTheme } = useTheme();
  const canAccessAdmin = currentUser.role === "admin";
  const themeLabel = theme === "dark" ? "Switch to light mode" : "Switch to dark mode";

  return (
    <header className="sticky top-0 z-40 border-b border-border bg-background/85 backdrop-blur-xl">
      <div className="mx-auto flex h-16 max-w-[1400px] items-center gap-4 px-5 md:px-10">
        <Link
          to="/"
          className="shrink-0 tracking-tight text-foreground"
          style={{ fontSize: "1.05rem", fontWeight: 600, letterSpacing: "-0.02em" }}
        >
          321<span className="text-muted-foreground">Sold</span>
        </Link>

        <div className="ml-auto hidden items-center gap-2 md:flex">
          <Button asChild variant="ghost" className="rounded-full px-4">
            <Link to="/about">About</Link>
          </Button>
          <Button asChild variant="ghost" className="rounded-full px-4">
            <Link to="/contact">Contact</Link>
          </Button>
          <Button asChild variant="ghost" className="rounded-full px-4">
            <Link to="/sell">Sell</Link>
          </Button>
          {isLoggedIn ? (
            <>
              <Button asChild variant="ghost" className="rounded-full px-4">
                <Link to="/saved">Saved</Link>
              </Button>
              <Button asChild variant="ghost" className="rounded-full px-4">
                <Link to="/dashboard">Dashboard</Link>
              </Button>
              {canAccessAdmin ? (
                <Button asChild variant="ghost" className="rounded-full px-4">
                  <Link to="/admin">Admin</Link>
                </Button>
              ) : null}
              <Button asChild variant="ghost" className="rounded-full px-4">
                <Link to="/messages">
                  <MessageSquare className="size-4" />
                  <span>Messages</span>
                </Link>
              </Button>
              <Link
                to="/profile"
                className="ml-1 rounded-full ring-1 ring-border transition hover:ring-foreground/30"
              >
                <Avatar className="size-9">
                  <AvatarImage src={currentUser.avatar} />
                  <AvatarFallback>{currentUser.name.charAt(0)}</AvatarFallback>
                </Avatar>
              </Link>
              <button
                type="button"
                className="inline-flex size-10 items-center justify-center rounded-full bg-muted/60 text-foreground transition hover:bg-muted"
                aria-label={themeLabel}
                title={themeLabel}
                onClick={toggleTheme}
              >
                {theme === "dark" ? <Sun className="size-4" /> : <Moon className="size-4" />}
              </button>
            </>
          ) : (
            <>
              <Button
                className="rounded-full bg-foreground px-5 text-background hover:bg-foreground/90"
                onClick={() => {
                  setLoggedIn(false);
                  navigate({ name: "auth", mode: "login" });
                }}
              >
                Login
              </Button>
              <button
                type="button"
                className="inline-flex size-10 items-center justify-center rounded-full bg-muted/60 text-foreground transition hover:bg-muted"
                aria-label={themeLabel}
                title={themeLabel}
                onClick={toggleTheme}
              >
                {theme === "dark" ? <Sun className="size-4" /> : <Moon className="size-4" />}
              </button>
            </>
          )}
        </div>

        <div className="ml-auto flex items-center gap-2 md:hidden">
          <button
            type="button"
            className="inline-flex size-10 items-center justify-center rounded-full bg-muted/60 text-foreground"
            aria-label={themeLabel}
            title={themeLabel}
            onClick={toggleTheme}
          >
            {theme === "dark" ? <Sun className="size-4" /> : <Moon className="size-4" />}
          </button>

          <Sheet>
            <SheetTrigger asChild>
              <button
                className="inline-flex size-10 items-center justify-center rounded-full bg-muted/60 text-foreground"
                aria-label="Open menu"
              >
                <Menu className="size-4" />
              </button>
            </SheetTrigger>
            <SheetContent side="right" className="w-[min(88vw,360px)] gap-0 p-0 md:hidden">
              <SheetHeader className="border-b border-border px-5 py-5 text-left">
                <div className="flex items-center justify-between gap-4 pr-8">
                  <SheetTitle className="tracking-tight" style={{ fontSize: "1.05rem", fontWeight: 600 }}>
                    321<span className="text-muted-foreground">Sold</span>
                  </SheetTitle>
                </div>
              </SheetHeader>
              <div className="flex flex-1 flex-col overflow-y-auto px-5 py-5">
                {isLoggedIn ? (
                  <div className="mb-5 flex items-center gap-3 rounded-2xl border border-border bg-muted/35 p-3">
                    <Avatar className="size-11">
                      <AvatarImage src={currentUser.avatar} />
                      <AvatarFallback>{currentUser.name.charAt(0)}</AvatarFallback>
                    </Avatar>
                    <div className="min-w-0">
                      <div className="truncate" style={{ fontSize: "0.9375rem" }}>{currentUser.name}</div>
                      <div className="truncate text-muted-foreground" style={{ fontSize: "0.8125rem" }}>{currentUser.location}</div>
                    </div>
                  </div>
                ) : null}

                <nav className="grid gap-1">
                  <MobileNavLink to="/" label="Browse listings" />
                  <MobileNavLink to="/cars" label="Cars" />
                  <MobileNavLink to="/parts" label="Parts" />
                  <MobileNavLink to="/watches" label="Watches" />
                  <MobileNavLink to="/cool-stuff" label="Cool Stuff" />
                  <MobileNavLink to="/sell" label="Sell" />
                  <MobileNavLink to="/about" label="About" />
                  <MobileNavLink to="/contact" label="Contact" />
                </nav>

                <div className="mt-6 border-t border-border pt-5">
                  {isLoggedIn ? (
                    <div className="grid gap-1">
                      <MobileNavLink to="/saved" label="Saved" icon={<Heart className="size-4" />} />
                      <MobileNavLink to="/messages" label="Messages" icon={<MessageSquare className="size-4" />} />
                      <MobileNavLink to="/dashboard" label="Dashboard" icon={<LayoutDashboard className="size-4" />} />
                      {canAccessAdmin ? <MobileNavLink to="/admin" label="Admin" icon={<Shield className="size-4" />} /> : null}
                      <MobileNavLink to="/profile" label="Profile" icon={<UserRound className="size-4" />} />
                      <SheetClose asChild>
                        <button
                          type="button"
                          onClick={() => {
                            setLoggedIn(false);
                            navigate({ name: "home" });
                          }}
                          className="flex min-h-12 items-center gap-3 rounded-xl px-3 text-left text-muted-foreground hover:bg-muted hover:text-foreground"
                        >
                          <LogOut className="size-4" />
                          <span>Sign out</span>
                        </button>
                      </SheetClose>
                    </div>
                  ) : (
                    <SheetClose asChild>
                      <Button
                        className="h-12 w-full rounded-full bg-foreground text-background hover:bg-foreground/90"
                        onClick={() => {
                          setLoggedIn(false);
                          navigate({ name: "auth", mode: "login" });
                        }}
                      >
                        <LogIn className="size-4" />
                        Login
                      </Button>
                    </SheetClose>
                  )}
                </div>
              </div>
            </SheetContent>
          </Sheet>
        </div>

      </div>
    </header>
  );
}

function MobileNavLink({ to, label, icon }: { to: string; label: string; icon?: ReactNode }) {
  return (
    <SheetClose asChild>
      <Link
        to={to}
        className="flex min-h-12 items-center gap-3 rounded-xl px-3 text-foreground hover:bg-muted"
      >
        {icon}
        <span>{label}</span>
      </Link>
    </SheetClose>
  );
}
