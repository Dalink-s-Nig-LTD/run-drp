import { ChevronRight, Home } from "lucide-react";
import { Link, useLocation } from "react-router-dom";
import { Fragment } from "react";

const routeLabels: Record<string, string> = {
  dashboard: "Dashboard",
  files: "Files",
  categories: "Categories",
  users: "Users",
  "activity-logs": "Activity Logs",
  blog: "Blog",
  auth: "Authentication",
  "sign-in": "Sign In",
  "sign-out": "Sign Out",
};

export const Breadcrumbs = () => {
  const location = useLocation();
  const pathnames = location.pathname.split("/").filter((x) => x);

  if (pathnames.length === 0) return null;

  return (
    <nav aria-label="Breadcrumb" className="py-3 border-b bg-card">
      <div className="container mx-auto px-4">
        <ol className="flex items-center gap-2 text-sm">
          <li>
            <Link
              to="/"
              className="flex items-center gap-1 text-muted-foreground hover:text-foreground transition-colors"
              aria-label="Home"
            >
              <Home className="h-4 w-4" />
              <span className="sr-only">Home</span>
            </Link>
          </li>
          {pathnames.map((name, index) => {
            const routeTo = `/${pathnames.slice(0, index + 1).join("/")}`;
            const isLast = index === pathnames.length - 1;
            const label = routeLabels[name] || name.charAt(0).toUpperCase() + name.slice(1);

            return (
              <Fragment key={routeTo}>
                <ChevronRight className="h-4 w-4 text-muted-foreground" aria-hidden="true" />
                <li>
                  {isLast ? (
                    <span className="font-medium text-foreground" aria-current="page">
                      {label}
                    </span>
                  ) : (
                    <Link
                      to={routeTo}
                      className="text-muted-foreground hover:text-foreground transition-colors"
                    >
                      {label}
                    </Link>
                  )}
                </li>
              </Fragment>
            );
          })}
        </ol>
      </div>
    </nav>
  );
};
