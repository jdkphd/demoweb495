import React, {useEffect, useRef, useState} from 'react';

interface EditableTextProps {
  value: string;
  onChange: (nextValue: string) => void;
  canEdit: boolean;
  multiline?: boolean;
  className?: string;
  style?: React.CSSProperties;
}

export const EditableText: React.FC<EditableTextProps> = ({
  value,
  onChange,
  canEdit,
  multiline = false,
  className = '',
  style,
}) => {
  const ref = useRef<HTMLSpanElement>(null);
  const [isEditing, setIsEditing] = useState(false);

  // Sync DOM text when not actively focused so React never fights cursor position
  useEffect(() => {
    if (!isEditing && ref.current && ref.current.textContent !== value) {
      ref.current.textContent = value;
    }
  }, [value, isEditing]);

  const commit = () => {
    setIsEditing(false);
    const raw = ref.current?.textContent ?? '';
    const cleaned = multiline ? raw.trim() : raw.replace(/\s+/g, ' ').trim();
    if (cleaned.length === 0) {
      // Prevent accidentally erasing a text element completely
      if (ref.current) ref.current.textContent = value;
      return;
    }
    if (cleaned !== value) {
      onChange(cleaned);
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLSpanElement>) => {
    if (!canEdit) return;
    if (e.key === 'Escape') {
      e.preventDefault();
      if (ref.current) ref.current.textContent = value;
      setIsEditing(false);
      ref.current?.blur();
    } else if (e.key === 'Enter' && !multiline) {
      e.preventDefault();
      ref.current?.blur();
    }
  };

  const handlePaste = (e: React.ClipboardEvent<HTMLSpanElement>) => {
    if (!canEdit) return;
    e.preventDefault();
    const plain = e.clipboardData.getData('text/plain');
    const sanitized = multiline ? plain : plain.replace(/\r?\n/g, ' ');
    document.execCommand('insertText', false, sanitized);
  };

  if (!canEdit) {
    return (
      <span className={className} style={style}>
        {value}
      </span>
    );
  }

  return (
    <span
      ref={ref}
      contentEditable
      suppressContentEditableWarning
      role="textbox"
      aria-multiline={multiline}
      onClick={(e) => {
        // Prevent parent links or buttons from navigating while editing text inline
        e.preventDefault();
        e.stopPropagation();
      }}
      onFocus={() => setIsEditing(true)}
      onBlur={commit}
      onKeyDown={handleKeyDown}
      onPaste={handlePaste}
      title="Click to edit text directly"
      className={`${className} cursor-text rounded-[2px] transition-shadow duration-150 focus:outline-none ${
        isEditing
          ? 'ring-2 ring-[var(--twk-accent)] bg-black/5 dark:bg-white/10'
          : 'hover:outline hover:outline-1 hover:outline-dashed hover:outline-[var(--twk-accent)]/70'
      }`}
      style={{
        ...style,
        outlineOffset: '3px',
      }}
    >
      {value}
    </span>
  );
};
