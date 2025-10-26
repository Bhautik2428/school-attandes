import { useState } from "react";
import { useQuery, useMutation } from "@tanstack/react-query";
import { CheckCircle2, XCircle, Clock, Calendar as CalendarIcon } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Calendar } from "@/components/ui/calendar";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import { format } from "date-fns";
import type { Student, InsertAttendance, AttendanceStatus } from "@shared/schema";
import { queryClient, apiRequest } from "@/lib/queryClient";
import { useToast } from "@/hooks/use-toast";
import { Badge } from "@/components/ui/badge";
import { Skeleton } from "@/components/ui/skeleton";

const GRADES = ["Grade 1", "Grade 2", "Grade 3", "Grade 4", "Grade 5", "Grade 6", "Grade 7", "Grade 8", "Grade 9", "Grade 10", "Grade 11", "Grade 12"];
const CLASSES = ["A", "B", "C", "D"];

export default function Attendance() {
  const [selectedDate, setSelectedDate] = useState<Date>(new Date());
  const [selectedGrade, setSelectedGrade] = useState<string>("all");
  const [selectedClass, setSelectedClass] = useState<string>("all");
  const [attendanceMap, setAttendanceMap] = useState<Map<string, AttendanceStatus>>(new Map());
  const { toast } = useToast();

  const { data: students, isLoading } = useQuery<Student[]>({
    queryKey: ["/api/students"],
  });

  const submitMutation = useMutation({
    mutationFn: async (records: InsertAttendance[]) => {
      return await apiRequest("POST", "/api/attendance/bulk", { records });
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/stats"] });
      queryClient.invalidateQueries({ queryKey: ["/api/students/recent"] });
      queryClient.invalidateQueries({ queryKey: ["/api/attendance"] });
      setAttendanceMap(new Map());
      toast({
        title: "Success",
        description: "Attendance recorded successfully",
      });
    },
    onError: () => {
      toast({
        title: "Error",
        description: "Failed to record attendance",
        variant: "destructive",
      });
    },
  });

  const filteredStudents = students?.filter((student) => {
    const matchesGrade = selectedGrade === "all" || student.grade === selectedGrade;
    const matchesClass = selectedClass === "all" || student.class === selectedClass;
    return matchesGrade && matchesClass;
  });

  const setStatus = (studentId: string, status: AttendanceStatus) => {
    setAttendanceMap((prev) => {
      const newMap = new Map(prev);
      newMap.set(studentId, status);
      return newMap;
    });
  };

  const handleSubmit = () => {
    if (attendanceMap.size === 0) {
      toast({
        title: "No attendance marked",
        description: "Please mark attendance for at least one student",
        variant: "destructive",
      });
      return;
    }

    const records: InsertAttendance[] = Array.from(attendanceMap.entries()).map(
      ([studentId, status]) => ({
        studentId,
        date: format(selectedDate, "yyyy-MM-dd"),
        status,
      })
    );

    submitMutation.mutate(records);
  };

  const markedCount = attendanceMap.size;
  const totalCount = filteredStudents?.length || 0;

  if (isLoading) {
    return (
      <div className="space-y-6">
        <Skeleton className="h-10 w-64" />
        <div className="flex gap-4">
          <Skeleton className="h-10 w-48" />
          <Skeleton className="h-10 w-40" />
          <Skeleton className="h-10 w-40" />
        </div>
        <Skeleton className="h-96" />
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-foreground">Mark Attendance</h1>
        <p className="text-muted-foreground mt-1">
          Select a class and mark student attendance
        </p>
      </div>

      <div className="flex flex-wrap gap-4 items-center">
        <Popover>
          <PopoverTrigger asChild>
            <Button variant="outline" data-testid="button-select-date">
              <CalendarIcon className="mr-2 h-4 w-4" />
              {format(selectedDate, "PPP")}
            </Button>
          </PopoverTrigger>
          <PopoverContent className="w-auto p-0">
            <Calendar
              mode="single"
              selected={selectedDate}
              onSelect={(date) => date && setSelectedDate(date)}
              initialFocus
            />
          </PopoverContent>
        </Popover>

        <Select value={selectedGrade} onValueChange={setSelectedGrade}>
          <SelectTrigger className="w-[180px]" data-testid="select-attendance-grade">
            <SelectValue placeholder="Select grade" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All Grades</SelectItem>
            {GRADES.map((grade) => (
              <SelectItem key={grade} value={grade}>
                {grade}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>

        <Select value={selectedClass} onValueChange={setSelectedClass}>
          <SelectTrigger className="w-[180px]" data-testid="select-attendance-class">
            <SelectValue placeholder="Select class" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All Classes</SelectItem>
            {CLASSES.map((cls) => (
              <SelectItem key={cls} value={cls}>
                Class {cls}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      {filteredStudents && filteredStudents.length > 0 ? (
        <Card>
          <CardHeader>
            <div className="flex flex-wrap items-center justify-between gap-4">
              <div>
                <CardTitle>Student List</CardTitle>
                <CardDescription>
                  {markedCount} of {totalCount} students marked
                </CardDescription>
              </div>
              <Button
                onClick={handleSubmit}
                disabled={submitMutation.isPending || markedCount === 0}
                data-testid="button-submit-attendance"
              >
                {submitMutation.isPending ? "Submitting..." : "Submit Attendance"}
              </Button>
            </div>
          </CardHeader>
          <CardContent>
            <div className="space-y-2">
              {filteredStudents.map((student) => {
                const status = attendanceMap.get(student.id);
                return (
                  <div
                    key={student.id}
                    className="flex flex-wrap items-center justify-between gap-4 rounded-md border p-4"
                    data-testid={`row-attendance-${student.id}`}
                  >
                    <div className="flex-1 min-w-[200px]">
                      <p className="font-medium text-foreground" data-testid={`text-attendance-student-${student.id}`}>
                        {student.name}
                      </p>
                      <p className="text-sm text-muted-foreground">
                        {student.studentId} • {student.grade} - Class {student.class}
                      </p>
                    </div>
                    <div className="flex gap-2">
                      <Button
                        variant={status === "present" ? "default" : "outline"}
                        size="sm"
                        onClick={() => setStatus(student.id, "present")}
                        data-testid={`button-present-${student.id}`}
                      >
                        <CheckCircle2 className="mr-1 h-4 w-4" />
                        Present
                      </Button>
                      <Button
                        variant={status === "late" ? "default" : "outline"}
                        size="sm"
                        onClick={() => setStatus(student.id, "late")}
                        data-testid={`button-late-${student.id}`}
                      >
                        <Clock className="mr-1 h-4 w-4" />
                        Late
                      </Button>
                      <Button
                        variant={status === "absent" ? "destructive" : "outline"}
                        size="sm"
                        onClick={() => setStatus(student.id, "absent")}
                        data-testid={`button-absent-${student.id}`}
                      >
                        <XCircle className="mr-1 h-4 w-4" />
                        Absent
                      </Button>
                    </div>
                  </div>
                );
              })}
            </div>
          </CardContent>
        </Card>
      ) : (
        <Card>
          <CardContent className="flex flex-col items-center justify-center py-12">
            <div className="flex h-20 w-20 items-center justify-center rounded-full bg-muted">
              <Clock className="h-10 w-10 text-muted-foreground" />
            </div>
            <h3 className="mt-4 text-lg font-semibold">No students found</h3>
            <p className="text-sm text-muted-foreground mt-1">
              {selectedGrade !== "all" || selectedClass !== "all"
                ? "No students match the selected filters"
                : "Add students to start marking attendance"}
            </p>
          </CardContent>
        </Card>
      )}
    </div>
  );
}
