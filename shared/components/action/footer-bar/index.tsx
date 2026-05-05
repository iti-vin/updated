// components/FooterActionBar.tsx
import { ReactNode } from "react";
import { ActionIcon, Group, Paper, Text } from "@mantine/core";
import { X } from "lucide-react";
import { cn } from "@/lib/utils";

interface FooterActionBarProps {
  selectedCount: number;
  onClear?: () => void;
  actions?: {
    label: string;
    icon?: ReactNode;
    onClick: () => void;
  }[];
  className?: string;
}

export default function FooterActionBar({ selectedCount, onClear, actions = [], className }: FooterActionBarProps) {
  if (selectedCount === 0) return null;

  return (
    <Paper
      shadow="sm"
      radius="md"
      withBorder
      className={cn(
        "fixed bottom-4 left-1/2 -translate-x-1/2 z-50 flex items-center px-4 py-2 bg-gray-600 text-white gap-4 rounded-lg",
        className
      )}>
      {/* Selected Count */}
      <Text size="xs" fw={500} className="bg-gray-700 px-2 py-1 rounded">
        {selectedCount} selected
      </Text>

      {/* Divider */}
      <span className="text-gray-400">|</span>

      {/* Action Buttons */}
      <Group gap="md" className="flex-1">
        {actions.map((action, idx) => (
          <button key={idx} onClick={action.onClick} className="flex items-center gap-1 hover:text-blue-300 transition">
            {action.icon}
            <span className="text-xs">{action.label}</span>
          </button>
        ))}
      </Group>

      {/* Clear Button */}
      <ActionIcon variant="subtle" color="gray" onClick={onClear} className="hover:text-red-400">
        <X size={18} />
      </ActionIcon>
    </Paper>
  );
}
