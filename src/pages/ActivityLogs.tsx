import { useState } from "react";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Activity, Bell, Download, Filter, Search, Calendar } from "lucide-react";
import { toast } from "sonner";

const ActivityLogs = () => {
  const [searchQuery, setSearchQuery] = useState("");
  const [loading, setLoading] = useState(false);

  const handleExport = (format: string) => {
    toast.success(`Exporting logs as ${format.toUpperCase()}...`);
    setTimeout(() => {
      toast.success(`Download complete: activity_logs.${format}`);
    }, 1500);
  };

  const handleLoadMore = async () => {
    setLoading(true);
    await new Promise(resolve => setTimeout(resolve, 1000));
    toast.success("Loaded 10 more entries");
    setLoading(false);
  };

  const logs = [
    { user: "Emily Watson", action: "Uploaded", file: "Q4_Financial_Report.pdf", timestamp: "2024-01-15 14:32:18", type: "upload" },
    { user: "Robert Kim", action: "Edited", file: "Academic_Calendar_2024.docx", timestamp: "2024-01-15 13:45:22", type: "edit" },
    { user: "Lisa Martinez", action: "Deleted", file: "Old_Personnel_Record.xlsx", timestamp: "2024-01-15 11:20:10", type: "delete" },
    { user: "James Anderson", action: "Accessed", file: "Legal_Contract_2024.pdf", timestamp: "2024-01-15 10:15:33", type: "access" },
    { user: "Sarah Johnson", action: "Uploaded", file: "Research_Paper_Draft.docx", timestamp: "2024-01-15 09:42:55", type: "upload" },
    { user: "Michael Chen", action: "Edited", file: "Department_Budget.xlsx", timestamp: "2024-01-14 16:33:12", type: "edit" },
  ];

  const getActionColor = (type: string) => {
    const colors = {
      upload: "bg-green-500/10 text-green-700 border-green-500/20",
      edit: "bg-blue-500/10 text-blue-700 border-blue-500/20",
      delete: "bg-red-500/10 text-red-700 border-red-500/20",
      access: "bg-purple-500/10 text-purple-700 border-purple-500/20",
    };
    return colors[type as keyof typeof colors] || "";
  };

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      
      {/* Header Section */}
      <section id="header" className="bg-gradient-to-br from-primary to-accent py-16">
        <div className="container mx-auto px-4">
          <h1 className="text-4xl md:text-5xl font-bold text-primary-foreground mb-4">
            User Activity Logs
          </h1>
          <p className="text-xl text-primary-foreground/90 max-w-3xl">
            Comprehensive audit trail of all system activities and file operations
          </p>
        </div>
      </section>

      {/* Features List Section */}
      <section id="features" className="py-12 bg-muted/30">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-3 gap-6">
            <Card>
              <CardHeader>
                <Activity className="h-10 w-10 text-primary mb-3" />
                <CardTitle>Comprehensive Logs</CardTitle>
                <CardDescription>
                  Track uploads, edits, deletions, and access attempts with full details
                </CardDescription>
              </CardHeader>
            </Card>

            <Card>
              <CardHeader>
                <Bell className="h-10 w-10 text-primary mb-3" />
                <CardTitle>Login Notifications</CardTitle>
                <CardDescription>
                  Real-time alerts for unauthorized access attempts and security events
                </CardDescription>
              </CardHeader>
            </Card>

            <Card>
              <CardHeader>
                <Download className="h-10 w-10 text-primary mb-3" />
                <CardTitle>Responsive Design</CardTitle>
                <CardDescription>
                  Access logs from any device with optimized mobile experience
                </CardDescription>
              </CardHeader>
            </Card>
          </div>
        </div>
      </section>

      {/* Filter & Search Section */}
      <section id="filter-search" className="py-12">
        <div className="container mx-auto px-4">
          <Card className="mb-8">
            <CardHeader>
              <CardTitle>Filter Activity Logs</CardTitle>
              <CardDescription>Search and filter logs by user, action, date, or file type</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid md:grid-cols-4 gap-4">
                <div className="relative">
                  <Search className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                  <Input 
                    placeholder="Search by user or file..." 
                    className="pl-10"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                  />
                </div>
                <Button variant="outline" className="gap-2" onClick={() => toast.info("Action filter coming soon")}>
                  <Filter className="h-4 w-4" />
                  Action Type
                </Button>
                <Button variant="outline" className="gap-2" onClick={() => toast.info("Date picker coming soon")}>
                  <Calendar className="h-4 w-4" />
                  Date Range
                </Button>
                <Button variant="outline" className="gap-2" onClick={() => toast.info("Export options available below")}>
                  <Download className="h-4 w-4" />
                  Export
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* Detailed Log Entries Section */}
      <section id="logs" className="py-12 bg-muted/30">
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-between mb-8">
            <h2 className="text-3xl font-bold text-foreground">Recent Activity</h2>
            <Badge variant="secondary" className="text-lg px-4 py-2">
              {logs.length} entries today
            </Badge>
          </div>

          <div className="space-y-4">
            {logs.map((log, index) => (
              <Card key={index} className="hover:shadow-lg transition-shadow">
                <CardContent className="pt-6">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-4 flex-1">
                      <div className="h-12 w-12 rounded-full bg-gradient-to-br from-primary to-accent flex items-center justify-center text-primary-foreground font-semibold">
                        {log.user.split(' ').map(n => n[0]).join('')}
                      </div>
                      <div className="flex-1">
                        <div className="flex items-center gap-3 mb-2">
                          <p className="font-semibold text-lg">{log.user}</p>
                          <Badge className={`border ${getActionColor(log.type)}`}>
                            {log.action}
                          </Badge>
                        </div>
                        <p className="text-muted-foreground">{log.file}</p>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="text-sm text-muted-foreground">{log.timestamp}</p>
                      <Button 
                        variant="link" 
                        size="sm" 
                        className="p-0 h-auto"
                        onClick={() => toast.info(`Viewing details for ${log.file}`)}
                      >
                        View Details
                      </Button>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          <div className="mt-8 flex justify-center">
            <Button 
              variant="outline" 
              size="lg" 
              onClick={handleLoadMore}
              disabled={loading}
            >
              {loading ? "Loading..." : "Load More Entries"}
            </Button>
          </div>
        </div>
      </section>

      {/* Export Section */}
      <section id="export" className="py-12">
        <div className="container mx-auto px-4 max-w-4xl">
          <Card className="border-2 border-primary/20">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Download className="h-6 w-6 text-primary" />
                Export Activity Logs
              </CardTitle>
              <CardDescription>
                Download comprehensive reports for compliance and audit purposes
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid md:grid-cols-3 gap-4">
                <Button variant="outline" className="h-20 flex-col gap-2" onClick={() => handleExport("csv")}>
                  <Download className="h-6 w-6" />
                  <span>Export as CSV</span>
                </Button>
                <Button variant="outline" className="h-20 flex-col gap-2" onClick={() => handleExport("xlsx")}>
                  <Download className="h-6 w-6" />
                  <span>Export as Excel</span>
                </Button>
                <Button variant="outline" className="h-20 flex-col gap-2" onClick={() => handleExport("pdf")}>
                  <Download className="h-6 w-6" />
                  <span>Export as PDF</span>
                </Button>
              </div>

              <div className="mt-6 p-4 bg-muted/50 rounded-lg">
                <p className="text-sm text-muted-foreground">
                  <strong>Note:</strong> Exported logs include all visible entries based on current filters. 
                  For complete audit reports, contact your system administrator.
                </p>
              </div>
            </CardContent>
          </Card>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default ActivityLogs;
