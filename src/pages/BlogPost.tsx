import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Calendar, User, ArrowLeft, Share2, BookmarkPlus } from "lucide-react";
import { Link } from "react-router-dom";

const BlogPost = () => {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      
      {/* Header Section */}
      <section className="bg-gradient-to-br from-primary to-accent py-12">
        <div className="container mx-auto px-4 max-w-4xl">
          <Button variant="outline" className="mb-6 bg-white/10 text-white border-white/20 hover:bg-white/20" asChild>
            <Link to="/blog">
              <ArrowLeft className="h-4 w-4 mr-2" />
              Back to Blog
            </Link>
          </Button>
          
          <Badge className="mb-4">Best Practices</Badge>
          
          <h1 className="text-4xl md:text-5xl font-bold text-primary-foreground mb-6">
            Best Practices for Digital Record Management
          </h1>
          
          <div className="flex flex-wrap items-center gap-6 text-primary-foreground/90">
            <div className="flex items-center gap-2">
              <User className="h-5 w-5" />
              <span>Dr. Sarah Chen</span>
            </div>
            <div className="flex items-center gap-2">
              <Calendar className="h-5 w-5" />
              <span>January 15, 2024</span>
            </div>
            <div className="flex items-center gap-2">
              <span>8 min read</span>
            </div>
          </div>
        </div>
      </section>

      {/* Action Bar */}
      <section className="border-b bg-card sticky top-16 z-40">
        <div className="container mx-auto px-4 max-w-4xl py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <Button variant="outline" size="sm" className="gap-2">
                <Share2 className="h-4 w-4" />
                Share
              </Button>
              <Button variant="outline" size="sm" className="gap-2">
                <BookmarkPlus className="h-4 w-4" />
                Save
              </Button>
            </div>
            <p className="text-sm text-muted-foreground">Last updated: Jan 15, 2024</p>
          </div>
        </div>
      </section>

      {/* Article Content */}
      <article className="py-12">
        <div className="container mx-auto px-4 max-w-4xl">
          <div className="prose prose-lg max-w-none">
            <p className="text-xl text-muted-foreground leading-relaxed mb-8">
              In the modern institutional landscape, effective digital record management has become 
              essential for operational efficiency, regulatory compliance, and long-term preservation. 
              This comprehensive guide explores proven strategies for organizing and maintaining digital 
              records that ensure accessibility, security, and sustainability.
            </p>

            <h2 className="text-3xl font-bold text-foreground mt-12 mb-6">
              1. Establish Clear Naming Conventions
            </h2>
            <p className="text-muted-foreground leading-relaxed mb-6">
              Consistent file naming is the foundation of effective record management. Implement a 
              standardized naming convention that includes relevant metadata such as date, department, 
              document type, and version number. For example:
            </p>
            <Card className="mb-6">
              <CardContent className="pt-6">
                <code className="text-sm bg-muted px-3 py-2 rounded block">
                  2024-01-15_HR_EmployeeContract_v2.pdf
                  <br />
                  2024-Q1_Finance_BudgetReport_Final.xlsx
                </code>
              </CardContent>
            </Card>

            <h2 className="text-3xl font-bold text-foreground mt-12 mb-6">
              2. Implement Hierarchical Folder Structures
            </h2>
            <p className="text-muted-foreground leading-relaxed mb-6">
              Create a logical, hierarchical folder structure that reflects your institution's 
              organizational framework. Start with broad categories and progressively narrow down to 
              specific subcategories. This approach ensures intuitive navigation and reduces search time.
            </p>
            <ul className="space-y-3 mb-6">
              <li className="flex items-start gap-3 text-muted-foreground">
                <span className="text-primary font-bold">•</span>
                <span>Primary level: Department or functional area (HR, Finance, Academic Affairs)</span>
              </li>
              <li className="flex items-start gap-3 text-muted-foreground">
                <span className="text-primary font-bold">•</span>
                <span>Secondary level: Document type or project category</span>
              </li>
              <li className="flex items-start gap-3 text-muted-foreground">
                <span className="text-primary font-bold">•</span>
                <span>Tertiary level: Year or specific initiative</span>
              </li>
            </ul>

            <h2 className="text-3xl font-bold text-foreground mt-12 mb-6">
              3. Leverage Metadata and Tagging
            </h2>
            <p className="text-muted-foreground leading-relaxed mb-6">
              Beyond file names and folder structures, robust metadata enhances searchability and 
              facilitates automated workflows. Key metadata fields should include:
            </p>
            <div className="grid md:grid-cols-2 gap-4 mb-6">
              <Card>
                <CardContent className="pt-6">
                  <h3 className="font-semibold mb-2">Document Properties</h3>
                  <ul className="text-sm text-muted-foreground space-y-1">
                    <li>• Author and contributors</li>
                    <li>• Creation and modification dates</li>
                    <li>• Document status (draft, final)</li>
                    <li>• Retention period</li>
                  </ul>
                </CardContent>
              </Card>
              <Card>
                <CardContent className="pt-6">
                  <h3 className="font-semibold mb-2">Access Control</h3>
                  <ul className="text-sm text-muted-foreground space-y-1">
                    <li>• Security classification</li>
                    <li>• Access permissions</li>
                    <li>• Compliance requirements</li>
                    <li>• Review schedule</li>
                  </ul>
                </CardContent>
              </Card>
            </div>

            <h2 className="text-3xl font-bold text-foreground mt-12 mb-6">
              4. Establish Retention and Disposal Policies
            </h2>
            <p className="text-muted-foreground leading-relaxed mb-6">
              Not all records need to be kept indefinitely. Develop clear retention schedules based on 
              regulatory requirements, legal obligations, and operational needs. Document destruction 
              should be systematic, secure, and fully auditable to maintain compliance and reduce 
              storage costs.
            </p>

            <h2 className="text-3xl font-bold text-foreground mt-12 mb-6">
              5. Implement Version Control
            </h2>
            <p className="text-muted-foreground leading-relaxed mb-6">
              Maintain clear version histories for all critical documents. Version control prevents 
              confusion, enables rollback capabilities, and provides an audit trail of changes. Modern 
              document management systems automate this process, but manual systems should follow 
              consistent versioning conventions (v1.0, v1.1, v2.0).
            </p>

            <h2 className="text-3xl font-bold text-foreground mt-12 mb-6">
              6. Ensure Regular Backups and Disaster Recovery
            </h2>
            <p className="text-muted-foreground leading-relaxed mb-6">
              Implement the 3-2-1 backup rule: maintain three copies of data, on two different media 
              types, with one copy stored offsite. Regular backup verification and documented disaster 
              recovery procedures are essential to protect against data loss.
            </p>

            <h2 className="text-3xl font-bold text-foreground mt-12 mb-6">
              7. Conduct Regular Audits and Training
            </h2>
            <p className="text-muted-foreground leading-relaxed mb-6">
              Periodic audits identify compliance gaps, outdated records, and process improvements. 
              Equally important is ongoing staff training to ensure everyone understands and follows 
              established protocols. Well-trained staff are your first line of defense against data 
              breaches and mismanagement.
            </p>

            <Card className="bg-primary/5 border-primary/20 mt-12">
              <CardContent className="pt-6">
                <h3 className="text-xl font-bold text-foreground mb-4">Key Takeaways</h3>
                <ul className="space-y-3 text-muted-foreground">
                  <li className="flex items-start gap-3">
                    <span className="text-primary font-bold">✓</span>
                    <span>Standardized naming conventions improve findability and consistency</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="text-primary font-bold">✓</span>
                    <span>Hierarchical structures reflect organizational logic</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="text-primary font-bold">✓</span>
                    <span>Metadata and tagging enhance search and automation</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="text-primary font-bold">✓</span>
                    <span>Clear retention policies balance compliance with cost</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="text-primary font-bold">✓</span>
                    <span>Regular audits and training ensure ongoing effectiveness</span>
                  </li>
                </ul>
              </CardContent>
            </Card>
          </div>
        </div>
      </article>

      {/* Author Bio */}
      <section className="py-12 bg-muted/30 border-t">
        <div className="container mx-auto px-4 max-w-4xl">
          <Card>
            <CardContent className="pt-6">
              <div className="flex items-start gap-6">
                <div className="h-20 w-20 rounded-full bg-gradient-to-br from-primary to-accent flex items-center justify-center text-primary-foreground font-semibold text-2xl flex-shrink-0">
                  SC
                </div>
                <div>
                  <h3 className="text-xl font-bold text-foreground mb-2">Dr. Sarah Chen</h3>
                  <p className="text-muted-foreground mb-4">
                    Dr. Chen is a records management specialist with over 15 years of experience in 
                    institutional compliance and digital archiving. She currently serves as Director 
                    of Information Governance at Pacific University.
                  </p>
                  <div className="flex gap-3">
                    <Button variant="outline" size="sm">View Profile</Button>
                    <Button variant="outline" size="sm">More Articles</Button>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* Related Articles */}
      <section className="py-12">
        <div className="container mx-auto px-4 max-w-4xl">
          <h2 className="text-3xl font-bold text-foreground mb-8">Related Articles</h2>
          <div className="grid md:grid-cols-3 gap-6">
            {[
              { title: "Understanding Access Control Policies", category: "Security" },
              { title: "Compliance and Audit Trail Requirements", category: "Compliance" },
              { title: "Efficient File Categorization Strategies", category: "Organization" },
            ].map((article, i) => (
              <Card key={i} className="hover:shadow-lg transition-shadow">
                <CardContent className="pt-6">
                  <Badge className="mb-3" variant="secondary">{article.category}</Badge>
                  <h3 className="font-semibold mb-3">{article.title}</h3>
                  <Button variant="link" className="p-0 h-auto" asChild>
                    <Link to="/blog">Read More →</Link>
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default BlogPost;
