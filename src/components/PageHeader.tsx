import React from "react";

interface PageHeaderProps {
  eyebrow: string;
  title: string;
  description?: string;
  rightSlot?: React.ReactNode;
}

export default function PageHeader({
  eyebrow,
  title,
  description,
  rightSlot,
}: PageHeaderProps) {
  return (
    <section className="border-b border-border bg-secondary/60 py-10 sm:py-14">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row md:items-end justify-between gap-6">
        <div className="max-w-3xl space-y-2.5">
          <div className="text-sm font-bold text-primary">{eyebrow}</div>
          <h1 className="text-3xl sm:text-4xl font-bold leading-tight text-foreground">
            {title}
          </h1>
          {description && (
            <p className="text-base sm:text-lg leading-8 text-muted-foreground">
              {description}
            </p>
          )}
        </div>
        {rightSlot && <div className="shrink-0">{rightSlot}</div>}
      </div>
    </section>
  );
}
