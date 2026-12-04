import React from "react";

interface SettingsGroupProps {
  title?: string;
  description?: string;
  children: React.ReactNode;
}

export const SettingsGroup: React.FC<SettingsGroupProps> = ({
  title,
  description,
  children,
}) => {
  return (
    <div className="space-y-[10px]">
      {title && (
        <div className="px-[4px]">
          <h2 className="text-[15px] font-semibold text-text">{title}</h2>
          {description && (
            <p className="mt-1 text-[13px] text-ink-2">{description}</p>
          )}
        </div>
      )}
      <div className="overflow-visible rounded-[18px] border border-line bg-surface">
        <div className="divide-y divide-line">{children}</div>
      </div>
    </div>
  );
};
