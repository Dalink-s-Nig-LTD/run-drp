import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { LogOut, CheckCircle, Home } from "lucide-react";
import { Link } from "react-router-dom";
import { useEffect } from "react";

const SignOut = () => {
  useEffect(() => {
    // In a real implementation, this would clear authentication tokens
    // For now, it's a placeholder for the sign-out logic
    console.log("User signed out");
  }, []);

  return (
    <div className="min-h-screen bg-background flex flex-col">
      <Navbar />
      
      <div className="flex-1 flex items-center justify-center py-12 px-4">
        <Card className="w-full max-w-md border-2 text-center">
          <CardHeader className="space-y-4">
            <div className="mx-auto h-16 w-16 rounded-full bg-gradient-to-br from-primary to-accent flex items-center justify-center">
              <CheckCircle className="h-8 w-8 text-primary-foreground" />
            </div>
            <CardTitle className="text-3xl">Successfully Signed Out</CardTitle>
            <CardDescription className="text-base">
              You have been securely logged out of the Digital Records Protocol system
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="p-6 bg-muted/50 rounded-lg">
              <LogOut className="h-12 w-12 text-primary mx-auto mb-3" />
              <p className="text-sm text-muted-foreground">
                Your session has been terminated and all authentication tokens have been cleared. 
                For your security, please close this browser window if you're on a shared device.
              </p>
            </div>

            <div className="pt-4 space-y-3">
              <Button className="w-full h-11" size="lg" asChild>
                <Link to="/auth/sign-in">Sign In Again</Link>
              </Button>
              
              <Button variant="outline" className="w-full h-11" size="lg" asChild>
                <Link to="/">
                  <Home className="h-4 w-4 mr-2" />
                  Return to Home
                </Link>
              </Button>
            </div>

            <div className="pt-6 border-t">
              <p className="text-sm text-muted-foreground">
                Need help? <Link to="#" className="text-primary hover:underline">Contact Support</Link>
              </p>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Security Notice */}
      <section className="py-8 bg-muted/30 border-t">
        <div className="container mx-auto px-4 max-w-4xl">
          <div className="text-center space-y-4">
            <h3 className="font-semibold text-foreground">Security Best Practices</h3>
            <div className="grid md:grid-cols-3 gap-6">
              <div className="space-y-2">
                <p className="font-medium text-sm">Regular Sign Out</p>
                <p className="text-sm text-muted-foreground">
                  Always sign out when using shared or public computers
                </p>
              </div>
              <div className="space-y-2">
                <p className="font-medium text-sm">Secure Passwords</p>
                <p className="text-sm text-muted-foreground">
                  Use unique, complex passwords for your account
                </p>
              </div>
              <div className="space-y-2">
                <p className="font-medium text-sm">Report Issues</p>
                <p className="text-sm text-muted-foreground">
                  Contact IT immediately if you notice suspicious activity
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default SignOut;
