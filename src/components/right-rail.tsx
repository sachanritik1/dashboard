"use client";

import { motion } from "framer-motion";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Sidebar, SidebarContent } from "@/components/ui/sidebar";
import { useIsMobile } from "@/hooks/use-mobile";

function Section({
  title,
  children,
}: {
  title: string;
  children: React.ReactNode;
}) {
  return (
    <Card className="border-none p-0">
      <CardHeader>
        <CardTitle className="text-base">{title}</CardTitle>
      </CardHeader>
      <CardContent className="space-y-3">{children}</CardContent>
    </Card>
  );
}

// Right-anchored sidebar using the shared Sidebar system.
export function RightRail(props: React.ComponentProps<typeof Sidebar>) {
  const isMobile = useIsMobile();
  if (isMobile) return null;
  return (
    <Sidebar side="right" variant="inset" collapsible="offcanvas" {...props}>
      <SidebarContent className="p-2">
        <div className="flex flex-col gap-4">
          <motion.div
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3 }}
          >
            <Section title="Notifications">
              {[1, 2, 3].map((i) => (
                <div key={i} className="flex items-start gap-3 text-sm">
                  <span
                    className="mt-1 size-2 rounded-full bg-primary/70"
                    aria-hidden
                  />
                  <div className="flex-1 leading-tight">
                    You have a bug that needs triage
                    <div className="text-muted-foreground">Just now</div>
                  </div>
                </div>
              ))}
            </Section>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3, delay: 0.05 }}
          >
            <Section title="Activities">
              {[1, 2, 3, 4].map((i) => (
                <div key={i} className="flex items-start gap-3 text-sm">
                  <span
                    className="mt-1 size-2 rounded-full bg-foreground/60 dark:bg-foreground/40"
                    aria-hidden
                  />
                  <div className="flex-1 leading-tight">
                    Modified data in Page X
                    <div className="text-muted-foreground">Today, 11:59 AM</div>
                  </div>
                </div>
              ))}
            </Section>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3, delay: 0.1 }}
          >
            <Section title="Contacts">
              {[
                "Natali Craig",
                "Drew Cano",
                "Orlando Diggs",
                "Andi Lane",
                "Kate Morrison",
              ].map((name, i) => (
                <div key={name} className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <Avatar className="size-7">
                      <AvatarImage
                        alt={name}
                        src={`https://i.pravatar.cc/40?img=${i + 1}`}
                      />
                      <AvatarFallback>{name.slice(0, 2)}</AvatarFallback>
                    </Avatar>
                    <span className="text-sm">{name}</span>
                  </div>
                  <span className="text-muted-foreground text-xs">Online</span>
                </div>
              ))}
            </Section>
          </motion.div>
        </div>
      </SidebarContent>
    </Sidebar>
  );
}
