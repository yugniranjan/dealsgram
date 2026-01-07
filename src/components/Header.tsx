import { Link } from "react-router-dom";
import { Search, Menu, User, HelpCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import siteData from "@/data/siteData.json";

const Header = () => {
  return (
    <header className="sticky top-0 z-50 bg-background border-b border-border">
      <div className="container-main">
        <div className="flex items-center justify-between h-16 gap-4">
          {/* Mobile Menu */}
          <Sheet>
            <SheetTrigger asChild className="lg:hidden">
              <Button variant="ghost" size="icon">
                <Menu className="h-5 w-5" />
              </Button>
            </SheetTrigger>
            <SheetContent side="left" className="w-72">
              <nav className="flex flex-col gap-4 mt-8">
                {siteData.navigation.map((item) => (
                  <Link
                    key={item.href}
                    to={item.href}
                    className="text-lg font-medium text-foreground hover:text-primary transition-colors"
                  >
                    {item.label}
                  </Link>
                ))}
              </nav>
            </SheetContent>
          </Sheet>

          {/* Logo */}
          <Link to="/" className="flex items-center gap-1 shrink-0">
            <span className="text-xl md:text-2xl font-bold">
              <img
                src="/logo.png"
                alt="DealsGram Logo"
                className="w-20 h-20 max-md:w-15 max-md:h-15 object-cover "
                onError={(e) => {
                  e.currentTarget.src = "/apple-touch-icon.png";
                }}
              />
              {/* <span className="text-foreground">CASH</span>
              <span className="text-primary">KARO</span> */}
            </span>
          </Link>

          {/* Search Bar */}
          <div className="hidden md:flex flex-1 max-w-xl">
            <div className="relative w-full">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input
                type="search"
                placeholder="Search for any brand or product"
                className="pl-10 pr-4 h-10 w-full rounded-full bg-secondary border-0"
              />
            </div>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-6">
            {siteData.navigation.slice(1).map((item) => (
              <Link key={item.href} to={item.href} className="nav-link">
                {item.label}
              </Link>
            ))}
          </nav>

          {/* Right Actions */}
          <div className="flex items-center gap-2 md:gap-4">
            <Button
              variant="ghost"
              size="sm"
              className="hidden sm:flex items-center gap-2"
            >
              <HelpCircle className="h-4 w-4" />
              <span className="hidden md:inline">Help</span>
            </Button>
            <Button
              variant="outline"
              size="sm"
              className="flex items-center gap-2"
            >
              <User className="h-4 w-4" />
              <span className="hidden sm:inline">Login / Sign up</span>
            </Button>
          </div>
        </div>

        {/* Mobile Search */}
        <div className="md:hidden pb-3">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input
              type="search"
              placeholder="Search for any brand or product"
              className="pl-10 pr-4 h-10 w-full rounded-full bg-secondary border-0"
            />
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;
