import { useState } from "react";
import { Calendar as CalendarIcon, ChevronLeft, ChevronRight, Plus } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { useQuery } from "@tanstack/react-query";
import { type Task, type Group } from "@shared/schema";

const DAYS = ['อา', 'จ', 'อ', 'พ', 'พฤ', 'ศ', 'ส'];
const MONTHS = [
  'มกราคม', 'กุมภาพันธ์', 'มีนาคม', 'เมษายน', 'พฤษภาคม', 'มิถุนายน',
  'กรกฎาคม', 'สิงหาคม', 'กันยายน', 'ตุลาคม', 'พฤศจิกายน', 'ธันวาคม'
];

export default function Calendar() {
  const [currentDate, setCurrentDate] = useState(new Date());
  
  // Fetch tasks and groups
  const { data: tasks = [] } = useQuery<Task[]>({
    queryKey: ["/api/tasks"],
  });

  const { data: groups = [] } = useQuery<Group[]>({
    queryKey: ["/api/groups"],
  });

  const year = currentDate.getFullYear();
  const month = currentDate.getMonth();
  
  // Get first day of month and number of days
  const firstDayOfMonth = new Date(year, month, 1);
  const lastDayOfMonth = new Date(year, month + 1, 0);
  const firstDayWeekday = firstDayOfMonth.getDay();
  const daysInMonth = lastDayOfMonth.getDate();
  
  // Get previous month's last days to fill the calendar
  const prevMonth = new Date(year, month - 1, 0);
  const daysInPrevMonth = prevMonth.getDate();
  
  const goToPrevMonth = () => {
    setCurrentDate(new Date(year, month - 1, 1));
  };
  
  const goToNextMonth = () => {
    setCurrentDate(new Date(year, month + 1, 1));
  };
  
  const goToToday = () => {
    setCurrentDate(new Date());
  };

  // Get tasks for a specific date
  const getTasksForDate = (date: Date) => {
    return tasks.filter(task => {
      if (!task.dueDate) return false;
      const taskDate = new Date(task.dueDate);
      return taskDate.toDateString() === date.toDateString();
    });
  };

  // Create calendar grid
  const calendarDays = [];
  
  // Previous month's days
  for (let i = firstDayWeekday - 1; i >= 0; i--) {
    const date = new Date(year, month - 1, daysInPrevMonth - i);
    calendarDays.push({
      date,
      isCurrentMonth: false,
      tasks: getTasksForDate(date)
    });
  }
  
  // Current month's days
  for (let day = 1; day <= daysInMonth; day++) {
    const date = new Date(year, month, day);
    calendarDays.push({
      date,
      isCurrentMonth: true,
      tasks: getTasksForDate(date)
    });
  }
  
  // Next month's days to complete the grid
  const totalCells = 42; // 6 weeks * 7 days
  const remainingCells = totalCells - calendarDays.length;
  for (let day = 1; day <= remainingCells; day++) {
    const date = new Date(year, month + 1, day);
    calendarDays.push({
      date,
      isCurrentMonth: false,
      tasks: getTasksForDate(date)
    });
  }

  const isToday = (date: Date) => {
    const today = new Date();
    return date.toDateString() === today.toDateString();
  };

  const getGroupColor = (groupId: string | null) => {
    if (!groupId) return "bg-gray-500/20 text-gray-400";
    const group = groups.find(g => g.id === groupId);
    if (!group) return "bg-gray-500/20 text-gray-400";
    
    const colorMap: Record<string, string> = {
      blue: "bg-blue-500/20 text-blue-400",
      green: "bg-green-500/20 text-green-400", 
      purple: "bg-purple-500/20 text-purple-400",
      red: "bg-red-500/20 text-red-400",
      yellow: "bg-yellow-500/20 text-yellow-400",
      gray: "bg-gray-500/20 text-gray-400"
    };
    
    return colorMap[group.color] || "bg-gray-500/20 text-gray-400";
  };

  return (
    <div className="h-full flex flex-col bg-background" data-testid="container-calendar">
      {/* Header */}
      <div className="p-6 border-b border-border/50">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-3">
              <CalendarIcon className="h-8 w-8 text-primary" />
              <div>
                <h1 className="text-2xl font-bold text-foreground">ปฏิทิน</h1>
                <p className="text-sm text-muted-foreground">ดูงานตามวันที่</p>
              </div>
            </div>
          </div>
          
          <Button 
            onClick={goToToday}
            variant="outline"
            className="hover-elevate"
            data-testid="button-today"
          >
            วันนี้
          </Button>
        </div>
        
        {/* Month Navigation */}
        <div className="flex items-center justify-center gap-4 mt-6">
          <Button
            variant="ghost"
            size="icon"
            onClick={goToPrevMonth}
            className="hover-elevate rounded-full"
            data-testid="button-prev-month"
          >
            <ChevronLeft className="h-5 w-5" />
          </Button>
          
          <h2 className="text-xl font-semibold text-foreground min-w-[200px] text-center">
            {MONTHS[month]} {year}
          </h2>
          
          <Button
            variant="ghost"
            size="icon"
            onClick={goToNextMonth}
            className="hover-elevate rounded-full"
            data-testid="button-next-month"
          >
            <ChevronRight className="h-5 w-5" />
          </Button>
        </div>
      </div>

      {/* Calendar Grid */}
      <div className="flex-1 p-6">
        <div className="glass rounded-xl p-6 h-full">
          {/* Day Headers */}
          <div className="grid grid-cols-7 gap-1 mb-4">
            {DAYS.map((day) => (
              <div key={day} className="p-3 text-center">
                <span className="text-sm font-medium text-muted-foreground">
                  {day}
                </span>
              </div>
            ))}
          </div>
          
          {/* Calendar Days */}
          <div className="grid grid-cols-7 gap-1 h-[calc(100%-60px)]">
            {calendarDays.map((dayInfo, index) => (
              <div
                key={index}
                className={`
                  p-2 border border-border/30 rounded-lg min-h-[100px] relative
                  ${dayInfo.isCurrentMonth ? 'bg-card/30' : 'bg-muted/20'}
                  ${isToday(dayInfo.date) ? 'ring-2 ring-primary/50 bg-primary/10' : ''}
                  hover-elevate transition-colors
                `}
                data-testid={`calendar-day-${dayInfo.date.getDate()}`}
              >
                <div className="flex justify-between items-start mb-2">
                  <span 
                    className={`
                      text-sm font-medium
                      ${dayInfo.isCurrentMonth ? 'text-foreground' : 'text-muted-foreground'}
                      ${isToday(dayInfo.date) ? 'text-primary font-bold' : ''}
                    `}
                  >
                    {dayInfo.date.getDate()}
                  </span>
                  
                  {dayInfo.tasks.length > 0 && (
                    <Badge 
                      variant="secondary" 
                      className="text-xs bg-primary/20 text-primary"
                      data-testid={`badge-tasks-count-${dayInfo.date.getDate()}`}
                    >
                      {dayInfo.tasks.length}
                    </Badge>
                  )}
                </div>
                
                {/* Tasks for this day */}
                <div className="space-y-1">
                  {dayInfo.tasks.slice(0, 3).map((task) => (
                    <div
                      key={task.id}
                      className={`
                        text-xs p-1 rounded text-left truncate
                        ${getGroupColor(task.groupId)}
                        ${task.completed ? 'opacity-60 line-through' : ''}
                      `}
                      title={task.title}
                      data-testid={`task-${task.id}`}
                    >
                      {task.title}
                    </div>
                  ))}
                  
                  {dayInfo.tasks.length > 3 && (
                    <div className="text-xs text-muted-foreground text-center">
                      +{dayInfo.tasks.length - 3} เพิ่มเติม
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}