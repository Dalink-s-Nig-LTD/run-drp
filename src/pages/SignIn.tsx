import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Mail, Lock, Building } from "lucide-react";

const SignIn = () => {
  return (
    <div className="min-h-screen bg-background flex flex-col">
      <Navbar />
      
      <div className="flex-1 flex items-center justify-center py-12 px-4">
        <Card className="w-full max-w-md border-2">
          <CardHeader className="text-center space-y-4">
            <div className="mx-auto h-16 w-16 rounded-full bg-gradient-to-br from-primary to-accent flex items-center justify-center">
              <Building className="h-8 w-8 text-primary-foreground" />
            </div>
            <CardTitle className="text-3xl">Institutional Sign In</CardTitle>
            <CardDescription>
              Access your secure digital records dashboard using your institutional email
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="space-y-2">
              <Label htmlFor="email" className="flex items-center gap-2">
                <Mail className="h-4 w-4" />
                Institutional Email
              </Label>
              <Input
                id="email"
                type="email"
                placeholder="your.name@institution.edu"
                className="h-11"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="password" className="flex items-center gap-2">
                <Lock className="h-4 w-4" />
                Password
              </Label>
              <Input
                id="password"
                type="password"
                placeholder="Enter your password"
                className="h-11"
              />
            </div>

            <div className="flex items-center justify-between text-sm">
              <label className="flex items-center gap-2 cursor-pointer">
                <input type="checkbox" className="rounded" />
                <span className="text-muted-foreground">Remember me</span>
              </label>
              <Button variant="link" className="p-0 h-auto">
                Forgot password?
              </Button>
            </div>

            <Button className="w-full h-11 text-base" size="lg">
              Sign In
            </Button>

            <div className="relative my-6">
              <div className="absolute inset-0 flex items-center">
                <div className="w-full border-t border-border"></div>
              </div>
              <div className="relative flex justify-center text-sm">
                <span className="bg-card px-4 text-muted-foreground">Or continue with</span>
              </div>
            </div>

            <Button variant="outline" className="w-full h-11" size="lg">
              <Mail className="h-5 w-5 mr-2" />
              Sign in with Institutional SSO
            </Button>

            <div className="pt-4 border-t border-border">
              <p className="text-sm text-muted-foreground text-center">
                Don't have access?{" "}
                <Button variant="link" className="p-0 h-auto">
                  Request Account
                </Button>
              </p>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Security Notice */}
      <section className="py-8 bg-muted/30 border-t">
        <div className="container mx-auto px-4 max-w-4xl">
          <div className="grid md:grid-cols-3 gap-6 text-center">
            <div>
              <Lock className="h-8 w-8 text-primary mx-auto mb-2" />
              <p className="font-semibold mb-1">256-bit Encryption</p>
              <p className="text-sm text-muted-foreground">Bank-level security</p>
            </div>
            <div>
              <Mail className="h-8 w-8 text-primary mx-auto mb-2" />
              <p className="font-semibold mb-1">Verified Email</p>
              <p className="text-sm text-muted-foreground">Institutional domains only</p>
            </div>
            <div>
              <Building className="h-8 w-8 text-primary mx-auto mb-2" />
              <p className="font-semibold mb-1">Compliance Ready</p>
              <p className="text-sm text-muted-foreground">FERPA & GDPR compliant</p>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default SignIn;
