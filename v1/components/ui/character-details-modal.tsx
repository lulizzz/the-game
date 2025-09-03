'use client';

import { useState, useRef } from 'react';
import { X, Upload, MapPin, Camera, FileText, Clock, Phone, Mail, User } from 'lucide-react';
import { cn } from '@/lib/utils';

export interface CharacterDetailsData {
  id: string;
  name: string;
  role: string;
  avatarUrl?: string;
  photos: string[];
  locations: { name: string; timestamp: string; notes: string }[];
  communications: { type: 'phone' | 'email' | 'text'; content: string; timestamp: string }[];
  notes: string[];
  timeline: { time: string; event: string }[];
  connections: string[];
}

interface CharacterDetailsModalProps {
  isOpen: boolean;
  character: CharacterDetailsData | null;
  onClose: () => void;
  onUpdate: (character: CharacterDetailsData) => void;
}

export function CharacterDetailsModal({
  isOpen,
  character,
  onClose,
  onUpdate,
}: CharacterDetailsModalProps) {
  const [activeTab, setActiveTab] = useState<'info' | 'photos' | 'locations' | 'communications' | 'notes'>('info');
  const [newPhoto, setNewPhoto] = useState('');
  const [newLocation, setNewLocation] = useState({ name: '', timestamp: '', notes: '' });
  const [newNote, setNewNote] = useState('');
  const fileInputRef = useRef<HTMLInputElement>(null);

  if (!isOpen || !character) return null;

  const handlePhotoUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        onUpdate({
          ...character,
          photos: [...character.photos, reader.result as string],
        });
      };
      reader.readAsDataURL(file);
    }
  };

  const addLocation = () => {
    if (newLocation.name && newLocation.timestamp) {
      onUpdate({
        ...character,
        locations: [...character.locations, newLocation],
      });
      setNewLocation({ name: '', timestamp: '', notes: '' });
    }
  };

  const addNote = () => {
    if (newNote.trim()) {
      onUpdate({
        ...character,
        notes: [...character.notes, newNote],
      });
      setNewNote('');
    }
  };

  const tabs = [
    { key: 'info', label: 'Informações', icon: User },
    { key: 'photos', label: 'Fotos', icon: Camera },
    { key: 'locations', label: 'Locais', icon: MapPin },
    { key: 'communications', label: 'Comunicações', icon: Phone },
    { key: 'notes', label: 'Notas', icon: FileText },
  ] as const;

  return (
    <div className="fixed inset-0 z-50 bg-black/70 backdrop-blur-sm flex items-center justify-center p-4">
      <div className="bg-white rounded-lg shadow-2xl max-w-4xl w-full max-h-[90vh] overflow-hidden">
        {/* Header */}
        <div className="bg-amber-100 border-b-2 border-amber-200 p-6 flex items-center justify-between">
          <div className="flex items-center gap-4">
            {character.avatarUrl && (
              <div className="w-16 h-20 border-2 border-amber-600 rounded overflow-hidden bg-white">
                <img
                  src={character.avatarUrl}
                  alt={character.name}
                  className="w-full h-full object-cover"
                />
              </div>
            )}
            <div>
              <h2 className="text-2xl font-bold text-amber-900 font-mono">{character.name}</h2>
              <p className="text-amber-700 font-mono">{character.role}</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-2 hover:bg-amber-200 rounded-full transition-colors"
          >
            <X className="w-6 h-6" />
          </button>
        </div>

        {/* Tabs */}
        <div className="border-b border-gray-200 bg-gray-50">
          <div className="flex">
            {tabs.map(({ key, label, icon: Icon }) => (
              <button
                key={key}
                onClick={() => setActiveTab(key)}
                className={cn(
                  "px-6 py-3 font-medium text-sm border-b-2 transition-colors flex items-center gap-2",
                  activeTab === key
                    ? "border-amber-500 text-amber-700 bg-white"
                    : "border-transparent text-gray-600 hover:text-gray-900 hover:bg-gray-100"
                )}
              >
                <Icon className="w-4 h-4" />
                {label}
              </button>
            ))}
          </div>
        </div>

        {/* Content */}
        <div className="p-6 max-h-96 overflow-y-auto">
          {activeTab === 'info' && (
            <div className="space-y-4">
              <div>
                <h3 className="font-semibold mb-2 text-amber-800">Linha do Tempo</h3>
                <div className="space-y-2">
                  {character.timeline.map((event, index) => (
                    <div key={index} className="flex items-start gap-3 p-3 bg-gray-50 rounded">
                      <Clock className="w-4 h-4 text-gray-500 mt-0.5 flex-shrink-0" />
                      <div>
                        <span className="font-mono text-sm text-gray-600">{event.time}</span>
                        <p className="text-gray-800">{event.event}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {activeTab === 'photos' && (
            <div className="space-y-4">
              <div className="flex items-center gap-2">
                <button
                  onClick={() => fileInputRef.current?.click()}
                  className="flex items-center gap-2 px-3 py-2 bg-amber-600 text-white rounded hover:bg-amber-700 transition-colors"
                >
                  <Upload className="w-4 h-4" />
                  Adicionar Foto
                </button>
                <input
                  ref={fileInputRef}
                  type="file"
                  accept="image/*"
                  onChange={handlePhotoUpload}
                  className="hidden"
                />
              </div>
              <div className="grid grid-cols-2 gap-4">
                {character.photos.map((photo, index) => (
                  <div key={index} className="relative">
                    <img
                      src={photo}
                      alt={`Foto ${index + 1}`}
                      className="w-full h-32 object-cover rounded border"
                    />
                  </div>
                ))}
              </div>
            </div>
          )}

          {activeTab === 'locations' && (
            <div className="space-y-4">
              <div className="border-b pb-4">
                <h3 className="font-semibold mb-3 text-amber-800">Adicionar Local</h3>
                <div className="grid grid-cols-2 gap-3">
                  <input
                    type="text"
                    placeholder="Nome do local"
                    value={newLocation.name}
                    onChange={(e) => setNewLocation(prev => ({ ...prev, name: e.target.value }))}
                    className="p-2 border rounded"
                  />
                  <input
                    type="datetime-local"
                    value={newLocation.timestamp}
                    onChange={(e) => setNewLocation(prev => ({ ...prev, timestamp: e.target.value }))}
                    className="p-2 border rounded"
                  />
                  <textarea
                    placeholder="Observações..."
                    value={newLocation.notes}
                    onChange={(e) => setNewLocation(prev => ({ ...prev, notes: e.target.value }))}
                    className="p-2 border rounded col-span-2"
                    rows={2}
                  />
                  <button
                    onClick={addLocation}
                    className="col-span-2 px-4 py-2 bg-green-600 text-white rounded hover:bg-green-700"
                  >
                    Adicionar
                  </button>
                </div>
              </div>
              <div className="space-y-2">
                {character.locations.map((location, index) => (
                  <div key={index} className="p-3 bg-gray-50 rounded">
                    <div className="flex items-center gap-2 mb-1">
                      <MapPin className="w-4 h-4 text-gray-500" />
                      <span className="font-medium">{location.name}</span>
                      <span className="text-sm text-gray-500 ml-auto">{location.timestamp}</span>
                    </div>
                    {location.notes && <p className="text-sm text-gray-700">{location.notes}</p>}
                  </div>
                ))}
              </div>
            </div>
          )}

          {activeTab === 'communications' && (
            <div className="space-y-2">
              {character.communications.map((comm, index) => (
                <div key={index} className="p-3 bg-gray-50 rounded">
                  <div className="flex items-center gap-2 mb-1">
                    {comm.type === 'phone' && <Phone className="w-4 h-4 text-green-600" />}
                    {comm.type === 'email' && <Mail className="w-4 h-4 text-blue-600" />}
                    {comm.type === 'text' && <FileText className="w-4 h-4 text-purple-600" />}
                    <span className="text-sm text-gray-500">{comm.timestamp}</span>
                  </div>
                  <p className="text-gray-800">{comm.content}</p>
                </div>
              ))}
            </div>
          )}

          {activeTab === 'notes' && (
            <div className="space-y-4">
              <div className="flex gap-2">
                <textarea
                  placeholder="Adicionar nova observação..."
                  value={newNote}
                  onChange={(e) => setNewNote(e.target.value)}
                  className="flex-1 p-2 border rounded"
                  rows={2}
                />
                <button
                  onClick={addNote}
                  className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700"
                >
                  Adicionar
                </button>
              </div>
              <div className="space-y-2">
                {character.notes.map((note, index) => (
                  <div key={index} className="p-3 bg-yellow-50 border-l-4 border-yellow-400">
                    <p className="text-gray-800">{note}</p>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}