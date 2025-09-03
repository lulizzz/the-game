'use client';

import { useState } from 'react';
import { X, Edit2 } from 'lucide-react';
import { cn } from '@/lib/utils';

export interface StickyCommentData {
  id: string;
  text: string;
  x: number;
  y: number;
  color: 'yellow' | 'pink' | 'blue' | 'green';
  rotation: number;
}

interface StickyCommentProps {
  comment: StickyCommentData;
  onUpdate: (comment: StickyCommentData) => void;
  onDelete: (id: string) => void;
  isDragging: boolean;
}

const colorStyles = {
  yellow: 'bg-yellow-200 border-yellow-300',
  pink: 'bg-pink-200 border-pink-300',
  blue: 'bg-blue-200 border-blue-300',
  green: 'bg-green-200 border-green-300',
};

export function StickyComment({
  comment,
  onUpdate,
  onDelete,
  isDragging,
}: StickyCommentProps) {
  const [isEditing, setIsEditing] = useState(false);
  const [text, setText] = useState(comment.text);

  const handleSave = () => {
    onUpdate({
      ...comment,
      text,
    });
    setIsEditing(false);
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && e.ctrlKey) {
      handleSave();
    }
    if (e.key === 'Escape') {
      setText(comment.text);
      setIsEditing(false);
    }
  };

  return (
    <div
      className={cn(
        'absolute p-3 shadow-lg border-2 transition-all select-none',
        colorStyles[comment.color],
        isDragging && 'opacity-70 scale-105',
        !isDragging && 'hover:scale-105'
      )}
      style={{
        width: '200px',
        minHeight: '100px',
        transform: `rotate(${comment.rotation}deg)`,
        cursor: isDragging ? 'grabbing' : 'grab',
        fontFamily: '"Comic Sans MS", "Marker Felt", cursive',
        boxShadow: '2px 2px 8px rgba(0,0,0,0.2)',
      }}
    >
      <div className="flex justify-between items-start mb-2">
        <button
          onClick={() => setIsEditing(true)}
          className="text-gray-600 hover:text-gray-800 transition-colors"
        >
          <Edit2 className="w-3 h-3" />
        </button>
        <button
          onClick={() => onDelete(comment.id)}
          className="text-gray-600 hover:text-red-600 transition-colors"
        >
          <X className="w-3 h-3" />
        </button>
      </div>
      
      {isEditing ? (
        <textarea
          value={text}
          onChange={(e) => setText(e.target.value)}
          onBlur={handleSave}
          onKeyDown={handleKeyDown}
          className="w-full h-full bg-transparent resize-none outline-none text-sm"
          style={{ minHeight: '60px' }}
          autoFocus
        />
      ) : (
        <p className="text-sm text-gray-800 whitespace-pre-wrap break-words">
          {comment.text}
        </p>
      )}
    </div>
  );
}