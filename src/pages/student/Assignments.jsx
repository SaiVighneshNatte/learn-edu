import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from '@/components/ui/dialog';
import { Label } from '@/components/ui/label';
import { FileText, Upload } from 'lucide-react';
import { demoAssignments, demoCourses, demoSubmissions } from '@/data/mock-data';
import { useAuth } from '@/contexts/AuthContext';
import { useToast } from '@/hooks/use-toast';

const Assignments = () => {
  const { user } = useAuth();
  const { toast } = useToast();
  const [submittedIds, setSubmittedIds] = useState(
    new Set(demoSubmissions.filter(s => s.studentId === user?.id).map(s => s.assignmentId))
  );
  const [submitting, setSubmitting] = useState(null);
  const [submissionText, setSubmissionText] = useState('');

  const handleSubmit = (assignmentId) => {
    setSubmittedIds(prev => new Set(prev).add(assignmentId));
    setSubmitting(null);
    setSubmissionText('');
    toast({ title: 'Assignment Submitted!', description: 'Your submission has been received.' });
  };

  return (
    <div className="container mx-auto py-8">
      <div className="mb-6">
        <h1 className="text-3xl font-bold">Assignments</h1>
        <p className="text-muted-foreground">View and submit your assignments</p>
      </div>

      <div className="space-y-4">
        {demoAssignments.map(assignment => {
          const course = demoCourses.find(c => c.id === assignment.courseId);
          const isSubmitted = submittedIds.has(assignment.id);
          const isPastDue = new Date(assignment.dueDate) < new Date();
          return (
            <Card key={assignment.id}>
              <CardContent className="pt-6">
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-2">
                      <FileText className="h-5 w-5 text-muted-foreground" />
                      <h3 className="text-lg font-semibold">{assignment.title}</h3>
                    </div>
                    <p className="text-sm text-muted-foreground mb-2">{course?.title}</p>
                    <p className="mb-3">{assignment.description}</p>
                    <div className="space-y-1 text-sm text-muted-foreground">
                      <p>Due: {assignment.dueDate}</p>
                      <p>Max Score: {assignment.maxScore}</p>
                    </div>
                  </div>
                  <div className="pl-4">
                    {isSubmitted ? (
                      <div className="text-green-600 font-semibold">✓ Submitted</div>
                    ) : isPastDue ? (
                      <div className="text-red-600 font-semibold">Past Due</div>
                    ) : (
                      <Button onClick={() => setSubmitting(assignment.id)}>
                        <Upload className="h-4 w-4 mr-2" />
                        Submit
                      </Button>
                    )}
                  </div>
                </div>
              </CardContent>
            </Card>
          );
        })}
      </div>

      <Dialog open={!!submitting} onOpenChange={() => setSubmitting(null)}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Submit Assignment</DialogTitle>
          </DialogHeader>
          <div className="space-y-4">
            <div>
              <Label htmlFor="work">Your Work</Label>
              <Textarea
                id="work"
                value={submissionText}
                onChange={(e) => setSubmissionText(e.target.value)}
                rows={5}
                placeholder="Enter your assignment response..."
              />
            </div>
            <p className="text-xs text-muted-foreground">In a production app, you would also upload files here.</p>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setSubmitting(null)}>Cancel</Button>
            <Button onClick={() => submitting && handleSubmit(submitting)}>Submit</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
};

export default Assignments;
