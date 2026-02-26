import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '@/contexts/AuthContext';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { ArrowRight, BookOpen } from 'lucide-react';

const Login = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    const success = await login(email, password);
    setLoading(false);
    if (success) {
      navigate('/dashboard');
    } else {
      setError('Invalid credentials. Try a demo account below.');
    }
  };

  const demoAccounts = [
    { role: 'Admin', email: 'admin@edumanage.com' },
    { role: 'Instructor', email: 'instructor@edumanage.com' },
    { role: 'Student', email: 'student@edumanage.com' },
    { role: 'Content Creator', email: 'creator@edumanage.com' },
  ];

  return (
    <div className="flex min-h-screen bg-background">
      {/* Left panel */}
      <div className="hidden lg:flex lg:w-1/2 bg-gradient-to-b from-primary to-primary/50 text-white flex-col justify-between p-12">
        <div>
          <h1 className="flex items-center gap-2 text-3xl font-bold">
            <BookOpen className="w-8 h-8" />
            LEARNEDU
          </h1>
          <p className="mt-6 text-lg text-white/90">
            Empower learning, unlock potential. Master new skills with interactive courses, expert instructors, and a supportive community. Your journey to excellence starts here.
          </p>
        </div>
        <div className="text-sm text-white/70">
          <p>© 2026 LEARNEDU. All rights reserved.</p>
        </div>
      </div>

      {/* Right panel */}
      <div className="flex-1 flex items-center justify-center p-6">
        <Card className="w-full max-w-md shadow-card">
          <CardHeader>
            <CardTitle className="text-2xl font-display">
              LEARNEDU
            </CardTitle>

            <CardDescription>
              <p className="text-base font-medium text-foreground mt-4">Welcome back</p>
              <p className="text-muted-foreground">Sign in to your account to continue</p>
            </CardDescription>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="email">Email</Label>
                <Input
                  id="email"
                  type="email"
                  placeholder="name@example.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="password">Password</Label>
                <Input
                  id="password"
                  type="password"
                  placeholder="••••••••"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                />
              </div>

              {error && <p className="text-sm text-destructive">{error}</p>}

              <Button type="submit" className="w-full" disabled={loading}>
                {loading ? 'Signing in...' : 'Sign In'}
                {!loading && <ArrowRight className="w-4 h-4 ml-2" />}
              </Button>
            </form>

            <div className="mt-6 space-y-2">
              <p className="text-sm text-muted-foreground font-medium">Quick demo access</p>
              <div className="grid grid-cols-2 gap-2">
                {demoAccounts.map(acc => (
                  <Button
                    key={acc.email}
                    type="button"
                    variant="outline"
                    onClick={() => { setEmail(acc.email); setPassword('demo123'); }}
                  >
                    {acc.role}
                  </Button>
                ))}
              </div>
            </div>

            <div className="mt-6 text-center text-sm">
              Don't have an account?{' '}
              <Link to="/register" className="text-primary hover:underline">
                Sign up
              </Link>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default Login;
