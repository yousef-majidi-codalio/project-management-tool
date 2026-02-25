import React from "react";
import { AdjustmentsHorizontalIcon, FireIcon, StarIcon } from "@heroicons/react/24/outline";
import { Avatar, Button, Card, CardBody, CardHeader, Chip, Input } from "@heroui/react";
import { Link } from "react-router-dom";

export default function Landing() {
    const [email, setEmail] = React.useState("");
    const handleSubmit = () => {
      if (!email) return;
      // simple demo action
      console.log("Signup with:", email);
    };
  return (
   <div className="bg-[var(--color-background)] text-[var(--color-text)]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 flex flex-col gap-6">
          <section className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-[var(--color-primary)] to-[var(--color-secondary)] p-10 md:p-16">
      <div className="relative z-10 max-w-5xl mx-auto text-center space-y-6">
      <div className="flex justify-center">
      <Chip variant="flat" className="rounded-full bg-[var(--color-background)]/20 text-[var(--color-text)] text-xs">New: Timeline & Mentions</Chip>
      </div>
      <h1 className="text-[var(--color-text)] text-4xl md:text-5xl font-extrabold tracking-tight">Work together. Ship faster.</h1>
      <p className="text-[var(--color-text)]/90 text-base md:text-lg max-w-2xl mx-auto">Plan sprints, track tasks, and collaborate with your team in one place. Simple, fast, and powerful project management.</p>
      <div className="flex flex-col sm:flex-row gap-4 justify-center pt-2">
      <Link to="/signup">
      <Button size="md" className="rounded-full bg-[var(--color-background)] text-[var(--color-primary)] font-semibold px-8 hover:opacity-95 transition-all">Get started</Button>
      </Link>
      <Link to="/dashboard">
      <Button size="md" variant="bordered" className="rounded-full border-[var(--color-text)] text-[var(--color-text)] font-semibold px-8 hover:bg-[var(--color-background)]/10 transition-all">Live demo</Button>
      </Link>
      </div>
      </div>
      <div className="absolute inset-0 bg-[var(--color-background)]/10 backdrop-blur-[1px]" />
      </section>
  <section className="w-full">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
      {[{
      title: "Plan with clarity",
      desc: "Organize projects with boards, lists, and timelines.",
      Icon: AdjustmentsHorizontalIcon,
      chip: "Planning"
      },{
      title: "Track progress",
      desc: "Stay on top of tasks with statuses and priorities.",
      Icon: FireIcon,
      chip: "Tracking"
      },{
      title: "Ship quality",
      desc: "Deliver fast with sprints and reviews.",
      Icon: StarIcon,
      chip: "Delivery"
      }].map((f, i) => (
      <Card key={i} className="rounded-2xl bg-[var(--color-surface)]/70 border border-[var(--color-border)] hover:shadow-[var(--color-primary)]/20 hover:-translate-y-0.5 transition-all">
      <CardHeader className="flex items-center gap-3 p-5">
      <div className="w-10 h-10 rounded-xl bg-[var(--color-background)] flex items-center justify-center">
      <f.Icon className="w-6 h-6 text-[var(--color-accent-light)]" />
      </div>
      <div className="flex-1">
      <h3 className="text-[var(--color-text)] font-semibold">{f.title}</h3>
      </div>
      <Chip size="sm" className="rounded-full bg-[var(--color-primary)]/15 text-[var(--color-primary-light)]">{f.chip}</Chip>
      </CardHeader>
      <CardBody className="px-5 pb-5 -mt-2">
      <p className="text-[var(--color-text)]/80 text-sm">{f.desc}</p>
      <div className="pt-4">
      <Button size="sm" variant="flat" className="rounded-xl bg-[var(--color-primary)]/15 text-[var(--color-primary-light)]">Learn more</Button>
      </div>
      </CardBody>
      </Card>
      ))}
      </div>
      </section>
  <section>
  <Card className="rounded-2xl bg-[var(--color-surface)]/70 border border-[var(--color-border)]">
  <CardBody className="p-6 flex flex-col md:flex-row items-center justify-between gap-6">
  <div className="flex items-center gap-4">
  <div className="flex -space-x-3">
  {[1,2,3,4].map((n) => (
  <Avatar key={n} src={`https://i.pravatar.cc/100?img=${n+10}`} className="w-9 h-9 border-2 border-[var(--color-background)]" />
  ))}
  </div>
  <div>
  <h3 className="text-[var(--color-text)] font-semibold">Comments and @mentions</h3>
  <p className="text-[var(--color-text)]/80 text-sm">Loop in teammates fast and keep context in one place.</p>
  </div>
  </div>
  <div className="flex items-center gap-3">
  <Chip size="sm" className="rounded-full bg-[var(--color-secondary)]/20 text-[var(--color-secondary-light)]">Collaboration</Chip>
  <Button size="sm" className="rounded-xl bg-[var(--color-primary)] text-[var(--color-text)]">See how it works</Button>
  </div>
  </CardBody>
  </Card>
  </section>
  <section>
      <Card className="rounded-2xl bg-[var(--color-surface)]/70 border border-[var(--color-border)]">
      <CardBody className="p-6 flex flex-col md:flex-row items-center gap-4">
      <div className="flex-1">
      <h3 className="text-[var(--color-text)] font-semibold text-lg">Get started for free</h3>
      <p className="text-[var(--color-text)]/80 text-sm mt-1">Create your workspace in seconds. No credit card required.</p>
      </div>
      <div className="flex items-center gap-3 w-full md:w-auto">
      <Input
      labelPlacement="outside-top"
      placeholder="Enter your email"
      value={email}
      onValueChange={setEmail}
      classNames={{
      base: "w-full md:w-72",
      inputWrapper: "bg-[var(--color-background)] border border-[var(--color-border)] rounded-xl h-11",
      input: "text-[var(--color-text)] placeholder:text-[var(--color-text)]/70 text-sm",
      label: "text-[var(--color-text)]"
      }}
      />
      <Button onPress={handleSubmit} className="rounded-xl bg-[var(--color-primary)] text-[var(--color-text)] h-11 px-5">Join free</Button>
      </div>
      </CardBody>
      </Card>
      </section>
      </div>
    </div>
  );
}
