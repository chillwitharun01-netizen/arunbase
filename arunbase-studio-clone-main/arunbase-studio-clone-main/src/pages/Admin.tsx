import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { toast } from "sonner";

const Admin = () => {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [credentials, setCredentials] = useState({ username: "", password: "" });

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (credentials.username === "dhanwanti890" && credentials.password === "dhanwantipro890") {
      setIsLoggedIn(true);
      toast.success("Successfully logged in!");
    } else {
      toast.error("Invalid credentials");
    }
  };

  const handleLogout = () => {
    setIsLoggedIn(false);
    setCredentials({ username: "", password: "" });
    toast.info("Logged out successfully");
  };

  if (!isLoggedIn) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-muted/30 px-4">
        <Card className="w-full max-w-md shadow-xl">
          <CardHeader className="text-center">
            <CardTitle className="text-3xl font-bold">
              Admin <span className="gradient-text">Login</span>
            </CardTitle>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleLogin} className="space-y-6">
              <div>
                <label htmlFor="username" className="block text-sm font-medium mb-2">
                  Username
                </label>
                <Input
                  id="username"
                  type="text"
                  placeholder="Enter username"
                  value={credentials.username}
                  onChange={(e) => setCredentials({ ...credentials, username: e.target.value })}
                  required
                  className="h-12"
                />
              </div>

              <div>
                <label htmlFor="password" className="block text-sm font-medium mb-2">
                  Password
                </label>
                <Input
                  id="password"
                  type="password"
                  placeholder="Enter password"
                  value={credentials.password}
                  onChange={(e) => setCredentials({ ...credentials, password: e.target.value })}
                  required
                  className="h-12"
                />
              </div>

              <Button
                type="submit"
                className="w-full bg-gradient-to-r from-primary via-secondary to-accent text-white font-semibold h-12"
              >
                Login
              </Button>
            </form>
          </CardContent>
        </Card>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-muted/30 py-12 px-4">
      <div className="container mx-auto max-w-6xl">
        <div className="flex justify-between items-center mb-8">
          <h1 className="text-4xl font-bold">
            Admin <span className="gradient-text">Dashboard</span>
          </h1>
          <Button onClick={handleLogout} variant="outline">
            Logout
          </Button>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          {/* Hero Images Management */}
          <Card className="shadow-xl">
            <CardHeader>
              <CardTitle>Hero Slider Images</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-muted-foreground mb-4">
                Upload or update images for the hero section slider.
              </p>
              <Input type="file" accept="image/*" className="mb-4" />
              <Button className="w-full bg-primary">Upload Image</Button>
            </CardContent>
          </Card>

          {/* Portfolio Management */}
          <Card className="shadow-xl">
            <CardHeader>
              <CardTitle>Portfolio Items</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-muted-foreground mb-4">
                Add or remove portfolio projects.
              </p>
              <Button className="w-full bg-secondary text-white">Manage Portfolio</Button>
            </CardContent>
          </Card>

          {/* Testimonials Management */}
          <Card className="shadow-xl">
            <CardHeader>
              <CardTitle>Testimonials</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-muted-foreground mb-4">
                Update client testimonials and reviews.
              </p>
              <Button className="w-full bg-accent text-white">Manage Testimonials</Button>
            </CardContent>
          </Card>

          {/* Settings */}
          <Card className="shadow-xl">
            <CardHeader>
              <CardTitle>Settings</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-muted-foreground mb-4">
                Configure site settings and contact information.
              </p>
              <Button className="w-full bg-gradient-to-r from-primary via-secondary to-accent text-white">
                Update Settings
              </Button>
            </CardContent>
          </Card>
        </div>

        <div className="mt-8">
          <Card className="shadow-xl">
            <CardHeader>
              <CardTitle>Quick Stats</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                <div className="text-center p-4 bg-muted/50 rounded-lg">
                  <p className="text-3xl font-bold gradient-text">500+</p>
                  <p className="text-sm text-muted-foreground">Total Projects</p>
                </div>
                <div className="text-center p-4 bg-muted/50 rounded-lg">
                  <p className="text-3xl font-bold gradient-text">300+</p>
                  <p className="text-sm text-muted-foreground">Happy Clients</p>
                </div>
                <div className="text-center p-4 bg-muted/50 rounded-lg">
                  <p className="text-3xl font-bold gradient-text">50+</p>
                  <p className="text-sm text-muted-foreground">Active Projects</p>
                </div>
                <div className="text-center p-4 bg-muted/50 rounded-lg">
                  <p className="text-3xl font-bold gradient-text">5+</p>
                  <p className="text-sm text-muted-foreground">Years Experience</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
};

export default Admin;
