import * as LucideIcons from "lucide-react";

interface IconRendererProps {
  iconName: string;
  className?: string;
  size?: number;
}

export function IconRenderer({ iconName, className = "", size = 24 }: IconRendererProps) {
  const IconComponent = (LucideIcons as any)[iconName];
  
  if (!IconComponent) {
    return <LucideIcons.HelpCircle className={className} size={size} />;
  }
  
  return <IconComponent className={className} size={size} />;
}
