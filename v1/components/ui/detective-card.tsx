'use client';

import { useState, useRef, useEffect } from 'react';
import { X, Upload, User, MapPin, FileText, Link2 } from 'lucide-react';
import { cn } from '@/lib/utils';

export interface DetectiveCardData {
  id: string;
  type: 'person' | 'location' | 'evidence' | 'note';
  title: string;
  content: string;
  imageUrl?: string;
  avatarUrl?: string; // 3x4 avatar for person cards
  avatarX?: number; // Independent avatar position
  avatarY?: number;
  x: number;
  y: number;
  scale: number; // Scale factor for the card
  connections: string[];
}

interface DetectiveCardProps {
  card: DetectiveCardData;
  onUpdate: (card: DetectiveCardData) => void;
  onDelete: (id: string) => void;
  onStartConnection: (id: string) => void;
  isConnecting: boolean;
  isDragging: boolean;
  isSelected: boolean;
  onAvatarDrag?: (id: string, x: number, y: number) => void;
  style?: React.CSSProperties;
}

const typeIcons = {
  person: User,
  location: MapPin,
  evidence: FileText,
  note: Link2,
};

const typeColors = {
  person: 'border-blue-500',
  location: 'border-green-500',
  evidence: 'border-yellow-500',
  note: 'border-purple-500',
};

export function DetectiveCard({
  card,
  onUpdate,
  onDelete,
  onStartConnection,
  isConnecting,
  isDragging,
  isSelected,
  onAvatarDrag,
  style,
}: DetectiveCardProps) {
  const [isEditing, setIsEditing] = useState(false);
  const [title, setTitle] = useState(card.title);
  const [content, setContent] = useState(card.content);
  const [imageUrl, setImageUrl] = useState(card.imageUrl || '');
  const [avatarUrl, setAvatarUrl] = useState(card.avatarUrl || '');
  const fileInputRef = useRef<HTMLInputElement>(null);
  const avatarInputRef = useRef<HTMLInputElement>(null);

  const Icon = typeIcons[card.type];

  const handleSave = () => {
    onUpdate({
      ...card,
      title,
      content,
      imageUrl: imageUrl || undefined,
      avatarUrl: avatarUrl || undefined,
    });
    setIsEditing(false);
  };

  const handleRemoveImage = () => {
    setImageUrl('');
    onUpdate({
      ...card,
      imageUrl: undefined,
    });
  };

  const handleRemoveAvatar = () => {
    setAvatarUrl('');
    onUpdate({
      ...card,
      avatarUrl: undefined,
    });
  };

  const handleResize = (increment: boolean) => {
    const newScale = increment 
      ? Math.min(card.scale * 1.1, 2.0) 
      : Math.max(card.scale * 0.9, 0.5);
    
    onUpdate({
      ...card,
      scale: newScale,
    });
  };

  const handleAvatarMouseDown = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (!onAvatarDrag) return;
    
    const startX = e.clientX;
    const startY = e.clientY;
    const initialAvatarX = card.avatarX || 0;
    const initialAvatarY = card.avatarY || 0;
    
    const handleMouseMove = (moveEvent: MouseEvent) => {
      const deltaX = moveEvent.clientX - startX;
      const deltaY = moveEvent.clientY - startY;
      
      onAvatarDrag(
        card.id,
        initialAvatarX + deltaX,
        initialAvatarY + deltaY
      );
    };
    
    const handleMouseUp = () => {
      document.removeEventListener('mousemove', handleMouseMove);
      document.removeEventListener('mouseup', handleMouseUp);
    };
    
    document.addEventListener('mousemove', handleMouseMove);
    document.addEventListener('mouseup', handleMouseUp);
  };

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setImageUrl(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleAvatarUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setAvatarUrl(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleConnectionClick = () => {
    if (!isEditing) {
      onStartConnection(card.id);
    }
  };

  return (
    <div className="relative">
      {/* Red Push Pin */}
      <div 
        className="absolute -top-3 left-1/2 transform -translate-x-1/2 z-10"
        style={{
          width: '30px',
          height: '30px',
          background: 'radial-gradient(circle at 30% 30%, #ff6b6b, #cc0000)',
          borderRadius: '50% 50% 50% 0',
          transform: 'translateX(-50%) rotate(-45deg)',
          boxShadow: '2px 2px 8px rgba(0,0,0,0.4)',
        }}
      >
        <div 
          style={{
            position: 'absolute',
            top: '50%',
            left: '50%',
            transform: 'translate(-50%, -50%) rotate(45deg)',
            width: '8px',
            height: '8px',
            background: 'radial-gradient(circle, #ff9999, #ff6666)',
            borderRadius: '50%',
          }}
        />
      </div>
      
      {/* Tape strips */}
      {card.type === 'person' && (
        <div 
          className="absolute -top-2 -right-2 bg-yellow-100/80 z-5"
          style={{
            width: '60px',
            height: '25px',
            transform: 'rotate(12deg)',
            boxShadow: '1px 1px 3px rgba(0,0,0,0.1)',
            opacity: 0.7,
          }}
        />
      )}
      {card.type === 'evidence' && (
        <div 
          className="absolute -bottom-2 -left-2 bg-yellow-100/80 z-5"
          style={{
            width: '60px',
            height: '25px',
            transform: 'rotate(-8deg)',
            boxShadow: '1px 1px 3px rgba(0,0,0,0.1)',
            opacity: 0.7,
          }}
        />
      )}

      <div
        className={cn(
          'relative bg-white shadow-2xl transition-all transform',
          isDragging && 'opacity-70 rotate-2',
          isConnecting && 'hover:ring-4 hover:ring-red-400 cursor-crosshair',
          !isEditing && !isDragging && 'hover:shadow-2xl hover:-translate-y-1',
          'select-none'
        )}
        style={{
          ...style,
          width: `${280 * (card.scale || 1)}px`,
          cursor: isDragging ? 'grabbing' : isConnecting ? 'crosshair' : 'grab',
          background: card.imageUrl ? 'white' : 'linear-gradient(180deg, #fffef9 0%, #f9f8f3 100%)',
          border: isSelected ? '3px solid #3B82F6' : '1px solid #d4d4d4',
          boxShadow: '4px 4px 15px rgba(0,0,0,0.3), inset 0 0 30px rgba(139, 111, 71, 0.05)',
          transform: `scale(${card.scale || 1}) ${isDragging ? 'rotate(2deg)' : 'rotate(0deg)'}`,
        }}
        onClick={isConnecting ? handleConnectionClick : undefined}
      >
        <div className="p-4">
        {/* Avatar 3x4 for person cards - Draggable */}
        {card.type === 'person' && (avatarUrl || card.avatarUrl) && (
          <div 
            className="absolute w-12 h-16 border-2 border-white shadow-lg bg-white rounded overflow-hidden group cursor-move"
            style={{
              left: (card.avatarX || -32) + 'px',
              top: (card.avatarY || -8) + 'px',
            }}
            onMouseDown={handleAvatarMouseDown}
          >
            <img
              src={avatarUrl || card.avatarUrl}
              alt={`${title} avatar`}
              className="w-full h-full object-cover"
            />
            <button
              onClick={(e) => {
                e.stopPropagation();
                handleRemoveAvatar();
              }}
              className="absolute -top-1 -right-1 bg-red-500 hover:bg-red-600 text-white p-0.5 rounded-full opacity-0 group-hover:opacity-100 transition-opacity text-xs"
              title="Remover avatar"
            >
              <X className="w-2 h-2" />
            </button>
          </div>
        )}
        
        <div className="flex items-center justify-between mb-2">
          <div className="flex items-center gap-2">
            <Icon className="w-5 h-5 text-gray-600" />
            {isEditing ? (
              <input
                type="text"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                className="font-semibold text-base border-b border-gray-300 focus:outline-none focus:border-blue-500 bg-transparent"
                onClick={(e) => e.stopPropagation()}
              />
            ) : (
              <h3 className="font-semibold text-base font-mono">{card.title}</h3>
            )}
          </div>
          <button
            onClick={(e) => {
              e.stopPropagation();
              onDelete(card.id);
            }}
            className="text-gray-400 hover:text-red-500 transition-colors"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {(imageUrl || card.imageUrl) && (
          <div className="mb-3 relative group">
            <img
              src={imageUrl || card.imageUrl}
              alt={title}
              className="w-full h-60 object-cover rounded"
            />
            <button
              onClick={(e) => {
                e.stopPropagation();
                handleRemoveImage();
              }}
              className="absolute top-2 right-2 bg-red-500 hover:bg-red-600 text-white p-1.5 rounded-full opacity-80 hover:opacity-100 transition-opacity shadow-lg z-10"
              title="Remover imagem"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        )}

        {isEditing ? (
          <>
            <textarea
              value={content}
              onChange={(e) => setContent(e.target.value)}
              className="w-full p-2 border rounded mb-2 resize-none focus:outline-none focus:border-blue-500"
              rows={3}
              onClick={(e) => e.stopPropagation()}
            />
            <div className="flex gap-2">
              <input
                ref={fileInputRef}
                type="file"
                accept="image/*"
                onChange={handleImageUpload}
                className="hidden"
              />
              <input
                ref={avatarInputRef}
                type="file"
                accept="image/*"
                onChange={handleAvatarUpload}
                className="hidden"
              />
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  fileInputRef.current?.click();
                }}
                className="flex items-center gap-1 px-2 py-1 bg-gray-100 hover:bg-gray-200 rounded text-sm"
              >
                <Upload className="w-3 h-3" />
                {card.type === 'person' ? 'Cena' : 'Foto'}
              </button>
              {card.type === 'person' && (
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    avatarInputRef.current?.click();
                  }}
                  className="flex items-center gap-1 px-2 py-1 bg-blue-100 hover:bg-blue-200 rounded text-sm"
                >
                  <User className="w-3 h-3" />
                  Avatar
                </button>
              )}
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  handleSave();
                }}
                className="px-3 py-1 bg-amber-700 text-white rounded text-sm hover:bg-amber-800"
              >
                Salvar
              </button>
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  setIsEditing(false);
                  setTitle(card.title);
                  setContent(card.content);
                  setImageUrl(card.imageUrl || '');
                  setAvatarUrl(card.avatarUrl || '');
                }}
                className="px-3 py-1 bg-gray-300 text-gray-700 rounded text-sm hover:bg-gray-400"
              >
                Cancelar
              </button>
            </div>
          </>
        ) : (
          <>
            <p className="text-gray-700 mb-2 text-sm font-mono">{card.content}</p>
            <button
              onClick={(e) => {
                e.stopPropagation();
                setIsEditing(true);
              }}
              className="text-amber-700 hover:text-amber-800 text-sm font-mono"
            >
              Editar
            </button>
          </>
        )}

        {card.connections.length > 0 && (
          <div className="mt-2 pt-2 border-t">
            <p className="text-xs text-gray-500">
              {card.connections.length} conexões
            </p>
          </div>
        )}
      </div>
      
      {/* Resize Controls - Only show when selected */}
      {isSelected && (
        <div className="absolute -bottom-8 left-1/2 transform -translate-x-1/2 flex gap-1 bg-white/90 backdrop-blur rounded-full shadow-lg border p-1">
          <button
            onClick={(e) => {
              e.stopPropagation();
              handleResize(false);
            }}
            className="w-6 h-6 bg-red-500 hover:bg-red-600 text-white rounded-full flex items-center justify-center text-xs font-bold"
            title="Diminuir tamanho"
          >
            -
          </button>
          <span className="px-2 py-1 text-xs font-mono text-gray-600">
            {Math.round((card.scale || 1) * 100)}%
          </span>
          <button
            onClick={(e) => {
              e.stopPropagation();
              handleResize(true);
            }}
            className="w-6 h-6 bg-green-500 hover:bg-green-600 text-white rounded-full flex items-center justify-center text-xs font-bold"
            title="Aumentar tamanho"
          >
            +
          </button>
        </div>
      )}
      
      </div>
    </div>
  );
}