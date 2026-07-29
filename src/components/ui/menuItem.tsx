import Link from "next/link";
import { cn } from "@/lib/utils";

interface MenuItemProps {
  href: string;
  label: string;
  onClick?: () => void;
  isSelected?: boolean;
}

function MenuItem({ href, label, onClick, isSelected }: MenuItemProps) {
  return (
    <Link
      href={href}
      className={cn(
        "text-sm text-muted-foreground transition-colors hover:text-foreground",
        isSelected && "text-foreground"
      )}
      onClick={onClick}
    >
      {label}
    </Link>
  );
}

export default MenuItem;
