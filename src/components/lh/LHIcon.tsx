import spriteUrl from '@/assets/brand/lh-sprite.svg';

export type LHIconName =
  | 'lesson' | 'module' | 'exercise' | 'quiz' | 'certificate' | 'cohort' | 'practice' | 'progress'
  | 'workbook' | 'mentor-session' | 'recording' | 'live-session' | 'connect' | 'sync' | 'trigger'
  | 'webhook' | 'api-key' | 'approve' | 'draft' | 'send-on-hold' | 'fallback' | 'audit-log'
  | 'runbook' | 'handover' | 'file-tree' | 'inbox-triage' | 'calendar' | 'crm-record'
  | 'data-boundary' | 'permissions' | 'schedule' | 'agent' | 'prompt' | 'skill' | 'memory-notes'
  | 'search' | 'error-recovery' | 'offline' | 'version' | 'export-import' | 'settings'
  | 'filter-route' | 'queue' | 'diff-markup' | 'staging' | 'verify-check' | 'terminal-cmd'
  | 'folder-local';

interface LHIconProps {
  name: LHIconName;
  variant?: 'mono' | 'accent';
  size?: number;
  className?: string;
}

/** Lighthouse workshop icon (1.5px stroke, square caps). Decorative by default. */
export function LHIcon({ name, variant = 'accent', size = 24, className = '' }: LHIconProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.5}
      strokeLinecap="square"
      strokeLinejoin="miter"
      className={`lh-icon shrink-0 ${className}`}
      style={{ ['--lh-icon-accent' as string]: variant === 'accent' ? '#0080E4' : 'currentColor' }}
      aria-hidden="true"
      focusable="false"
    >
      <use href={`${spriteUrl}#lh-${name}`} />
    </svg>
  );
}
