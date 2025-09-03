'use client';

import { useState } from 'react';
import { X } from 'lucide-react';
import { cn } from '@/lib/utils';

export interface PolaroidCardData {
  id: string;
  imageUrl: string;
  caption: string;
  x: number;
  y: number;
  rotation: number;
}

interface PolaroidCardProps {
  card: PolaroidCardData;
  onUpdate: (card: PolaroidCardData) => void;
  onDelete: (id: string) => void;
  isDragging: boolean;
}

export function PolaroidCard({
  card,
  onUpdate,
  onDelete,
  isDragging,
}: PolaroidCardProps) {
  const [isEditing, setIsEditing] = useState(false);
  const [caption, setCaption] = useState(card.caption);

  const handleSave = () => {
    onUpdate({
      ...card,
      caption,
    });
    setIsEditing(false);
  };

  return (
    <div
      className={cn(
        'relative bg-white p-2 shadow-2xl transition-all select-none',
        isDragging && 'opacity-70',
        !isDragging && 'hover:shadow-2xl hover:scale-105'
      )}
      style={{
        width: '240px',
        cursor: isDragging ? 'grabbing' : 'grab',
        transform: `rotate(${card.rotation}deg)`,
        boxShadow: '0 10px 30px rgba(0,0,0,0.4)',
      }}
    >
      {/* Delete button */}
      <button
        onClick={(e) => {
          e.stopPropagation();
          onDelete(card.id);
        }}
        className="absolute -top-2 -right-2 z-10 bg-red-500 text-white rounded-full p-1 opacity-0 hover:opacity-100 transition-opacity"
      >
        <X className="w-3 h-3" />
      </button>

      {/* Photo */}
      <div className="bg-gray-900 p-1">
        <img
          src={card.imageUrl}
          alt={card.caption}
          className="w-full h-48 object-cover"
        />
      </div>

      {/* Caption area */}
      <div className="h-12 pt-2 px-1">
        {isEditing ? (
          <input
            type="text"
            value={caption}
            onChange={(e) => setCaption(e.target.value)}
            onBlur={handleSave}
            onKeyDown={(e) => {
              if (e.key === 'Enter') handleSave();
              if (e.key === 'Escape') {
                setCaption(card.caption);
                setIsEditing(false);
              }
            }}
            className="w-full text-center text-sm font-mono bg-transparent border-b border-gray-400 focus:outline-none focus:border-gray-600"
            autoFocus
          />
        ) : (
          <p
            onClick={() => setIsEditing(true)}
            className="text-center text-sm font-mono text-gray-700 cursor-text hover:bg-gray-50 rounded px-1"
          >
            {card.caption || 'Clique para adicionar legenda'}
          </p>
        )}
      </div>
    </div>
  );
}