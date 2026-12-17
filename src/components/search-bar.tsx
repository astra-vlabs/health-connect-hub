import { Search } from "lucide-react";
import { Link } from "@tanstack/react-router";
import { cn } from "@/lib/utils";

export function SearchBar({
  placeholder = "Search doctors, clinics, medicines…",
  asLink,
  value,
  onChange,
  className,
}: {
  placeholder?: string;
  asLink?: boolean;
  value?: string;
  onChange?: (v: string) => void;
  className?: string;
}) {
  const body = (
    <div
      className={cn(
        "flex h-12 items-center gap-3 rounded-full bg-card px-4 shadow-soft ring-1 ring-border",
        className,
      )}
    >
      <Search className="h-4.5 w-4.5 h-[18px] w-[18px] text-muted-foreground" />
      {asLink ? (
        <span className="flex-1 truncate text-sm text-muted-foreground">{placeholder}</span>
      ) : (
        <input
          value={value ?? ""}
          onChange={(e) => onChange?.(e.target.value)}
          placeholder={placeholder}
          className="flex-1 bg-transparent text-sm placeholder:text-muted-foreground focus:outline-none"
        />
      )}
    </div>
  );

  if (asLink) {
    return (
      <Link to="/discover" className="block">
        {body}
      </Link>
    );
  }
  return body;
}
