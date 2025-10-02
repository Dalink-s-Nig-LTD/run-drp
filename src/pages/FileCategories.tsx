import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { FileText, Lock, Users, Building } from "lucide-react";
import { toast } from "sonner";

const FileCategories = () => {
  const categories = [
    {
      name: "Administrative Records",
      description: "Official documents, policies, procedures, and administrative correspondence",
      count: 342,
      type: "Administrative",
      designation: "Staff & Above",
      accessLevel: "Department Level"
    },
    {
      name: "Academic Documents",
      description: "Course materials, syllabi, academic calendars, and educational resources",
      count: 567,
      type: "Academic",
      designation: "Faculty & Staff",
      accessLevel: "Public"
    },
    {
      name: "Personnel Files",
      description: "Employee records, performance reviews, and HR documentation",
      count: 339,
      type: "Personnel",
      designation: "HR & Administrators",
      accessLevel: "Confidential"
    },
    {
      name: "Financial Reports",
      description: "Budget documents, financial statements, audit reports, and expenditure records",
      count: 189,
      type: "Financial",
      designation: "Finance & Executives",
      accessLevel: "Restricted"
    },
    {
      name: "Legal Documents",
      description: "Contracts, agreements, compliance documents, and legal correspondence",
      count: 156,
      type: "Legal",
      designation: "Legal & Administrators",
      accessLevel: "Highly Restricted"
    },
    {
      name: "Research Papers",
      description: "Research publications, thesis documents, and academic research materials",
      count: 234,
      type: "Research",
      designation: "Researchers & Faculty",
      accessLevel: "Public"
    },
  ];

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      
      {/* Header Section */}
      <section id="header" className="bg-gradient-to-br from-primary to-accent py-16">
        <div className="container mx-auto px-4">
          <h1 className="text-4xl md:text-5xl font-bold text-primary-foreground mb-4">
            File Categories Overview
          </h1>
          <p className="text-xl text-primary-foreground/90 max-w-3xl">
            Explore document types, access levels, and organizational structure
          </p>
        </div>
      </section>

      {/* Features List Section */}
      <section id="features" className="py-12 bg-muted/30">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-3 gap-6">
            <Card>
              <CardHeader>
                <FileText className="h-10 w-10 text-primary mb-3" />
                <CardTitle>Document Type</CardTitle>
                <CardDescription>
                  Categorized by format, purpose, and organizational function
                </CardDescription>
              </CardHeader>
            </Card>

            <Card>
              <CardHeader>
                <Users className="h-10 w-10 text-primary mb-3" />
                <CardTitle>Designation-Based</CardTitle>
                <CardDescription>
                  Access controlled by role, department, and clearance level
                </CardDescription>
              </CardHeader>
            </Card>

            <Card>
              <CardHeader>
                <Lock className="h-10 w-10 text-primary mb-3" />
                <CardTitle>Access Levels</CardTitle>
                <CardDescription>
                  Tiered security from public to highly restricted documents
                </CardDescription>
              </CardHeader>
            </Card>
          </div>
        </div>
      </section>

      {/* Category Details Section */}
      <section id="category-details" className="py-12">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-foreground mb-8">Detailed Categories</h2>
          <div className="space-y-6">
            {categories.map((category) => (
              <Card key={category.name} className="border-2 hover:border-primary/50 transition-colors">
                <CardHeader>
                  <div className="flex items-start justify-between">
                    <div className="space-y-2">
                      <div className="flex items-center gap-3">
                        <FileText className="h-8 w-8 text-primary" />
                        <CardTitle className="text-2xl">{category.name}</CardTitle>
                        <Badge variant="secondary" className="text-lg px-3 py-1">
                          {category.count} files
                        </Badge>
                      </div>
                      <CardDescription className="text-base">
                        {category.description}
                      </CardDescription>
                    </div>
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="grid md:grid-cols-3 gap-6">
                    <div className="flex items-start gap-3">
                      <FileText className="h-5 w-5 text-primary mt-0.5" />
                      <div>
                        <p className="text-sm font-medium text-muted-foreground">Type</p>
                        <p className="font-semibold">{category.type}</p>
                      </div>
                    </div>

                    <div className="flex items-start gap-3">
                      <Users className="h-5 w-5 text-primary mt-0.5" />
                      <div>
                        <p className="text-sm font-medium text-muted-foreground">Designation</p>
                        <p className="font-semibold">{category.designation}</p>
                      </div>
                    </div>

                    <div className="flex items-start gap-3">
                      <Lock className="h-5 w-5 text-primary mt-0.5" />
                      <div>
                        <p className="text-sm font-medium text-muted-foreground">Access Level</p>
                        <p className="font-semibold">{category.accessLevel}</p>
                      </div>
                    </div>
                  </div>

                  <div className="mt-6">
                    <Button variant="outline" onClick={() => toast.info(`Viewing files in ${category.name}`)}>
                      View Category Files
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section id="testimonials" className="py-12 bg-muted/30">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-foreground mb-8 text-center">What Users Say</h2>
          <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
            {[
              {
                quote: "The categorization system has transformed how we manage institutional records. Finding documents is now effortless.",
                author: "Dr. Sarah Chen",
                role: "Academic Dean"
              },
              {
                quote: "Access controls are exactly what we needed. Security and usability finally work together seamlessly.",
                author: "Michael Rodriguez",
                role: "IT Director"
              },
              {
                quote: "Our compliance audits are now straightforward thanks to the comprehensive categorization and audit trails.",
                author: "Jennifer Park",
                role: "Compliance Officer"
              }
            ].map((testimonial, i) => (
              <Card key={i}>
                <CardContent className="pt-6">
                  <p className="text-muted-foreground mb-4 italic">"{testimonial.quote}"</p>
                  <div>
                    <p className="font-semibold">{testimonial.author}</p>
                    <p className="text-sm text-muted-foreground">{testimonial.role}</p>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section id="cta" className="py-16 bg-gradient-to-br from-primary to-accent">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold text-primary-foreground mb-4">
            Ready to Organize Your Records?
          </h2>
          <p className="text-xl text-primary-foreground/90 mb-8 max-w-2xl mx-auto">
            Start using our intelligent categorization system today.
          </p>
          <Button size="lg" variant="secondary">
            Get Started
          </Button>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default FileCategories;
