import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Calendar, User, ArrowRight } from "lucide-react";

const Blog = () => {
  const posts = [
    {
      title: "Best Practices for Digital Record Management",
      excerpt: "Learn essential strategies for organizing and maintaining digital records in institutional settings...",
      author: "Dr. Sarah Chen",
      date: "January 15, 2024",
      category: "Best Practices"
    },
    {
      title: "Understanding Access Control Policies",
      excerpt: "A comprehensive guide to implementing effective access control systems for sensitive documents...",
      author: "Michael Rodriguez",
      date: "January 12, 2024",
      category: "Security"
    },
    {
      title: "Compliance and Audit Trail Requirements",
      excerpt: "Navigate the complex landscape of regulatory compliance with proper audit trail documentation...",
      author: "Jennifer Park",
      date: "January 10, 2024",
      category: "Compliance"
    },
    {
      title: "Efficient File Categorization Strategies",
      excerpt: "Discover how to create a logical file categorization system that improves searchability...",
      author: "David Thompson",
      date: "January 8, 2024",
      category: "Organization"
    },
    {
      title: "Securing Institutional Data in 2024",
      excerpt: "Latest trends and technologies for protecting sensitive institutional information...",
      author: "Dr. Sarah Chen",
      date: "January 5, 2024",
      category: "Security"
    },
    {
      title: "User Training for Record Management Systems",
      excerpt: "Effective approaches to training staff on digital record management platforms...",
      author: "Michael Rodriguez",
      date: "January 3, 2024",
      category: "Training"
    },
  ];

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      
      {/* Header Section */}
      <section className="bg-gradient-to-br from-primary to-accent py-16">
        <div className="container mx-auto px-4">
          <h1 className="text-4xl md:text-5xl font-bold text-primary-foreground mb-4">
            Resources & Insights
          </h1>
          <p className="text-xl text-primary-foreground/90 max-w-3xl">
            Expert guidance on digital records management, security, and compliance
          </p>
        </div>
      </section>

      {/* Featured Post */}
      <section className="py-12 bg-muted/30">
        <div className="container mx-auto px-4">
          <Card className="border-2 border-primary/20 hover:shadow-xl transition-shadow">
            <CardHeader>
              <div className="flex items-center gap-2 text-sm text-muted-foreground mb-3">
                <span className="bg-primary text-primary-foreground px-3 py-1 rounded-full text-xs font-medium">
                  Featured
                </span>
                <Calendar className="h-4 w-4" />
                <span>January 15, 2024</span>
                <User className="h-4 w-4 ml-2" />
                <span>Dr. Sarah Chen</span>
              </div>
              <CardTitle className="text-3xl mb-3">
                Best Practices for Digital Record Management
              </CardTitle>
              <CardDescription className="text-base">
                Learn essential strategies for organizing and maintaining digital records in institutional 
                settings. This comprehensive guide covers everything from file naming conventions to 
                long-term preservation strategies, ensuring your institution maintains compliance while 
                improving operational efficiency.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <Button className="gap-2">
                Read Full Article
                <ArrowRight className="h-4 w-4" />
              </Button>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* Blog Posts Grid */}
      <section className="py-12">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-foreground mb-8">Latest Articles</h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {posts.map((post, index) => (
              <Card key={index} className="hover:shadow-lg transition-shadow flex flex-col">
                <CardHeader className="flex-1">
                  <div className="flex items-center gap-2 text-sm text-muted-foreground mb-3">
                    <span className="bg-accent/10 text-accent-foreground px-3 py-1 rounded-full text-xs font-medium">
                      {post.category}
                    </span>
                  </div>
                  <CardTitle className="text-xl mb-3">{post.title}</CardTitle>
                  <CardDescription>{post.excerpt}</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="flex items-center gap-4 text-sm text-muted-foreground mb-4">
                    <div className="flex items-center gap-2">
                      <Calendar className="h-4 w-4" />
                      <span>{post.date}</span>
                    </div>
                  </div>
                  <div className="flex items-center gap-2 text-sm text-muted-foreground mb-4">
                    <User className="h-4 w-4" />
                    <span>{post.author}</span>
                  </div>
                  <Button variant="outline" className="w-full gap-2">
                    Read More
                    <ArrowRight className="h-4 w-4" />
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>

          <div className="mt-12 flex justify-center">
            <Button size="lg" variant="outline">
              Load More Articles
            </Button>
          </div>
        </div>
      </section>

      {/* Categories Section */}
      <section className="py-12 bg-muted/30">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-foreground mb-8 text-center">Browse by Category</h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-5xl mx-auto">
            {["Best Practices", "Security", "Compliance", "Training"].map((category) => (
              <Button
                key={category}
                variant="outline"
                className="h-24 text-lg font-semibold hover:bg-primary hover:text-primary-foreground transition-colors"
              >
                {category}
              </Button>
            ))}
          </div>
        </div>
      </section>

      {/* Newsletter Section */}
      <section className="py-16 bg-gradient-to-br from-primary to-accent">
        <div className="container mx-auto px-4 text-center max-w-2xl">
          <h2 className="text-3xl font-bold text-primary-foreground mb-4">
            Stay Updated
          </h2>
          <p className="text-xl text-primary-foreground/90 mb-8">
            Subscribe to receive the latest insights on digital records management
          </p>
          <div className="flex gap-4 max-w-md mx-auto">
            <input
              type="email"
              placeholder="Enter your email"
              className="flex-1 px-4 py-3 rounded-md border-0 focus:outline-none focus:ring-2 focus:ring-accent"
            />
            <Button size="lg" variant="secondary">
              Subscribe
            </Button>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Blog;
