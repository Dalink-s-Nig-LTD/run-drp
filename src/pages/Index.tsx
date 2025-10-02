import { Navbar } from "@/components/Navbar";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { Footer } from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Shield, Users, Activity, FileText, Lock, BarChart3 } from "lucide-react";
import { Link } from "react-router-dom";

const Index = () => {
  return (
    <div className="min-h-screen bg-background">
      <a href="#main-content" className="skip-to-main">
        Skip to main content
      </a>
      <Navbar />
      
      <main id="main-content">
      {/* Hero Section */}
      <section id="hero" className="relative overflow-hidden bg-gradient-to-br from-primary via-primary/95 to-accent py-24" role="banner">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center space-y-8 animate-in fade-in duration-500">
            <h1 className="text-5xl md:text-6xl font-bold text-primary-foreground leading-tight">
              Digital Records Protocol
            </h1>
            <p className="text-xl text-primary-foreground/90 max-w-2xl mx-auto">
              Enterprise-grade digital records management system with advanced security, 
              role-based access, and comprehensive audit trails.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button size="lg" variant="secondary" asChild className="shadow-lg hover:shadow-xl transition-all duration-200">
                <Link to="/dashboard">Get Started</Link>
              </Button>
              <Button size="lg" variant="outline" className="bg-white/10 text-white border-white/20 hover:bg-white/20 shadow-lg transition-all duration-200" asChild>
                <Link to="#how-it-works">Learn More</Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* How It Works Section */}
      <section id="how-it-works" className="py-20 bg-muted/30">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16 animate-in fade-in duration-500">
            <h2 className="text-4xl font-bold text-foreground mb-4">How It Works</h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              A streamlined process designed for institutional efficiency
            </p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            <Card className="border-2 hover:shadow-lg transition-all duration-300 hover:-translate-y-1">
              <CardHeader>
                <div className="h-12 w-12 rounded-lg bg-gradient-to-br from-primary to-accent flex items-center justify-center mb-4 shadow-md">
                  <FileText className="h-6 w-6 text-primary-foreground" aria-hidden="true" />
                </div>
                <CardTitle>Upload Records</CardTitle>
                <CardDescription>
                  Securely upload and organize digital records with automatic categorization
                </CardDescription>
              </CardHeader>
            </Card>

            <Card className="border-2 hover:shadow-lg transition-all duration-300 hover:-translate-y-1">
              <CardHeader>
                <div className="h-12 w-12 rounded-lg bg-gradient-to-br from-primary to-accent flex items-center justify-center mb-4 shadow-md">
                  <Lock className="h-6 w-6 text-primary-foreground" aria-hidden="true" />
                </div>
                <CardTitle>Control Access</CardTitle>
                <CardDescription>
                  Set granular permissions based on roles, departments, and designations
                </CardDescription>
              </CardHeader>
            </Card>

            <Card className="border-2 hover:shadow-lg transition-all duration-300 hover:-translate-y-1">
              <CardHeader>
                <div className="h-12 w-12 rounded-lg bg-gradient-to-br from-primary to-accent flex items-center justify-center mb-4 shadow-md">
                  <Activity className="h-6 w-6 text-primary-foreground" aria-hidden="true" />
                </div>
                <CardTitle>Track Activity</CardTitle>
                <CardDescription>
                  Monitor all actions with comprehensive audit logs and real-time notifications
                </CardDescription>
              </CardHeader>
            </Card>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="py-20">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-foreground mb-4">Enterprise Features</h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Built for security, compliance, and operational excellence
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            <Card id="features-access-controls">
              <CardHeader>
                <Shield className="h-10 w-10 text-primary mb-4" />
                <CardTitle>Access Controls</CardTitle>
                <CardDescription>
                  Multi-level permission system with role-based access control (RBAC) 
                  ensuring only authorized personnel can view sensitive records.
                </CardDescription>
              </CardHeader>
            </Card>

            <Card id="features-admin-dashboard">
              <CardHeader>
                <BarChart3 className="h-10 w-10 text-primary mb-4" />
                <CardTitle>Admin Dashboard</CardTitle>
                <CardDescription>
                  Comprehensive overview of system activity, user management, 
                  and real-time analytics for informed decision-making.
                </CardDescription>
              </CardHeader>
            </Card>

            <Card id="features-user-activity-logs">
              <CardHeader>
                <Activity className="h-10 w-10 text-primary mb-4" />
                <CardTitle>User Activity Logs</CardTitle>
                <CardDescription>
                  Detailed audit trails tracking every action—uploads, edits, deletions, 
                  and access attempts with exportable reports.
                </CardDescription>
              </CardHeader>
            </Card>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section id="cta" className="py-20 bg-gradient-to-br from-primary to-accent">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-4xl font-bold text-primary-foreground mb-4">
            Ready to Modernize Your Records?
          </h2>
          <p className="text-xl text-primary-foreground/90 mb-8 max-w-2xl mx-auto">
            Join leading institutions in securing and streamlining their digital records management.
          </p>
          <Button size="lg" variant="secondary" asChild>
            <Link to="/auth/sign-in">Start Your Free Trial</Link>
          </Button>
        </div>
      </section>

      {/* Blog List Section */}
      <section id="blog-list" className="py-20 bg-muted/30">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-foreground mb-4">Latest Resources</h2>
            <p className="text-xl text-muted-foreground">Stay informed with our latest updates</p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
            {[1, 2, 3].map((i) => (
              <Card key={i} className="hover:shadow-lg transition-shadow">
                <CardHeader>
                  <CardTitle>Record Management Best Practices</CardTitle>
                  <CardDescription>
                    Learn how to optimize your digital records workflow for maximum efficiency...
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <Button variant="link" asChild className="p-0">
                    <Link to="/blog">Read More →</Link>
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <Footer />
      </main>
    </div>
  );
};

export default Index;
