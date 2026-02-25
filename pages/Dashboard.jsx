import React from "react";
import CommentItem from "../components/CommentItem";
import PriorityChip from "../components/PriorityChip";
import StatusBadge from "../components/StatusBadge";
import { FireIcon, MagnifyingGlassIcon, StarIcon } from "@heroicons/react/24/outline";
import { Avatar, Badge, Button, Card, CardBody, CardHeader, Checkbox, Chip, Input, Progress, Select, SelectItem, Tab, Table, TableBody, TableCell, TableColumn, TableHeader, TableRow, Tabs } from "@heroui/react";

export default function Dashboard() {
    const [search, setSearch] = React.useState("");
    const [status, setStatus] = React.useState("all");
    const [tab, setTab] = React.useState("week");
  return (
   <div className="bg-[var(--color-background)] text-[var(--color-text)]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 flex flex-col gap-6">
          <section className="w-full">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
      <div className="lg:col-span-8 grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
      {[
      { label: "Open tasks", value: 24, progress: 60 },
      { label: "In progress", value: 12, progress: 45 },
      { label: "Completed", value: 158, progress: 90 },
      { label: "Blocked", value: 3, progress: 10 }
      ].map((kpi, idx) => (
      <Card key={idx} className="rounded-2xl bg-[var(--color-surface)]/70 border border-[var(--color-border)]">
      <CardHeader className="flex items-center justify-between p-4">
      <span className="text-[var(--color-text)] text-sm font-medium">{kpi.label}</span>
      <Chip size="sm" className="rounded-full bg-[var(--color-primary)]/15 text-[var(--color-primary-light)]">Weekly</Chip>
      </CardHeader>
      <CardBody className="p-4 pt-0 space-y-3">
      <div className="flex items-end justify-between">
      <span className="text-[var(--color-text)] text-2xl font-bold">{kpi.value}</span>
      <FireIcon className="w-5 h-5 text-[var(--color-accent-light)]" />
      </div>
      <Progress value={kpi.progress} aria-label={`${kpi.label} progress`} className="w-full" classNames={{ indicator: "bg-[var(--color-primary)]", track: "bg-[var(--color-border)]" }} />
      </CardBody>
      </Card>
      ))}
      </div>

      <div className="lg:col-span-4">
      <Card className="rounded-2xl bg-[var(--color-surface)]/70 border border-[var(--color-border)] h-full">
      <CardHeader className="flex items-center justify-between p-4">
      <span className="text-[var(--color-text)] font-semibold">Mentions & Alerts</span>
      <Badge content="5" color="danger">
      <Button size="sm" className="rounded-xl">View</Button>
      </Badge>
      </CardHeader>
      <CardBody className="p-4 space-y-3">
      {[
      { who: "Jamie", text: "mentioned you in Sprint plan" },
      { who: "Alex", text: "commented on Task #24" },
      { who: "Taylor", text: "assigned Task #31" }
      ].map((n, i) => (
      <div key={i} className="flex items-start gap-3 p-3 rounded-xl bg-[var(--color-background)]/50 border border-[var(--color-border)]">
      <span className="text-[var(--color-text)] font-medium text-sm">{n.who}</span>
      <span className="text-[var(--color-text)]/80 text-sm">{n.text}</span>
      </div>
      ))}
      </CardBody>
      </Card>
      </div>
      </div>
      </section>
  <section className="rounded-2xl border border-[var(--color-border)] bg-[var(--color-surface)]/70 p-4">
      <div className="flex flex-col lg:flex-row gap-4 items-center justify-between">
      <div className="flex items-center gap-3 w-full lg:w-auto">
      <Input
      aria-label="Search tasks"
      placeholder="Search tasks..."
      value={search}
      onValueChange={setSearch}
      classNames={{ inputWrapper: "bg-[var(--color-background)] border border-[var(--color-border)] rounded-xl h-11", input: "text-[var(--color-text)] placeholder:text-[var(--color-text)]/70 text-sm" }}
      startContent={<MagnifyingGlassIcon className="w-4 h-4 text-[var(--color-text)]" />}
      />
      <Select
      aria-label="Status"
      labelPlacement="outside"
      selectedKeys={status ? [status] : []}
      onSelectionChange={(keys) => setStatus(Array.from(keys)[0] || "")}
      classNames={{ trigger: "h-11 bg-[var(--color-background)] border border-[var(--color-border)] rounded-xl min-w-40", popoverContent: "bg-[var(--color-background)] text-[var(--color-text)] rounded-xl" }}
      >
      <SelectItem key="all">All statuses</SelectItem>
      <SelectItem key="open">Open</SelectItem>
      <SelectItem key="in-progress">In Progress</SelectItem>
      <SelectItem key="done">Done</SelectItem>
      </Select>
      <Button className="rounded-xl bg-[var(--color-primary)] text-[var(--color-text)] h-11">Apply</Button>
      </div>
      <Tabs 
      selectedKey={tab}
      onSelectionChange={setTab}
      classNames={{ tabList: "bg-[var(--color-background)] rounded-xl p-1", cursor: "bg-[var(--color-primary)]", tab: "text-[var(--color-text)] rounded-lg" }}
      >
      <Tab key="week" title="This week" />
      <Tab key="month" title="This month" />
      <Tab key="quarter" title="This quarter" />
      </Tabs>
      </div>
      </section>
  <section>
      <div className="rounded-2xl border border-[var(--color-border)] overflow-hidden">
      <Table aria-label="My tasks table" className="bg-[var(--color-background)]" removeWrapper>
      <TableHeader>
      <TableColumn className="text-[var(--color-text)]">TASK</TableColumn>
      <TableColumn className="text-[var(--color-text)]">ASSIGNEE</TableColumn>
      <TableColumn className="text-[var(--color-text)]">STATUS</TableColumn>
      <TableColumn className="text-[var(--color-text)]">PRIORITY</TableColumn>
      <TableColumn className="text-[var(--color-text)]">DUE</TableColumn>
      <TableColumn className="text-[var(--color-text)] text-right">ACTIONS</TableColumn>
      </TableHeader>
      <TableBody>
      {[
      { id: 1, title: "Design landing hero", assignee: "Alex", status: "In Progress", priority: "High", due: "Apr 08" },
      { id: 2, title: "Fix auth bug #482", assignee: "Jamie", status: "Open", priority: "Medium", due: "Apr 10" },
      { id: 3, title: "Sprint review notes", assignee: "Taylor", status: "Done", priority: "Low", due: "Apr 05" }
      ].map((t) => (
      <TableRow key={t.id} className="border-b border-[var(--color-border)]/60">
      <TableCell className="text-[var(--color-text)] text-sm">
      <div className="flex items-center gap-2">
      <Checkbox aria-label={`Select task ${t.id}`} />
      <span className="text-[var(--color-text)] text-sm">{t.title}</span>
      </div>
      </TableCell>
      <TableCell className="text-[var(--color-text)]">
      <div className="flex items-center gap-2">
      <Avatar name={t.assignee} className="w-7 h-7" />
      <span className="text-[var(--color-text)] text-sm">{t.assignee}</span>
      </div>
      </TableCell>
      <TableCell><StatusBadge status={t.status} /></TableCell>
      <TableCell><PriorityChip priority={t.priority} /></TableCell>
      <TableCell className="text-[var(--color-text)] text-sm">{t.due}</TableCell>
      <TableCell className="text-right">
      <Button size="sm" variant="light" className="rounded-xl text-[var(--color-primary-light)]">Mark done</Button>
      </TableCell>
      </TableRow>
      ))}
      </TableBody>
      </Table>
      </div>
      </section>
  <section>
      <Card className="rounded-2xl bg-[var(--color-surface)]/70 border border-[var(--color-border)]">
      <CardBody className="p-4">
      <Tabs classNames={{ tabList: "bg-[var(--color-background)] rounded-xl p-1", cursor: "bg-[var(--color-primary)]", tab: "text-[var(--color-text)] rounded-lg" }}>
      <Tab key="comments" title="Comments">
      <div className="space-y-3">
      <CommentItem author="Alex" timestamp="2h" content="Pushed updates to the dashboard layout." />
      <CommentItem author="Jamie" timestamp="4h" content="@Taylor can you review the PR?" actionLabel="Reply" />
      </div>
      </Tab>
      <Tab key="updates" title="Updates">
      <div className="space-y-3">
      <CommentItem author="System" timestamp="1d" content="Sprint 12 started." />
      </div>
      </Tab>
      </Tabs>
      </CardBody>
      </Card>
      </section>
      </div>
    </div>
  );
}
