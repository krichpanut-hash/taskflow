import { useEffect, useState } from "react";
import { CalendarPlus, Moon, Sun } from "lucide-react";
import { AppSidebar } from "@/components/app-sidebar";
import { Button } from "@/components/ui/button";
import { SidebarProvider, SidebarTrigger } from "@/components/ui/sidebar";

export default function AddEvent() {
  const [isDark, setIsDark] = useState(() => {
    if (typeof window !== "undefined") {
      const saved = localStorage.getItem("taskflow-dark-mode");
      return saved !== null ? JSON.parse(saved) : true;
    }
    return true;
  });

  useEffect(() => {
    if (isDark) {
      document.documentElement.classList.add("dark");
    } else {
      document.documentElement.classList.remove("dark");
    }

    localStorage.setItem("taskflow-dark-mode", JSON.stringify(isDark));
  }, [isDark]);

  const style = {
    "--sidebar-width": "20rem",
    "--sidebar-width-icon": "4rem",
  };

  return (
    <SidebarProvider style={style as React.CSSProperties}>
      <div className="flex h-screen w-full bg-background">
        <AppSidebar />

        <div className="flex flex-1 flex-col">
          <header className="flex items-center justify-between p-4 glass border-b border-border/50">
            <div className="flex items-center gap-4">
              <SidebarTrigger data-testid="button-sidebar-toggle" />
              <div className="hidden sm:block">
                <h1 className="text-lg font-semibold text-foreground">
                  Add Event
                </h1>
              </div>
            </div>

            <Button
              size="icon"
              variant="ghost"
              onClick={() => setIsDark(!isDark)}
              className="hover-elevate rounded-full"
              data-testid="button-theme-toggle"
            >
              {isDark ? <Sun className="h-5 w-5" /> : <Moon className="h-5 w-5" />}
            </Button>
          </header>

          <main className="flex-1 overflow-auto">
            <div className="mx-auto flex h-full w-full max-w-4xl items-center justify-center p-6">
              <div
                className="glass w-full rounded-3xl border border-border/50 p-8 md:p-10"
                data-testid="page-add-event"
              >
                <div className="mb-6 flex items-center gap-4">
                  <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-primary/20">
                    <CalendarPlus className="h-7 w-7 text-primary" />
                  </div>
                  <div>
                    <h1 className="text-3xl font-bold text-foreground">Add Event</h1>
                    <p className="text-muted-foreground">
                      หน้านี้เตรียมไว้สำหรับเพิ่มกิจกรรมใหม่จากเมนู Calendar
                    </p>
                  </div>
                </div>

                <div className="rounded-2xl border border-dashed border-border/60 bg-background/40 p-6">
                  <p className="text-sm leading-6 text-muted-foreground">
                    ตอนนี้ผมเพิ่มเมนูและ route สำหรับ `Add Event` ให้แล้ว
                    เพื่อให้เข้าใช้งานจาก sidebar ได้ทันที
                    หากต้องการต่อ ผมสามารถทำฟอร์มเพิ่มกิจกรรมและผูกข้อมูลเข้าปฏิทินให้ได้ครับ
                  </p>
                </div>
              </div>
            </div>
          </main>
        </div>
      </div>
    </SidebarProvider>
  );
}
