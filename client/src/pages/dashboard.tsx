import { useQuery } from "@tanstack/react-query";
import { StatCard } from "@/components/stat-card";
import { Users, CheckCircle2, XCircle, Clock, TrendingUp } from "lucide-react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Link } from "wouter";
import type { AttendanceStats, StudentWithAttendance } from "@shared/schema";
import { Skeleton } from "@/components/ui/skeleton";
import { Badge } from "@/components/ui/badge";

export default function Dashboard() {
  const { data: stats, isLoading: statsLoading } = useQuery<AttendanceStats>({
    queryKey: ["/api/stats"],
  });

  const { data: recentStudents, isLoading: studentsLoading } = useQuery<StudentWithAttendance[]>({
    queryKey: ["/api/students/recent"],
  });

  if (statsLoading || studentsLoading) {
    return (
      <div className="space-y-6">
        <div>
          <Skeleton className="h-10 w-64 mb-2" />
          <Skeleton className="h-5 w-96" />
        </div>
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
          {[1, 2, 3, 4].map((i) => (
            <Skeleton key={i} className="h-36" />
          ))}
        </div>
      </div>
    );
  }

  const getStatusColor = (status: string) => {
    switch (status) {
      case "present":
        return "bg-chart-2/10 text-chart-2 border-chart-2/20";
      case "absent":
        return "bg-destructive/10 text-destructive border-destructive/20";
      case "late":
        return "bg-chart-4/10 text-chart-4 border-chart-4/20";
      default:
        return "bg-muted text-muted-foreground";
    }
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-foreground">Dashboard</h1>
        <p className="text-muted-foreground mt-1">
          Overview of today's attendance and student statistics
        </p>
      </div>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <StatCard
          title="Total Students"
          value={stats?.totalStudents || 0}
          icon={Users}
          description="Registered students"
        />
        <StatCard
          title="Present Today"
          value={stats?.presentToday || 0}
          icon={CheckCircle2}
          description="Students marked present"
        />
        <StatCard
          title="Absent Today"
          value={stats?.absentToday || 0}
          icon={XCircle}
          description="Students marked absent"
        />
        <StatCard
          title="Attendance Rate"
          value={`${stats?.attendanceRate?.toFixed(1) || 0}%`}
          icon={TrendingUp}
          description="Overall attendance"
        />
      </div>

      <div className="grid gap-6 md:grid-cols-2">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between gap-2 space-y-0 pb-4">
            <div>
              <CardTitle>Quick Actions</CardTitle>
              <CardDescription>Common tasks and shortcuts</CardDescription>
            </div>
          </CardHeader>
          <CardContent className="space-y-3">
            <Link href="/attendance">
              <Button className="w-full justify-start" size="lg" data-testid="button-mark-attendance">
                <ClipboardCheck className="mr-2 h-5 w-5" />
                Mark Attendance
              </Button>
            </Link>
            <Link href="/students">
              <Button variant="outline" className="w-full justify-start" size="lg" data-testid="button-view-students">
                <Users className="mr-2 h-5 w-5" />
                View All Students
              </Button>
            </Link>
            <Link href="/reports">
              <Button variant="outline" className="w-full justify-start" size="lg" data-testid="button-view-reports">
                <BarChart3 className="mr-2 h-5 w-5" />
                View Reports
              </Button>
            </Link>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Recent Activity</CardTitle>
            <CardDescription>Latest attendance updates</CardDescription>
          </CardHeader>
          <CardContent>
            {recentStudents && recentStudents.length > 0 ? (
              <div className="space-y-3">
                {recentStudents.slice(0, 5).map((student) => (
                  <div
                    key={student.id}
                    className="flex items-center justify-between rounded-md p-3 hover-elevate"
                    data-testid={`row-recent-student-${student.id}`}
                  >
                    <div className="flex-1 min-w-0">
                      <p className="font-medium text-foreground truncate">
                        {student.name}
                      </p>
                      <p className="text-sm text-muted-foreground">
                        {student.grade} - {student.class}
                      </p>
                    </div>
                    {student.lastAttendance && (
                      <Badge
                        variant="outline"
                        className={getStatusColor(student.lastAttendance.status)}
                        data-testid={`badge-status-${student.id}`}
                      >
                        {student.lastAttendance.status}
                      </Badge>
                    )}
                  </div>
                ))}
              </div>
            ) : (
              <div className="flex flex-col items-center justify-center py-8 text-center">
                <Clock className="h-12 w-12 text-muted-foreground/50 mb-3" />
                <p className="text-sm text-muted-foreground">No recent activity</p>
                <p className="text-xs text-muted-foreground">
                  Start marking attendance to see updates here
                </p>
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}

import { ClipboardCheck, BarChart3 } from "lucide-react";
