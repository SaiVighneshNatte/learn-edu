import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { ClipboardCheck } from 'lucide-react';
import { demoCourses } from '@/data/mock-data';
import { Course } from '@/types/lms';
import { useToast } from '@/hooks/use-toast';

const Approvals = () => {
  const { toast } = useToast();
  const [courses, setCourses] = useState(demoCourses);
  const pendingCourses = courses.filter(c => c.status === 'pending');
  const reviewedCourses = courses.filter(c => c.status === 'approved' || c.status === 'rejected');

  const handleApprove = (id) => {
    const course = courses.find(c => c.id === id);
    setCourses(prev => prev.map(c => c.id === id ? { ...c, status: 'approved' } : c));
    toast({ title: 'Course Approved', description: `"${course?.title}" is now approved.` });
  };

  const handleReject = (id) => {
    const course = courses.find(c => c.id === id);
    setCourses(prev => prev.map(c => c.id === id ? { ...c, status: 'rejected' } : c));
    toast({ title: 'Course Rejected', description: `"${course?.title}" has been rejected.`, variant: 'destructive' });
  };

  return (
    <div className="container mx-auto py-8">
      <div className="mb-6">
        <div className="flex items-center gap-2 mb-2">
          <ClipboardCheck className="h-6 w-6" />
          <h1 className="text-3xl font-bold">Course Approvals</h1>
        </div>
        <p className="text-muted-foreground">Review and approve course submissions</p>
      </div>

      <Card className="mb-6">
        <CardHeader>
          <CardTitle>
             Pending Review ({pendingCourses.length})
          </CardTitle>
        </CardHeader>
        <CardContent>
          {pendingCourses.length === 0 ? (
            <p className="text-muted-foreground">No courses pending review. All caught up! 🎉</p>
          ) : (
            <div className="space-y-4">
              {pendingCourses.map(course => (
                <div key={course.id} className="border rounded-lg p-4">
                  <div className="mb-3">
                    <h3 className="font-semibold text-lg">{course.title}</h3>
                    <p className="text-sm text-muted-foreground">by {course.instructorName} · {course.category}</p>
                    <p className="mt-2">{course.description}</p>
                    <p className="text-xs text-muted-foreground mt-2">{course.lessonCount} lessons · Submitted {course.createdAt}</p>
                  </div>
                  <div className="flex gap-2">
                    <Button className="flex-1" onClick={() => handleApprove(course.id)}>Approve</Button>
                    <Button variant="destructive" className="flex-1" onClick={() => handleReject(course.id)}>Reject</Button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </CardContent>
      </Card>

      {reviewedCourses.length > 0 && (
        <Card>
          <CardHeader>
            <CardTitle>Recently Reviewed</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-2">
              {reviewedCourses.slice(0, 5).map(course => (
                <div key={course.id} className="flex justify-between items-center py-2 border-b last:border-b-0">
                  <div>
                    <p className="font-medium">{course.title}</p>
                    <p className="text-sm text-muted-foreground">by {course.instructorName}</p>
                  </div>
                  <p className={`text-sm font-medium ${course.status === 'approved' ? 'text-green-600' : 'text-red-600'}`}>
                    {course.status}
                  </p>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  );
};

export default Approvals;
