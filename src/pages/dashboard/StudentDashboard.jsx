import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Progress } from '@/components/ui/progress';
import { BookOpen, Clock, Award, TrendingUp, Bell } from 'lucide-react';
import { demoEnrollments, demoCourses, demoSubmissions, demoNotifications } from '@/data/mock-data';
import { useAuth } from '@/contexts/AuthContext';
import { useNavigate } from 'react-router-dom';

const StudentDashboard = () => {
  const { user } = useAuth();
  const navigate = useNavigate();
  const myEnrollments = demoEnrollments.filter(e => e.userId === user?.id).map(e => ({
    ...e,
    course: demoCourses.find(c => c.id === e.courseId),
  }));

  const avgProgress = myEnrollments.length > 0
    ? Math.round(myEnrollments.reduce((sum, e) => sum + e.progress, 0) / myEnrollments.length)
    : 0;

  const recentGrades = demoSubmissions.filter(s => s.studentId === user?.id && s.status === 'graded');

  return (
    <div className="container mx-auto py-8">
      <div className="mb-6">
        <h1 className="text-3xl font-bold">Welcome back, {user?.name?.split(' ')[0]}!</h1>
        <p className="text-muted-foreground">Track your learning progress</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        {[
          { label: 'Enrolled Courses', value: myEnrollments.length, icon: BookOpen, color: 'text-primary' },
          { label: 'Avg Progress', value: `${avgProgress}%`, icon: TrendingUp, color: 'text-success' },
          { label: 'Assignments Due', value: 2, icon: Clock, color: 'text-warning' },
          { label: 'Certificates', value: 1, icon: Award, color: 'text-accent' },
        ].map((stat, i) => (
          <Card key={i}>
            <CardContent className="pt-6">
              <div className="flex items-start justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">{stat.label}</p>
                  <p className="text-2xl font-bold mt-1">{stat.value}</p>
                </div>
                <stat.icon className={`h-8 w-8 ${stat.color} opacity-50`} />
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2">
          <Card>
            <CardHeader>
              <div className="flex justify-between items-center">
                <CardTitle>Continue Learning</CardTitle>
                <Button variant="outline" onClick={() => navigate('/my-learning')}>View All</Button>
              </div>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {myEnrollments.map(enrollment => (
                  <div key={enrollment.id} onClick={() => navigate('/my-learning')} className="border rounded-lg p-4 cursor-pointer hover:bg-accent transition">
                    <div className="mb-3">
                      <h3 className="font-semibold">{enrollment.course?.title}</h3>
                      <p className="text-sm text-muted-foreground">{enrollment.course?.instructorName} · {enrollment.course?.category}</p>
                    </div>
                    <Progress value={enrollment.progress} className="h-2" />
                    <p className="text-xs text-muted-foreground mt-2">{enrollment.progress}% Complete</p>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>

        <div className="space-y-6">
          <Card>
            <CardHeader>
              <div className="flex justify-between items-center">
                <CardTitle>Recent Grades</CardTitle>
                <Button variant="outline" size="sm" onClick={() => navigate('/grades')}>All Grades</Button>
              </div>
            </CardHeader>
            <CardContent>
              {recentGrades.length === 0 ? (
                <p className="text-sm text-muted-foreground">No graded submissions yet.</p>
              ) : (
                <div className="space-y-3">
                  {recentGrades.map(g => (
                    <div key={g.id} className="text-sm">
                      <p className="font-medium">Assignment #{g.assignmentId.slice(1)}</p>
                      <p className="text-muted-foreground text-xs mt-1">{g.feedback}</p>
                      <p className="font-bold text-lg mt-1">{g.grade}/100</p>
                    </div>
                  ))}
                </div>
              )}
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="pb-3">
              <div className="flex items-center justify-between">
                <CardTitle className="flex items-center gap-2">
                  <Bell className="h-5 w-5" />
                  Recent Notifications
                </CardTitle>
                <Button variant="outline" size="sm" onClick={() => navigate('/notifications')}>View All</Button>
              </div>
            </CardHeader>
            <CardContent>
              <div className="space-y-2">
                {demoNotifications.filter(n => n.userId === user?.id).slice(0, 4).map(n => (
                  <div key={n.id} className="text-sm">
                    <p className="font-medium">{n.title}</p>
                    <p className="text-muted-foreground text-xs">{n.message}</p>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
};

export default StudentDashboard;
