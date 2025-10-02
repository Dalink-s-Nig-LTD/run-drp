import { useState } from "react";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { FileText, Upload, FolderOpen, Filter, Search, Download } from "lucide-react";
import { Link } from "react-router-dom";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { FileUploadDialog } from "@/components/FileUploadDialog";
import { toast } from "sonner";

const Files = () => {
  const [uploadDialogOpen, setUploadDialogOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      
      {/* Header Section */}
      <section id="header" className="bg-gradient-to-br from-primary to-accent py-16">
        <div className="container mx-auto px-4">
          <h1 className="text-4xl md:text-5xl font-bold text-primary-foreground mb-4">
            Manage and Access Your Files
          </h1>
          <p className="text-xl text-primary-foreground/90 max-w-3xl">
            Centralized file management with advanced search, categorization, and secure access controls
          </p>
        </div>
      </section>

      {/* Key Features List */}
      <section id="key-features" className="py-12 bg-muted/30">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-3 gap-6">
            <Card>
              <CardHeader>
                <FileText className="h-10 w-10 text-primary mb-3" />
                <CardTitle>File Counter</CardTitle>
                <CardDescription>
                  Real-time tracking of all documents with categorization and quick stats
                </CardDescription>
              </CardHeader>
            </Card>

            <Card>
              <CardHeader>
                <FolderOpen className="h-10 w-10 text-primary mb-3" />
                <CardTitle>File Categories</CardTitle>
                <CardDescription>
                  Organized by type, department, and designation for easy navigation
                </CardDescription>
              </CardHeader>
            </Card>

            <Card>
              <CardHeader>
                <Upload className="h-10 w-10 text-primary mb-3" />
                <CardTitle>User File Upload</CardTitle>
                <CardDescription>
                  Secure upload interface with automatic categorization and metadata
                </CardDescription>
              </CardHeader>
            </Card>
          </div>
        </div>
      </section>

      {/* File Counter Section */}
      <section id="file-counter" className="py-12">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-foreground mb-8">File Statistics</h2>
          <div className="grid md:grid-cols-4 gap-6">
            <Card className="border-2 border-primary/20">
              <CardHeader>
                <CardTitle className="text-3xl text-primary">1,248</CardTitle>
                <CardDescription>Total Files</CardDescription>
              </CardHeader>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="text-3xl">342</CardTitle>
                <CardDescription>Administrative</CardDescription>
              </CardHeader>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="text-3xl">567</CardTitle>
                <CardDescription>Academic</CardDescription>
              </CardHeader>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="text-3xl">339</CardTitle>
                <CardDescription>Personnel</CardDescription>
              </CardHeader>
            </Card>
          </div>
        </div>
      </section>

      {/* File Categories Section */}
      <section id="file-categories" className="py-12 bg-muted/30">
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-between mb-8">
            <h2 className="text-3xl font-bold text-foreground">File Categories</h2>
            <Button variant="outline" asChild>
              <Link to="/files/categories">View All Categories</Link>
            </Button>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              { name: "Administrative Records", count: 342, icon: FileText },
              { name: "Academic Documents", count: 567, icon: FileText },
              { name: "Personnel Files", count: 339, icon: FileText },
              { name: "Financial Reports", count: 189, icon: FileText },
              { name: "Legal Documents", count: 156, icon: FileText },
              { name: "Research Papers", count: 234, icon: FileText },
            ].map((category) => (
              <Card key={category.name} className="hover:shadow-lg transition-shadow cursor-pointer">
                <CardHeader>
                  <div className="flex items-center justify-between">
                    <category.icon className="h-8 w-8 text-primary" />
                    <span className="text-2xl font-bold text-muted-foreground">{category.count}</span>
                  </div>
                  <CardTitle className="text-lg">{category.name}</CardTitle>
                </CardHeader>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* User File Upload Section */}
      <section id="user-file-upload" className="py-12">
        <div className="container mx-auto px-4 max-w-4xl">
          <Card className="border-2 border-primary/20">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Upload className="h-6 w-6 text-primary" />
                Upload New Files
              </CardTitle>
              <CardDescription>
                Securely upload documents with automatic categorization and metadata extraction
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div 
                className="border-2 border-dashed border-border rounded-lg p-12 text-center hover:border-primary transition-colors cursor-pointer"
                onClick={() => setUploadDialogOpen(true)}
              >
                <Upload className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
                <p className="text-lg font-medium text-foreground mb-2">Drop files here or click to browse</p>
                <p className="text-sm text-muted-foreground">Supports PDF, DOC, DOCX, XLS, XLSX (Max 50MB)</p>
              </div>

              <div className="grid md:grid-cols-3 gap-4">
                <Button variant="outline" className="w-full" onClick={() => toast.info("Category filter coming soon")}>
                  <Filter className="h-4 w-4 mr-2" />
                  Set Category
                </Button>
                <Button variant="outline" className="w-full" onClick={() => toast.info("Tag management coming soon")}>
                  <Search className="h-4 w-4 mr-2" />
                  Add Tags
                </Button>
                <Button className="w-full" onClick={() => setUploadDialogOpen(true)}>
                  <Upload className="h-4 w-4 mr-2" />
                  Upload
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      </section>

      <FileUploadDialog open={uploadDialogOpen} onOpenChange={setUploadDialogOpen} />

      {/* FAQ Section */}
      <section id="faq" className="py-12 bg-muted/30">
        <div className="container mx-auto px-4 max-w-3xl">
          <h2 className="text-3xl font-bold text-foreground mb-8 text-center">Frequently Asked Questions</h2>
          <Accordion type="single" collapsible className="space-y-4">
            <AccordionItem value="item-1" className="bg-card border rounded-lg px-6">
              <AccordionTrigger className="text-left hover:no-underline">
                What file types are supported?
              </AccordionTrigger>
              <AccordionContent className="text-muted-foreground">
                We support PDF, DOC, DOCX, XLS, XLSX, PPT, PPTX, and common image formats (JPG, PNG). 
                Maximum file size is 50MB per upload.
              </AccordionContent>
            </AccordionItem>

            <AccordionItem value="item-2" className="bg-card border rounded-lg px-6">
              <AccordionTrigger className="text-left hover:no-underline">
                How are files organized?
              </AccordionTrigger>
              <AccordionContent className="text-muted-foreground">
                Files are automatically categorized based on type, department, and designation. 
                You can also manually assign categories and tags for better organization.
              </AccordionContent>
            </AccordionItem>

            <AccordionItem value="item-3" className="bg-card border rounded-lg px-6">
              <AccordionTrigger className="text-left hover:no-underline">
                Who can access my uploaded files?
              </AccordionTrigger>
              <AccordionContent className="text-muted-foreground">
                Access is controlled by role-based permissions. Only users with appropriate 
                designation and department clearance can view your files.
              </AccordionContent>
            </AccordionItem>
          </Accordion>
        </div>
      </section>

      {/* CTA Section */}
      <section id="cta" className="py-16 bg-gradient-to-br from-primary to-accent">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold text-primary-foreground mb-4">
            Need Help Managing Files?
          </h2>
          <p className="text-xl text-primary-foreground/90 mb-8 max-w-2xl mx-auto">
            Our support team is available 24/7 to assist with file management and access issues.
          </p>
          <Button size="lg" variant="secondary">
            Contact Support
          </Button>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Files;
