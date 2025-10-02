import { useState } from "react";
import { Navbar } from "@/components/Navbar";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { Footer } from "@/components/Footer";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { FileText, Users, Shield, Activity, BarChart3, Mail } from "lucide-react";
import { Link } from "react-router-dom";
import { toast } from "sonner";
import { Tooltip, TooltipContent, TooltipTrigger } from "@/components/ui/tooltip";

const Dashboard = () => {
  return (
    <div className="min-h-screen bg-background">
      <a href="#main-content" className="skip-to-main">
        Skip to main content
      </a>
      <Navbar />
      <Breadcrumbs />
      
      <main id="main-content">
      
      {/* Header Section */}
      <section id="overview" className="bg-gradient-to-br from-primary to-accent py-16">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl">
            <h1 className="text-4xl md:text-5xl font-bold text-primary-foreground mb-4">
              Dashboard Overview
            </h1>
            <p className="text-xl text-primary-foreground/90 mb-6">
              Welcome back! Here's your institutional records overview.
            </p>
            <div className="flex flex-wrap gap-4">
              <Button variant="secondary" asChild>
                <Link to="/files">Manage Files</Link>
              </Button>
              <Button variant="outline" className="bg-white/10 text-white border-white/20 hover:bg-white/20" asChild>
                <Link to="/users">User Management</Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* File Counter Section */}
      <section id="file-counter" className="py-12 bg-muted/30">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-4 gap-6">
            <Card>
              <CardHeader className="pb-3">
                <CardDescription>Total Files</CardDescription>
                <CardTitle className="text-3xl">1,248</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="flex items-center gap-2 text-sm text-muted-foreground">
                  <FileText className="h-4 w-4" />
                  <span>All categories</span>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="pb-3">
                <CardDescription>Active Users</CardDescription>
                <CardTitle className="text-3xl">156</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="flex items-center gap-2 text-sm text-muted-foreground">
                  <Users className="h-4 w-4" />
                  <span>Last 30 days</span>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="pb-3">
                <CardDescription>Recent Activity</CardDescription>
                <CardTitle className="text-3xl">342</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="flex items-center gap-2 text-sm text-muted-foreground">
                  <Activity className="h-4 w-4" />
                  <span>Actions today</span>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="pb-3">
                <CardDescription>Pending Reviews</CardDescription>
                <CardTitle className="text-3xl">23</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="flex items-center gap-2 text-sm text-muted-foreground">
                  <Shield className="h-4 w-4" />
                  <span>Requires attention</span>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Designation Section */}
      <section id="designation" className="py-12">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-foreground mb-8">Your Designation & Access</h2>
          <div className="grid md:grid-cols-2 gap-8">
            <Card className="border-2 border-primary/20">
              <CardHeader>
                <CardTitle>Current Role</CardTitle>
                <CardDescription>Administrator - Full System Access</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-start gap-3">
                  <Shield className="h-5 w-5 text-primary mt-0.5" />
                  <div>
                    <p className="font-medium">Administrative Privileges</p>
                    <p className="text-sm text-muted-foreground">User management, system settings</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <FileText className="h-5 w-5 text-primary mt-0.5" />
                  <div>
                    <p className="font-medium">Document Control</p>
                    <p className="text-sm text-muted-foreground">Upload, edit, delete all records</p>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="border-2">
              <CardHeader>
                <CardTitle>Department Assignment</CardTitle>
                <CardDescription>Information Technology - Records Division</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-start gap-3">
                  <Users className="h-5 w-5 text-primary mt-0.5" />
                  <div>
                    <p className="font-medium">Team Members</p>
                    <p className="text-sm text-muted-foreground">12 active colleagues</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <BarChart3 className="h-5 w-5 text-primary mt-0.5" />
                  <div>
                    <p className="font-medium">Department Files</p>
                    <p className="text-sm text-muted-foreground">342 records managed</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Access Controls Section */}
      <section id="access-controls" className="py-12 bg-muted/30">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-foreground mb-8">Access Control Management</h2>
          <Card>
            <CardHeader>
              <CardTitle>Permission Levels</CardTitle>
              <CardDescription>Manage and review access controls across the system</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-center justify-between p-4 border rounded-lg">
                <div>
                  <p className="font-medium">View Only</p>
                  <p className="text-sm text-muted-foreground">87 users</p>
                </div>
                <Button variant="outline" size="sm" onClick={() => toast.info("Managing View Only users")}>Manage</Button>
              </div>
              <div className="flex items-center justify-between p-4 border rounded-lg">
                <div>
                  <p className="font-medium">Editor</p>
                  <p className="text-sm text-muted-foreground">43 users</p>
                </div>
                <Button variant="outline" size="sm" onClick={() => toast.info("Managing Editor users")}>Manage</Button>
              </div>
              <div className="flex items-center justify-between p-4 border rounded-lg">
                <div>
                  <p className="font-medium">Administrator</p>
                  <p className="text-sm text-muted-foreground">8 users</p>
                </div>
                <Button variant="outline" size="sm" onClick={() => toast.info("Managing Administrator users")}>Manage</Button>
              </div>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* Key Features Section */}
      <section id="key-features" className="py-12">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-foreground mb-8">Key Features</h2>
          <div className="grid md:grid-cols-3 gap-6">
            <Card className="hover:shadow-lg transition-shadow">
              <CardHeader>
                <Activity className="h-10 w-10 text-primary mb-3" />
                <CardTitle>Real-Time Monitoring</CardTitle>
                <CardDescription>
                  Track all system activities with instant notifications and comprehensive audit logs
                </CardDescription>
              </CardHeader>
            </Card>

            <Card className="hover:shadow-lg transition-shadow">
              <CardHeader>
                <Shield className="h-10 w-10 text-primary mb-3" />
                <CardTitle>Enterprise Security</CardTitle>
                <CardDescription>
                  Multi-factor authentication, encryption at rest and in transit, and role-based access
                </CardDescription>
              </CardHeader>
            </Card>

            <Card className="hover:shadow-lg transition-shadow">
              <CardHeader>
                <BarChart3 className="h-10 w-10 text-primary mb-3" />
                <CardTitle>Advanced Analytics</CardTitle>
                <CardDescription>
                  Gain insights with detailed reports on usage patterns, compliance, and performance
                </CardDescription>
              </CardHeader>
            </Card>
          </div>
        </div>
      </section>

      {/* Admin Dashboard Section */}
      <section id="admin-dashboard" className="py-12 bg-muted/30">
        <div className="container mx-auto px-4">
          <Card className="border-2 border-primary/20">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <BarChart3 className="h-6 w-6 text-primary" />
                Admin Dashboard
              </CardTitle>
              <CardDescription>Administrative tools and system management (Administrators only)</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid md:grid-cols-2 gap-4">
                <Button variant="outline" asChild className="h-auto py-4 justify-start">
                  <Link to="/users">
                    <div className="text-left">
                      <p className="font-medium">User Management</p>
                      <p className="text-sm text-muted-foreground">Add, edit, or remove users</p>
                    </div>
                  </Link>
                </Button>
                <Button variant="outline" asChild className="h-auto py-4 justify-start">
                  <Link to="/users/activity-logs">
                    <div className="text-left">
                      <p className="font-medium">Activity Logs</p>
                      <p className="text-sm text-muted-foreground">View system audit trails</p>
                    </div>
                  </Link>
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* Sign In Section */}
      <section id="signin" className="py-12">
        <div className="container mx-auto px-4 max-w-2xl">
          <Card className="border-2">
            <CardHeader className="text-center">
              <Mail className="h-12 w-12 text-primary mx-auto mb-4" />
              <CardTitle>Sign In with Institutional Email</CardTitle>
              <CardDescription>
                Access your secure dashboard with your organization email address
              </CardDescription>
            </CardHeader>
            <CardContent className="flex justify-center">
              <Button size="lg" asChild>
                <Link to="/auth/sign-in">Sign In</Link>
              </Button>
            </CardContent>
          </Card>
        </div>
      </section>
      
      <Footer />
      </main>
    </div>
  );
};

export default Dashboard;
