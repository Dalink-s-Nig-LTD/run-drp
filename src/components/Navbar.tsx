import { Link, useLocation } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { FileText, Menu, X } from "lucide-react";
import { useState } from "react";
import { GlobalSearch } from "@/components/GlobalSearch";
import { Tooltip, TooltipContent, TooltipTrigger } from "@/components/ui/tooltip";

export const Navbar = () => {
  const location = useLocation();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  
  const isActive = (path: string) => location.pathname === path;
  
  const navLinks = [
    { path: "/", label: "Home", ariaLabel: "Go to home page" },
    { path: "/dashboard", label: "Dashboard", ariaLabel: "Go to dashboard" },
    { path: "/files", label: "Files", ariaLabel: "Go to files" },
    { path: "/users", label: "Users", ariaLabel: "Go to user management" },
    { path: "/blog", label: "Blog", ariaLabel: "Go to blog" },
  ];

  return (
    <nav className="sticky top-0 z-50 border-b border-border bg-card/95 backdrop-blur supports-[backdrop-filter]:bg-card/80" role="navigation" aria-label="Main navigation">
      <div className="container mx-auto px-4">
        <div className="flex h-16 items-center justify-between gap-4">
          <Link to="/" className="flex items-center gap-2 transition-transform hover:scale-105 duration-200" aria-label="Digital Records Protocol - Home">
            <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-gradient-to-br from-primary to-accent shadow-lg">
              <FileText className="h-6 w-6 text-primary-foreground" aria-hidden="true" />
            </div>
            <span className="text-xl font-bold text-foreground hidden lg:block">Digital Records Protocol</span>
            <span className="text-xl font-bold text-foreground lg:hidden">DRP</span>
          </Link>

          {/* Desktop Search */}
          <div className="hidden md:flex flex-1 max-w-md mx-4">
            <GlobalSearch />
          </div>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-6">
            {navLinks.map((link) => (
              <Tooltip key={link.path}>
                <TooltipTrigger asChild>
                  <Link
                    to={link.path}
                    className={`text-sm font-medium transition-all duration-200 hover:text-primary relative ${
                      isActive(link.path) ? "text-primary" : "text-muted-foreground"
                    }`}
                    aria-label={link.ariaLabel}
                    aria-current={isActive(link.path) ? "page" : undefined}
                  >
                    {link.label}
                    {isActive(link.path) && (
                      <span className="absolute -bottom-[21px] left-0 right-0 h-0.5 bg-primary animate-in slide-in-from-bottom-1" aria-hidden="true" />
                    )}
                  </Link>
                </TooltipTrigger>
                <TooltipContent>
                  <p>{link.ariaLabel}</p>
                </TooltipContent>
              </Tooltip>
            ))}
            <Button variant="default" size="sm" asChild className="shadow-md hover:shadow-lg transition-shadow">
              <Link to="/auth/sign-in">Sign In</Link>
            </Button>
          </div>

          {/* Mobile Menu Button */}
          <button
            className="md:hidden p-2 hover:bg-accent rounded-md transition-colors"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label={mobileMenuOpen ? "Close menu" : "Open menu"}
            aria-expanded={mobileMenuOpen}
          >
            {mobileMenuOpen ? <X className="h-6 w-6" aria-hidden="true" /> : <Menu className="h-6 w-6" aria-hidden="true" />}
          </button>
        </div>

        {/* Mobile Navigation */}
        {mobileMenuOpen && (
          <div className="md:hidden py-4 space-y-3 animate-in slide-in-from-top-2 duration-200">
            <div className="mb-4">
              <GlobalSearch />
            </div>
            {navLinks.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                className={`block py-2 text-sm font-medium transition-colors ${
                  isActive(link.path) ? "text-primary" : "text-muted-foreground"
                }`}
                onClick={() => setMobileMenuOpen(false)}
                aria-label={link.ariaLabel}
                aria-current={isActive(link.path) ? "page" : undefined}
              >
                {link.label}
              </Link>
            ))}
            <Button variant="default" size="sm" className="w-full" asChild>
              <Link to="/auth/sign-in">Sign In</Link>
            </Button>
          </div>
        )}
      </div>
    </nav>
  );
};
