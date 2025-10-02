import { useState } from "react";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Textarea } from "@/components/ui/textarea";
import { Users as UsersIcon, Upload, Shield, Building, Mail, Search, UserPlus } from "lucide-react";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { AddUserDialog } from "@/components/AddUserDialog";
import { FileUploadDialog } from "@/components/FileUploadDialog";
import { toast } from "sonner";
import { z } from "zod";

const contactSchema = z.object({
  name: z.string().trim().min(2, "Name must be at least 2 characters").max(100),
  email: z.string().trim().email("Invalid email address").max(255),
  subject: z.string().trim().min(3, "Subject must be at least 3 characters").max(200),
  message: z.string().trim().min(10, "Message must be at least 10 characters").max(1000),
});

const Users = () => {
  const [addUserDialogOpen, setAddUserDialogOpen] = useState(false);
  const [bulkUploadDialogOpen, setBulkUploadDialogOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [contactForm, setContactForm] = useState({ name: "", email: "", subject: "", message: "" });
  const [contactErrors, setContactErrors] = useState<Record<string, string>>({});
  const [submitting, setSubmitting] = useState(false);

  const handleContactSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    try {
      contactSchema.parse(contactForm);
      setContactErrors({});
      
      setSubmitting(true);
      await new Promise(resolve => setTimeout(resolve, 1500));
      
      toast.success("Message sent successfully! We'll get back to you soon.");
      setContactForm({ name: "", email: "", subject: "", message: "" });
      setSubmitting(false);
    } catch (error) {
      if (error instanceof z.ZodError) {
        const newErrors: Record<string, string> = {};
        error.issues.forEach((err) => {
          if (err.path[0]) {
            newErrors[err.path[0].toString()] = err.message;
          }
        });
        setContactErrors(newErrors);
      }
      setSubmitting(false);
    }
  };

  const teamMembers = [
    { name: "Dr. Sarah Chen", role: "Administrator", department: "Academic Affairs", email: "s.chen@institution.edu" },
    { name: "Michael Rodriguez", role: "IT Director", department: "Information Technology", email: "m.rodriguez@institution.edu" },
    { name: "Jennifer Park", role: "Compliance Officer", department: "Legal & Compliance", email: "j.park@institution.edu" },
    { name: "David Thompson", role: "Records Manager", department: "Administration", email: "d.thompson@institution.edu" },
  ];

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      
      {/* Header Section */}
      <section id="header" className="bg-gradient-to-br from-primary to-accent py-16">
        <div className="container mx-auto px-4">
          <h1 className="text-4xl md:text-5xl font-bold text-primary-foreground mb-4">
            User Management
          </h1>
          <p className="text-xl text-primary-foreground/90 max-w-3xl">
            Manage user accounts, permissions, and institutional access across the platform
          </p>
        </div>
      </section>

      {/* Features List Section */}
      <section id="features" className="py-12 bg-muted/30">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-3 gap-6">
            <Card>
              <CardHeader>
                <Upload className="h-10 w-10 text-primary mb-3" />
                <CardTitle>User File Upload</CardTitle>
                <CardDescription>
                  Bulk user import with CSV/Excel support and automatic role assignment
                </CardDescription>
              </CardHeader>
            </Card>

            <Card>
              <CardHeader>
                <Shield className="h-10 w-10 text-primary mb-3" />
                <CardTitle>Access Controls</CardTitle>
                <CardDescription>
                  Granular permission management with role-based access control
                </CardDescription>
              </CardHeader>
            </Card>

            <Card>
              <CardHeader>
                <Building className="h-10 w-10 text-primary mb-3" />
                <CardTitle>Designation</CardTitle>
                <CardDescription>
                  Department and role assignment with hierarchical permissions
                </CardDescription>
              </CardHeader>
            </Card>
          </div>
        </div>
      </section>

      {/* User Management Section */}
      <section className="py-12">
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-between mb-8">
            <h2 className="text-3xl font-bold text-foreground">User Directory</h2>
            <Button className="gap-2" onClick={() => setAddUserDialogOpen(true)}>
              <UserPlus className="h-4 w-4" />
              Add New User
            </Button>
          </div>

          <Card className="mb-8">
            <CardHeader>
              <div className="flex flex-col md:flex-row gap-4">
                <div className="relative flex-1">
                  <Search className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                  <Input 
                    placeholder="Search users by name, email, or department..." 
                    className="pl-10"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                  />
                </div>
                <Button variant="outline" onClick={() => toast.info("Role filter coming soon")}>
                  <Shield className="h-4 w-4 mr-2" />
                  Filter by Role
                </Button>
              </div>
            </CardHeader>
          </Card>

          <div className="grid gap-4">
            {[
              { name: "Emily Watson", role: "Administrator", department: "IT", email: "e.watson@inst.edu", status: "Active" },
              { name: "Robert Kim", role: "Editor", department: "Academic", email: "r.kim@inst.edu", status: "Active" },
              { name: "Lisa Martinez", role: "Viewer", department: "HR", email: "l.martinez@inst.edu", status: "Active" },
              { name: "James Anderson", role: "Editor", department: "Finance", email: "j.anderson@inst.edu", status: "Pending" },
            ].map((user) => (
              <Card key={user.email} className="hover:shadow-lg transition-shadow">
                <CardContent className="pt-6">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-4">
                      <div className="h-12 w-12 rounded-full bg-gradient-to-br from-primary to-accent flex items-center justify-center text-primary-foreground font-semibold">
                        {user.name.split(' ').map(n => n[0]).join('')}
                      </div>
                      <div>
                        <p className="font-semibold text-lg">{user.name}</p>
                        <div className="flex items-center gap-2 text-sm text-muted-foreground">
                          <Mail className="h-3 w-3" />
                          {user.email}
                        </div>
                      </div>
                    </div>
                    <div className="flex items-center gap-4">
                      <div className="text-right">
                        <Badge variant="secondary">{user.role}</Badge>
                        <p className="text-sm text-muted-foreground mt-1">{user.department}</p>
                      </div>
                      <Badge variant={user.status === "Active" ? "default" : "outline"}>
                        {user.status}
                      </Badge>
                      <Button variant="outline" size="sm" onClick={() => toast.info(`Editing ${user.name}`)}>Edit</Button>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* User File Upload Section */}
      <section id="user-file-upload" className="py-12 bg-muted/30">
        <div className="container mx-auto px-4 max-w-4xl">
          <Card className="border-2 border-primary/20">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Upload className="h-6 w-6 text-primary" />
                Bulk User Import
              </CardTitle>
              <CardDescription>
                Upload CSV or Excel file to add multiple users at once
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div 
                className="border-2 border-dashed border-border rounded-lg p-12 text-center hover:border-primary transition-colors cursor-pointer"
                onClick={() => setBulkUploadDialogOpen(true)}
              >
                <Upload className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
                <p className="text-lg font-medium text-foreground mb-2">Drop CSV/Excel file here</p>
                <p className="text-sm text-muted-foreground">Required columns: Name, Email, Role, Department</p>
              </div>
              <div className="flex gap-4">
                <Button variant="outline" className="flex-1" onClick={() => toast.success("Template downloaded")}>
                  Download Template
                </Button>
                <Button className="flex-1" onClick={() => setBulkUploadDialogOpen(true)}>Upload File</Button>
              </div>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* Access Controls & Designation Section */}
      <section id="access-controls" className="py-12">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-2 gap-8">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Shield className="h-6 w-6 text-primary" />
                  Access Control Levels
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                {[
                  { level: "Administrator", count: 8, description: "Full system access" },
                  { level: "Editor", count: 43, description: "Create and modify records" },
                  { level: "Viewer", count: 87, description: "Read-only access" },
                ].map((level) => (
                  <div key={level.level} className="flex items-center justify-between p-4 border rounded-lg hover:bg-muted/50 transition-colors cursor-pointer" onClick={() => toast.info(`Viewing ${level.level} users`)}>
                    <div>
                      <p className="font-semibold">{level.level}</p>
                      <p className="text-sm text-muted-foreground">{level.description}</p>
                    </div>
                    <Badge variant="secondary">{level.count} users</Badge>
                  </div>
                ))}
              </CardContent>
            </Card>

            <Card id="designation">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Building className="h-6 w-6 text-primary" />
                  Department Assignments
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                {[
                  { dept: "Information Technology", count: 34 },
                  { dept: "Academic Affairs", count: 52 },
                  { dept: "Human Resources", count: 23 },
                ].map((dept) => (
                  <div key={dept.dept} className="flex items-center justify-between p-4 border rounded-lg hover:bg-muted/50 transition-colors cursor-pointer" onClick={() => toast.info(`Viewing ${dept.dept} users`)}>
                    <p className="font-semibold">{dept.dept}</p>
                    <Badge variant="secondary">{dept.count} users</Badge>
                  </div>
                ))}
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section id="faq" className="py-12 bg-muted/30">
        <div className="container mx-auto px-4 max-w-3xl">
          <h2 className="text-3xl font-bold text-foreground mb-8 text-center">Frequently Asked Questions</h2>
          <Accordion type="single" collapsible className="space-y-4">
            <AccordionItem value="item-1" className="bg-card border rounded-lg px-6">
              <AccordionTrigger>How do I add a new user?</AccordionTrigger>
              <AccordionContent className="text-muted-foreground">
                Click the "Add New User" button, fill in their institutional email, assign a role and department, 
                and they'll receive an email invitation to set up their account.
              </AccordionContent>
            </AccordionItem>

            <AccordionItem value="item-2" className="bg-card border rounded-lg px-6">
              <AccordionTrigger>Can I import multiple users at once?</AccordionTrigger>
              <AccordionContent className="text-muted-foreground">
                Yes, use the bulk import feature with a CSV or Excel file. Download our template to ensure 
                proper formatting.
              </AccordionContent>
            </AccordionItem>

            <AccordionItem value="item-3" className="bg-card border rounded-lg px-6">
              <AccordionTrigger>How are permissions managed?</AccordionTrigger>
              <AccordionContent className="text-muted-foreground">
                Permissions are role-based (Administrator, Editor, Viewer) and can be further restricted 
                by department and file category.
              </AccordionContent>
            </AccordionItem>
          </Accordion>
        </div>
      </section>

      {/* Team Section */}
      <section id="team" className="py-12">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-foreground mb-8 text-center">System Administrators</h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-6xl mx-auto">
            {teamMembers.map((member) => (
              <Card key={member.email} className="text-center">
                <CardHeader>
                  <div className="h-20 w-20 rounded-full bg-gradient-to-br from-primary to-accent flex items-center justify-center text-primary-foreground font-semibold text-2xl mx-auto mb-4">
                    {member.name.split(' ').map(n => n[0]).join('')}
                  </div>
                  <CardTitle className="text-lg">{member.name}</CardTitle>
                  <CardDescription>{member.role}</CardDescription>
                  <p className="text-sm text-muted-foreground">{member.department}</p>
                </CardHeader>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Form Section */}
      <section id="contact" className="py-12 bg-muted/30">
        <div className="container mx-auto px-4 max-w-2xl">
          <Card>
            <CardHeader>
              <CardTitle>Contact User Management Team</CardTitle>
              <CardDescription>Have questions about user accounts or permissions?</CardDescription>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleContactSubmit} className="space-y-4">
                <div>
                  <Input 
                    placeholder="Your Name" 
                    value={contactForm.name}
                    onChange={(e) => setContactForm({ ...contactForm, name: e.target.value })}
                  />
                  {contactErrors.name && <p className="text-sm text-destructive mt-1">{contactErrors.name}</p>}
                </div>
                
                <div>
                  <Input 
                    type="email" 
                    placeholder="Your Email"
                    value={contactForm.email}
                    onChange={(e) => setContactForm({ ...contactForm, email: e.target.value })}
                  />
                  {contactErrors.email && <p className="text-sm text-destructive mt-1">{contactErrors.email}</p>}
                </div>
                
                <div>
                  <Input 
                    placeholder="Subject"
                    value={contactForm.subject}
                    onChange={(e) => setContactForm({ ...contactForm, subject: e.target.value })}
                  />
                  {contactErrors.subject && <p className="text-sm text-destructive mt-1">{contactErrors.subject}</p>}
                </div>
                
                <div>
                  <Textarea 
                    placeholder="Your message..."
                    className="min-h-[120px] resize-none"
                    value={contactForm.message}
                    onChange={(e) => setContactForm({ ...contactForm, message: e.target.value })}
                  />
                  {contactErrors.message && <p className="text-sm text-destructive mt-1">{contactErrors.message}</p>}
                </div>
                
                <Button type="submit" className="w-full" disabled={submitting}>
                  {submitting ? "Sending..." : "Send Message"}
                </Button>
              </form>
            </CardContent>
          </Card>
        </div>
      </section>

      <Footer />
      
      <AddUserDialog open={addUserDialogOpen} onOpenChange={setAddUserDialogOpen} />
      <FileUploadDialog open={bulkUploadDialogOpen} onOpenChange={setBulkUploadDialogOpen} />
    </div>
  );
};

export default Users;
