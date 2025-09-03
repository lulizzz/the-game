'use client';

import { useState, useRef, useEffect, useCallback } from 'react';
import { Plus, User, MapPin, FileText, Link2, Upload, StickyNote, Camera, Eye, EyeOff, ZoomIn, ZoomOut, RotateCcw, Square } from 'lucide-react';
import { DetectiveCard, DetectiveCardData } from './detective-card';
import { StickyComment, StickyCommentData } from './sticky-comment';
import { PolaroidCard, PolaroidCardData } from './polaroid-card';
import { CharacterDetailsModal, CharacterDetailsData } from './character-details-modal';
import { cn } from '@/lib/utils';

interface DetectiveBoardProps {
  isActive: boolean;
}

// Character details data structure
const characterDetailsMap: Record<string, CharacterDetailsData> = {
  '1': {
    id: '1',
    name: 'Dr. Marcus Vale',
    role: 'Cientista Chefe do Laboratório',
    avatarUrl: 'https://images.unsplash.com/photo-1582015752624-e8b1c75e3711?w=400&h=400&fit=crop',
    photos: [
      'https://images.unsplash.com/photo-1582015752624-e8b1c75e3711?w=400&h=400&fit=crop',
      'https://images.unsplash.com/photo-1607990281513-2c110a25bd8c?w=400&h=400&fit=crop'
    ],
    locations: [
      { name: 'Laboratório B7', timestamp: '2024-01-15T22:00', notes: 'Último local confirmado antes do incidente' },
      { name: 'Estacionamento', timestamp: '2024-01-15T23:45', notes: 'Carro encontrado com motor quente' }
    ],
    communications: [
      { type: 'email', content: 'Experimento finalizado com sucesso. Resultados surpreendentes.', timestamp: '2024-01-15T22:15' },
      { type: 'phone', content: 'Ligação para Sarah Mitchell - 5 min', timestamp: '2024-01-15T22:30' }
    ],
    notes: [
      'Comportamento nervoso durante interrogatório',
      'Acesso privilegiado aos laboratórios',
      'Relacionamento profissional tenso com a vítima'
    ],
    timeline: [
      { time: '21:30', event: 'Entrada no prédio confirmada por câmeras' },
      { time: '22:15', event: 'Último email enviado' },
      { time: '22:30', event: 'Ligação para Sarah Mitchell' },
      { time: '23:45', event: 'Carro encontrado no estacionamento' }
    ],
    connections: []
  },
  '2': {
    id: '2',
    name: 'Sarah Mitchell',
    role: 'Assistente de Pesquisa',
    avatarUrl: 'https://images.unsplash.com/photo-1594744803329-e58b31de8bf5?w=400&h=400&fit=crop',
    photos: [
      'https://images.unsplash.com/photo-1594744803329-e58b31de8bf5?w=400&h=400&fit=crop'
    ],
    locations: [
      { name: 'Laboratório B7', timestamp: '2024-01-15T21:45', notes: 'Trabalhando até tarde no projeto' },
      { name: 'Cafeteria', timestamp: '2024-01-15T20:30', notes: 'Vista conversando com a vítima' }
    ],
    communications: [
      { type: 'text', content: 'Preciso falar com você urgente sobre o projeto', timestamp: '2024-01-15T21:20' },
      { type: 'phone', content: 'Recebeu ligação do Dr. Vale - 5 min', timestamp: '2024-01-15T22:30' }
    ],
    notes: [
      'Relacionamento secreto com a vítima suspeito',
      'Álibi questionável para o horário do crime',
      'Acesso aos mesmos sistemas que a vítima'
    ],
    timeline: [
      { time: '20:30', event: 'Vista na cafeteria com a vítima' },
      { time: '21:20', event: 'Enviou mensagem urgente' },
      { time: '21:45', event: 'Último registro no laboratório' },
      { time: '22:30', event: 'Recebeu ligação do Dr. Vale' }
    ],
    connections: []
  },
  '7': {
    id: '7',
    name: 'Roberto Silva',
    role: 'Guarda Noturno',
    avatarUrl: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=400&fit=crop',
    photos: [
      'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=400&fit=crop'
    ],
    locations: [
      { name: 'Laboratório B7', timestamp: '2024-01-15T23:00', notes: 'Ronda de segurança regular' },
      { name: 'Portaria', timestamp: '2024-01-15T22:45', notes: 'Posto de trabalho principal' }
    ],
    communications: [
      { type: 'phone', content: 'Chamada de emergência para a polícia', timestamp: '2024-01-15T23:45' }
    ],
    notes: [
      '15 anos de serviço sem antecedentes',
      'Descobriu o corpo durante ronda',
      'Prestou depoimento completo e cooperativo'
    ],
    timeline: [
      { time: '22:45', event: 'Início do turno noturno' },
      { time: '23:00', event: 'Primeira ronda de segurança' },
      { time: '23:45', event: 'Descoberta do corpo' },
      { time: '23:47', event: 'Chamada para emergência' }
    ],
    connections: []
  }
};

// Initial example cards for the investigation
const initialCards: DetectiveCardData[] = [
  {
    id: '1',
    type: 'person',
    title: 'Dr. Marcus Vale',
    content: 'Cientista chefe do laboratório. Último a ver a vítima com vida. Nervoso durante interrogatório.',
    imageUrl: 'https://images.unsplash.com/photo-1582015752624-e8b1c75e3711?w=400&h=400&fit=crop',
    x: 200,
    y: 150,
    scale: 1,
    connections: [],
  },
  {
    id: '2',
    type: 'person',
    title: 'Sarah Mitchell',
    content: 'Assistente de pesquisa. Relacionamento secreto com a vítima? Álibi questionável.',
    imageUrl: 'https://images.unsplash.com/photo-1594744803329-e58b31de8bf5?w=400&h=400&fit=crop',
    x: 500,
    y: 200,
    scale: 1,
    connections: [],
  },
  {
    id: '3',
    type: 'location',
    title: 'Laboratório B7',
    content: 'Local do crime. Câmeras desligadas entre 22h-23h. Acesso restrito com cartão.',
    imageUrl: 'https://images.unsplash.com/photo-1581093450021-4a7360e9a6b5?w=400&h=400&fit=crop',
    x: 800,
    y: 150,
    scale: 1,
    connections: [],
  },
  {
    id: '4',
    type: 'evidence',
    title: 'Frasco Químico',
    content: 'Substância não identificada. Impressões digitais parciais. Enviado para análise.',
    imageUrl: 'https://images.unsplash.com/photo-1602928321679-560bb453f190?w=400&h=400&fit=crop',
    x: 350,
    y: 400,
    scale: 1,
    connections: [],
  },
  {
    id: '5',
    type: 'location',
    title: 'Estacionamento',
    content: 'Carro da vítima encontrado. Motor ainda quente às 23h30. Porta do motorista aberta.',
    imageUrl: 'https://images.unsplash.com/photo-1590674899484-13da3d183b8c?w=400&h=400&fit=crop',
    x: 650,
    y: 450,
    scale: 1,
    connections: [],
  },
  {
    id: '6',
    type: 'note',
    title: 'Linha do Tempo',
    content: '21h30 - Vítima vista entrando no prédio\n22h15 - Última mensagem enviada\n23h45 - Corpo descoberto',
    x: 100,
    y: 350,
    scale: 1,
    connections: [],
  },
  {
    id: '7',
    type: 'person',
    title: 'Guarda Noturno',
    content: 'Roberto Silva. Ronda às 23h. Descobriu o corpo. 15 anos de serviço, sem antecedentes.',
    imageUrl: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=400&fit=crop',
    x: 950,
    y: 350,
    scale: 1,
    connections: [],
  },
];

const initialConnections = [
  { from: '1', to: '3' }, // Dr. Marcus to Lab
  { from: '2', to: '3' }, // Sarah to Lab
  { from: '3', to: '4' }, // Lab to Chemical
  { from: '3', to: '5' }, // Lab to Parking
  { from: '7', to: '3' }, // Guard to Lab
];

const initialComments: StickyCommentData[] = [
  {
    id: 'comment1',
    text: 'Verificar álibi do Dr. Vale com câmeras do corredor',
    x: 400,
    y: 100,
    color: 'yellow',
    rotation: -3,
  },
  {
    id: 'comment2',
    text: 'URGENTE: Resultado do exame toxicológico pendente',
    x: 550,
    y: 380,
    color: 'pink',
    rotation: 2,
  },
];

// Character avatars for quick addition
const characterAvatars = [
  { id: 'char1', name: 'Detective Jones', image: 'https://images.unsplash.com/photo-1560250097-0b93528c311a?w=150&h=150&fit=crop' },
  { id: 'char2', name: 'Dr. Emily Chen', image: 'https://images.unsplash.com/photo-1559839734-2b71ea197ec2?w=150&h=150&fit=crop' },
  { id: 'char3', name: 'Officer Martinez', image: 'https://images.unsplash.com/photo-1596813362035-3edcff0c2487?w=150&h=150&fit=crop' },
  { id: 'char4', name: 'Witness Taylor', image: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=150&h=150&fit=crop' },
  { id: 'char5', name: 'Suspect Blake', image: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=150&h=150&fit=crop' },
];

export function DetectiveBoard({ isActive }: DetectiveBoardProps) {
  const [cards, setCards] = useState<DetectiveCardData[]>(initialCards);
  const [polaroids, setPolaroids] = useState<PolaroidCardData[]>([]);
  const [comments, setComments] = useState<StickyCommentData[]>(initialComments);
  const [showComments, setShowComments] = useState(true);
  const [connections, setConnections] = useState<Array<{ from: string; to: string }>>(initialConnections);
  const [characterDetailsModal, setCharacterDetailsModal] = useState<{ isOpen: boolean; characterId: string | null }>({ isOpen: false, characterId: null });
  const [characterDetails, setCharacterDetails] = useState<Record<string, CharacterDetailsData>>(characterDetailsMap);
  const [connectingFrom, setConnectingFrom] = useState<string | null>(null);
  const [selectedItems, setSelectedItems] = useState<string[]>([]);
  const [zoom, setZoom] = useState(1);
  const [panOffset, setPanOffset] = useState({ x: 0, y: 0 });
  const [isSelecting, setIsSelecting] = useState(false);
  const [selectionRect, setSelectionRect] = useState({ x1: 0, y1: 0, x2: 0, y2: 0 });
  const [draggedCard, setDraggedCard] = useState<string | null>(null);
  const [draggedPolaroid, setDraggedPolaroid] = useState<string | null>(null);
  const [draggedComment, setDraggedComment] = useState<string | null>(null);
  const [dragOffset, setDragOffset] = useState({ x: 0, y: 0 });
  const boardRef = useRef<HTMLDivElement>(null);
  const svgRef = useRef<SVGSVGElement>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const addCard = (type: DetectiveCardData['type'], imageUrl?: string) => {
    const cardId = Date.now().toString();
    const newCard: DetectiveCardData = {
      id: cardId,
      type,
      title: imageUrl ? 'Foto Evidência' : `Novo ${type === 'person' ? 'Personagem' : type === 'location' ? 'Local' : type === 'evidence' ? 'Evidência' : 'Nota'}`,
      content: imageUrl ? 'Foto adicionada ao quadro' : 'Clique em Editar para adicionar informações',
      imageUrl,
      x: Math.random() * 400 + 100,
      y: Math.random() * 300 + 100,
      scale: 1,
      connections: [],
    };
    
    // Create character details for person cards
    if (type === 'person') {
      setCharacterDetails(prev => ({
        ...prev,
        [cardId]: {
          id: cardId,
          name: newCard.title,
          role: 'Novo personagem',
          avatarUrl: newCard.avatarUrl,
          photos: [],
          locations: [],
          communications: [],
          notes: [],
          timeline: [],
          connections: [],
        }
      }));
    }
    
    setCards([...cards, newCard]);
  };

  const addComment = () => {
    const colors: StickyCommentData['color'][] = ['yellow', 'pink', 'blue', 'green'];
    const newComment: StickyCommentData = {
      id: `comment-${Date.now()}`,
      text: 'Novo comentário...',
      x: Math.random() * 400 + 300,
      y: Math.random() * 300 + 200,
      color: colors[Math.floor(Math.random() * colors.length)],
      rotation: Math.random() * 10 - 5,
    };
    setComments([...comments, newComment]);
  };

  const addPolaroid = (imageUrl: string) => {
    const newPolaroid: PolaroidCardData = {
      id: `polaroid-${Date.now()}`,
      imageUrl,
      caption: '',
      x: Math.random() * 400 + 200,
      y: Math.random() * 300 + 150,
      rotation: Math.random() * 20 - 10,
    };
    setPolaroids([...polaroids, newPolaroid]);
  };

  const addCharacterCard = (character: typeof characterAvatars[0]) => {
    const cardId = Date.now().toString();
    const newCard: DetectiveCardData = {
      id: cardId,
      type: 'person',
      title: character.name,
      content: 'Personagem adicionado ao quadro de investigação',
      avatarUrl: character.image, // Use avatarUrl instead of imageUrl for person cards
      x: Math.random() * 400 + 100,
      y: Math.random() * 300 + 100,
      scale: 1,
      connections: [],
    };
    
    // Create detailed character data
    setCharacterDetails(prev => ({
      ...prev,
      [cardId]: {
        id: cardId,
        name: character.name,
        role: 'Personagem investigação',
        avatarUrl: character.image,
        photos: [],
        locations: [],
        communications: [],
        notes: [],
        timeline: [
          { time: new Date().toLocaleString('pt-BR'), event: 'Adicionado ao quadro de investigação' }
        ],
        connections: [],
      }
    }));
    
    setCards([...cards, newCard]);
  };

  // Handle avatar dragging
  const handleAvatarDrag = (cardId: string, newX: number, newY: number) => {
    setCards(prevCards => prevCards.map(card => 
      card.id === cardId 
        ? { ...card, avatarX: newX, avatarY: newY }
        : card
    ));
  };

  const handlePhotoUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        addPolaroid(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  };

  const updateCard = (updatedCard: DetectiveCardData) => {
    setCards(cards.map(card => card.id === updatedCard.id ? updatedCard : card));
    
    // Update character details if it's a person card
    if (updatedCard.type === 'person' && characterDetails[updatedCard.id]) {
      setCharacterDetails(prev => ({
        ...prev,
        [updatedCard.id]: {
          ...prev[updatedCard.id],
          name: updatedCard.title,
          avatarUrl: updatedCard.avatarUrl,
        }
      }));
    }
  };

  const deleteCard = (id: string) => {
    setCards(cards.filter(card => card.id !== id));
    setConnections(connections.filter(conn => conn.from !== id && conn.to !== id));
    
    // Remove character details if it exists
    if (characterDetails[id]) {
      setCharacterDetails(prev => {
        const newDetails = { ...prev };
        delete newDetails[id];
        return newDetails;
      });
    }
  };

  const updateComment = (updatedComment: StickyCommentData) => {
    setComments(comments.map(comment => comment.id === updatedComment.id ? updatedComment : comment));
  };

  const deleteComment = (id: string) => {
    setComments(comments.filter(comment => comment.id !== id));
  };

  const updatePolaroid = (updatedPolaroid: PolaroidCardData) => {
    setPolaroids(polaroids.map(polaroid => polaroid.id === updatedPolaroid.id ? updatedPolaroid : polaroid));
  };

  const deletePolaroid = (id: string) => {
    setPolaroids(polaroids.filter(polaroid => polaroid.id !== id));
  };

  // Selection and zoom functions
  const handleZoomIn = () => {
    setZoom(prev => Math.min(prev * 1.2, 3));
  };

  const handleZoomOut = () => {
    setZoom(prev => Math.max(prev / 1.2, 0.3));
  };

  const handleZoomReset = () => {
    setZoom(1);
    setPanOffset({ x: 0, y: 0 });
  };

  const handleItemClick = (itemId: string, e: React.MouseEvent) => {
    e.stopPropagation();
    
    // Check if it's a person card and handle double-click for modal
    const card = cards.find(c => c.id === itemId);
    if (card?.type === 'person' && e.detail === 2) {
      // Double-click on person card - open details modal
      setCharacterDetailsModal({ isOpen: true, characterId: itemId });
      return;
    }
    
    if (e.ctrlKey || e.metaKey) {
      // Multi-select with Ctrl/Cmd
      setSelectedItems(prev => 
        prev.includes(itemId) 
          ? prev.filter(id => id !== itemId)
          : [...prev, itemId]
      );
    } else if (e.shiftKey && selectedItems.length > 0) {
      // Range select with Shift (for now, just add to selection)
      if (!selectedItems.includes(itemId)) {
        setSelectedItems(prev => [...prev, itemId]);
      }
    } else {
      // Single select
      setSelectedItems([itemId]);
    }
  };

  const clearSelection = () => {
    setSelectedItems([]);
  };

  const deleteSelectedItems = () => {
    selectedItems.forEach(id => {
      const card = cards.find(c => c.id === id);
      const polaroid = polaroids.find(p => p.id === id);
      const comment = comments.find(c => c.id === id);
      
      if (card) deleteCard(id);
      if (polaroid) deletePolaroid(id);
      if (comment) deleteComment(id);
    });
    setSelectedItems([]);
  };

  const handleStartConnection = (id: string) => {
    if (connectingFrom === null || connectingFrom === 'start') {
      setConnectingFrom(id);
    } else if (connectingFrom !== id) {
      // Create connection
      const exists = connections.some(
        conn => (conn.from === connectingFrom && conn.to === id) ||
                (conn.from === id && conn.to === connectingFrom)
      );
      
      if (!exists) {
        setConnections([...connections, { from: connectingFrom, to: id }]);
        
        // Update cards with connection info
        setCards(cards.map(card => {
          if (card.id === connectingFrom) {
            return { ...card, connections: [...card.connections, id] };
          }
          if (card.id === id) {
            return { ...card, connections: [...card.connections, connectingFrom] };
          }
          return card;
        }));
        
        // Update character details if involved
        if (characterDetails[connectingFrom] || characterDetails[id]) {
          setCharacterDetails(prev => {
            const updated = { ...prev };
            if (updated[connectingFrom]) {
              updated[connectingFrom] = {
                ...updated[connectingFrom],
                connections: [...updated[connectingFrom].connections, id]
              };
            }
            if (updated[id]) {
              updated[id] = {
                ...updated[id],
                connections: [...updated[id].connections, connectingFrom]
              };
            }
            return updated;
          });
        }
      }
      
      setConnectingFrom(null);
    } else {
      setConnectingFrom(null);
    }
  };

  const handleBoardMouseDown = (e: React.MouseEvent) => {
    if (e.target === e.currentTarget) {
      // Start area selection
      const rect = boardRef.current?.getBoundingClientRect();
      if (!rect) return;
      
      const startX = (e.clientX - rect.left - panOffset.x) / zoom;
      const startY = (e.clientY - rect.top - panOffset.y) / zoom;
      
      setIsSelecting(true);
      setSelectionRect({ x1: startX, y1: startY, x2: startX, y2: startY });
      
      if (!e.ctrlKey && !e.metaKey) {
        clearSelection();
      }
    }
  };

  const handleMouseDown = (e: React.MouseEvent, itemId: string, itemType: 'card' | 'comment' | 'polaroid' = 'card') => {
    e.stopPropagation();
    
    // Handle selection
    handleItemClick(itemId, e);
    
    if (connectingFrom && itemType !== 'comment' && itemType !== 'polaroid') return;
    
    const rect = boardRef.current?.getBoundingClientRect();
    if (!rect) return;
    
    if (itemType === 'comment') {
      const comment = comments.find(c => c.id === itemId);
      if (!comment) return;
      
      setDraggedComment(itemId);
      setDragOffset({
        x: (e.clientX - rect.left - panOffset.x) / zoom - comment.x,
        y: (e.clientY - rect.top - panOffset.y) / zoom - comment.y,
      });
    } else if (itemType === 'polaroid') {
      const polaroid = polaroids.find(p => p.id === itemId);
      if (!polaroid) return;
      
      setDraggedPolaroid(itemId);
      setDragOffset({
        x: (e.clientX - rect.left - panOffset.x) / zoom - polaroid.x,
        y: (e.clientY - rect.top - panOffset.y) / zoom - polaroid.y,
      });
    } else {
      const card = cards.find(c => c.id === itemId);
      if (!card) return;
      
      setDraggedCard(itemId);
      setDragOffset({
        x: (e.clientX - rect.left - panOffset.x) / zoom - card.x,
        y: (e.clientY - rect.top - panOffset.y) / zoom - card.y,
      });
    }
  };

  const handleMouseMove = useCallback((e: MouseEvent) => {
    if (!boardRef.current) return;
    
    const rect = boardRef.current.getBoundingClientRect();
    
    if (isSelecting) {
      const currentX = (e.clientX - rect.left - panOffset.x) / zoom;
      const currentY = (e.clientY - rect.top - panOffset.y) / zoom;
      
      setSelectionRect(prev => ({ ...prev, x2: currentX, y2: currentY }));
      return;
    }
    
    if (!draggedCard && !draggedComment && !draggedPolaroid) return;
    
    const newX = (e.clientX - rect.left - panOffset.x) / zoom - dragOffset.x;
    const newY = (e.clientY - rect.top - panOffset.y) / zoom - dragOffset.y;
    
    if (draggedCard) {
      setCards(prevCards => prevCards.map(card => 
        card.id === draggedCard 
          ? { ...card, x: Math.max(0, newX), y: Math.max(0, newY) }
          : card
      ));
    } else if (draggedComment) {
      setComments(prevComments => prevComments.map(comment => 
        comment.id === draggedComment 
          ? { ...comment, x: Math.max(0, newX), y: Math.max(0, newY) }
          : comment
      ));
    } else if (draggedPolaroid) {
      setPolaroids(prevPolaroids => prevPolaroids.map(polaroid => 
        polaroid.id === draggedPolaroid 
          ? { ...polaroid, x: Math.max(0, newX), y: Math.max(0, newY) }
          : polaroid
      ));
    }
  }, [draggedCard, draggedComment, draggedPolaroid, dragOffset, isSelecting, zoom, panOffset]);

  const handleMouseUp = useCallback(() => {
    if (isSelecting) {
      // Select items within selection rectangle
      const { x1, y1, x2, y2 } = selectionRect;
      const minX = Math.min(x1, x2);
      const maxX = Math.max(x1, x2);
      const minY = Math.min(y1, y2);
      const maxY = Math.max(y1, y2);
      
      const selectedCards = cards.filter(card => 
        card.x >= minX && card.x <= maxX && card.y >= minY && card.y <= maxY
      ).map(card => card.id);
      
      const selectedPolaroids = polaroids.filter(polaroid => 
        polaroid.x >= minX && polaroid.x <= maxX && polaroid.y >= minY && polaroid.y <= maxY
      ).map(polaroid => polaroid.id);
      
      const selectedComments = comments.filter(comment => 
        comment.x >= minX && comment.x <= maxX && comment.y >= minY && comment.y <= maxY
      ).map(comment => comment.id);
      
      const newSelection = [...selectedCards, ...selectedPolaroids, ...selectedComments];
      
      setSelectedItems(prev => [...new Set([...prev, ...newSelection])]);
      setIsSelecting(false);
    }
    
    setDraggedCard(null);
    setDraggedComment(null);
    setDraggedPolaroid(null);
  }, [isSelecting, selectionRect, cards, polaroids, comments]);

  // Keyboard shortcuts
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Delete' || e.key === 'Backspace') {
        if (selectedItems.length > 0) {
          e.preventDefault();
          deleteSelectedItems();
        }
      }
      if (e.key === 'Escape') {
        clearSelection();
        setConnectingFrom(null);
      }
      if (e.key === '=' && (e.ctrlKey || e.metaKey)) {
        e.preventDefault();
        handleZoomIn();
      }
      if (e.key === '-' && (e.ctrlKey || e.metaKey)) {
        e.preventDefault();
        handleZoomOut();
      }
      if (e.key === '0' && (e.ctrlKey || e.metaKey)) {
        e.preventDefault();
        handleZoomReset();
      }
      if (e.key === 'a' && (e.ctrlKey || e.metaKey)) {
        e.preventDefault();
        const allIds = [...cards.map(c => c.id), ...polaroids.map(p => p.id), ...comments.map(c => c.id)];
        setSelectedItems(allIds);
      }
    };
    
    if (isActive) {
      document.addEventListener('keydown', handleKeyDown);
      return () => document.removeEventListener('keydown', handleKeyDown);
    }
  }, [isActive, selectedItems, cards, polaroids, comments]);

  useEffect(() => {
    if (draggedCard || draggedComment || draggedPolaroid || isSelecting) {
      document.addEventListener('mousemove', handleMouseMove);
      document.addEventListener('mouseup', handleMouseUp);
      
      return () => {
        document.removeEventListener('mousemove', handleMouseMove);
        document.removeEventListener('mouseup', handleMouseUp);
      };
    }
  }, [draggedCard, draggedComment, draggedPolaroid, isSelecting, handleMouseMove, handleMouseUp]);

  if (!isActive) return null;

  return (
    <div className="fixed inset-0 z-20">
      {/* Cork board background with texture */}
      <div 
        className="absolute inset-0" 
        style={{
          backgroundColor: '#8B6F47',
          backgroundImage: `
            repeating-linear-gradient(
              45deg,
              transparent,
              transparent 10px,
              rgba(139, 111, 71, 0.03) 10px,
              rgba(139, 111, 71, 0.03) 20px
            ),
            repeating-linear-gradient(
              -45deg,
              transparent,
              transparent 10px,
              rgba(101, 67, 33, 0.03) 10px,
              rgba(101, 67, 33, 0.03) 20px
            ),
            radial-gradient(circle at 20% 50%, rgba(160, 134, 98, 0.2), transparent 50%),
            radial-gradient(circle at 80% 80%, rgba(139, 111, 71, 0.2), transparent 50%),
            radial-gradient(circle at 40% 20%, rgba(101, 67, 33, 0.1), transparent 50%),
            radial-gradient(circle at 60% 70%, rgba(160, 134, 98, 0.15), transparent 40%)
          `,
          boxShadow: 'inset 0 0 100px rgba(0,0,0,0.5)',
        }}
      />
      
      <div className="relative w-full h-full overflow-hidden" ref={boardRef}>
        {/* Character Avatars 3x4 - Top Right Corner */}
        <div className="absolute top-4 right-4 z-30">
          <div className="bg-amber-50/95 backdrop-blur rounded-lg shadow-2xl p-3 border-2 border-amber-700/20">
            <h3 className="text-xs font-mono text-center mb-3 text-amber-800 font-bold">PERSONAGENS</h3>
            <div className="grid grid-cols-2 gap-3">
              {characterAvatars.map(character => (
                <div key={character.id} className="flex flex-col items-center">
                  <button
                    onClick={() => addCharacterCard(character)}
                    className="w-16 h-20 bg-white border-2 border-amber-600 hover:border-amber-700 transition-colors shadow-md hover:scale-110 transform rounded overflow-hidden relative"
                    title={character.name}
                  >
                    <img
                      src={character.image}
                      alt={character.name}
                      className="w-full h-full object-cover"
                    />
                    <div className="absolute bottom-0 left-0 right-0 bg-black/70 text-white text-xs p-0.5 text-center font-mono">
                      {character.name.split(' ')[0]}
                    </div>
                  </button>
                </div>
              ))}
            </div>
          </div>
        </div>
        
        {/* Toolbar */}
        <div className="absolute top-4 left-1/2 transform -translate-x-1/2 z-30">
          <div className="bg-yellow-100/95 backdrop-blur rounded shadow-2xl p-3 flex gap-2 border-2 border-yellow-700/20">
            <button
              onClick={() => addCard('person')}
              className="flex items-center gap-2 px-3 py-2 bg-amber-700 text-white rounded hover:bg-amber-800 transition-colors shadow-md"
            >
              <User className="w-4 h-4" />
              Personagem
            </button>
            <button
              onClick={() => addCard('location')}
              className="flex items-center gap-2 px-3 py-2 bg-amber-700 text-white rounded hover:bg-amber-800 transition-colors shadow-md"
            >
              <MapPin className="w-4 h-4" />
              Local
            </button>
            <button
              onClick={() => addCard('evidence')}
              className="flex items-center gap-2 px-3 py-2 bg-amber-700 text-white rounded hover:bg-amber-800 transition-colors shadow-md"
            >
              <FileText className="w-4 h-4" />
              Evidência
            </button>
            <button
              onClick={() => addCard('note')}
              className="flex items-center gap-2 px-3 py-2 bg-amber-700 text-white rounded hover:bg-amber-800 transition-colors shadow-md"
            >
              <Link2 className="w-4 h-4" />
              Nota
            </button>
            
            <div className="border-l-2 border-amber-600/30 mx-1" />
            
            <button
              onClick={() => fileInputRef.current?.click()}
              className="flex items-center gap-2 px-3 py-2 bg-green-700 text-white rounded hover:bg-green-800 transition-colors shadow-md"
            >
              <Camera className="w-4 h-4" />
              Foto
            </button>
            <input
              ref={fileInputRef}
              type="file"
              accept="image/*"
              onChange={handlePhotoUpload}
              className="hidden"
            />
            
            <button
              onClick={addComment}
              className="flex items-center gap-2 px-3 py-2 bg-yellow-600 text-white rounded hover:bg-yellow-700 transition-colors shadow-md"
            >
              <StickyNote className="w-4 h-4" />
              Comentário
            </button>
            
            <div className="border-l-2 border-amber-600/30 mx-1" />
            
            <button
              onClick={() => setConnectingFrom(connectingFrom ? null : 'start')}
              className={cn(
                "flex items-center gap-2 px-3 py-2 text-white rounded transition-colors shadow-md",
                connectingFrom 
                  ? "bg-red-600 hover:bg-red-700" 
                  : "bg-red-500 hover:bg-red-600"
              )}
            >
              <Link2 className="w-4 h-4" />
              {connectingFrom ? 'Cancelar' : 'Conectar'}
            </button>
            
            <div className="border-l-2 border-amber-600/30 mx-1" />
            
            <button
              onClick={() => setShowComments(!showComments)}
              className="flex items-center gap-2 px-3 py-2 bg-purple-600 text-white rounded hover:bg-purple-700 transition-colors shadow-md"
            >
              {showComments ? <Eye className="w-4 h-4" /> : <EyeOff className="w-4 h-4" />}
              Comentários
            </button>
            
            <div className="border-l-2 border-amber-600/30 mx-1" />
            
            <button
              onClick={handleZoomOut}
              className="flex items-center gap-1 px-2 py-2 bg-gray-600 text-white rounded hover:bg-gray-700 transition-colors shadow-md"
              title="Zoom Out (Ctrl + -)"
            >
              <ZoomOut className="w-4 h-4" />
            </button>
            
            <span className="px-2 py-1 bg-gray-100 rounded text-sm font-mono min-w-[60px] text-center">
              {Math.round(zoom * 100)}%
            </span>
            
            <button
              onClick={handleZoomIn}
              className="flex items-center gap-1 px-2 py-2 bg-gray-600 text-white rounded hover:bg-gray-700 transition-colors shadow-md"
              title="Zoom In (Ctrl + +)"
            >
              <ZoomIn className="w-4 h-4" />
            </button>
            
            <button
              onClick={handleZoomReset}
              className="flex items-center gap-1 px-2 py-2 bg-gray-500 text-white rounded hover:bg-gray-600 transition-colors shadow-md"
              title="Reset Zoom (Ctrl + 0)"
            >
              <RotateCcw className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Zoomable Content Container */}
        <div 
          style={{
            transform: `scale(${zoom}) translate(${panOffset.x}px, ${panOffset.y}px)`,
            transformOrigin: '0 0',
            width: '100%',
            height: '100%',
            position: 'relative',
          }}
          onMouseDown={handleBoardMouseDown}
        >
        
        {/* Connection Lines */}
        <svg
          ref={svgRef}
          className="absolute inset-0 pointer-events-none z-10"
          style={{ width: '100%', height: '100%' }}
        >
          {connections.map((conn, index) => {
            const fromCard = cards.find(c => c.id === conn.from);
            const toCard = cards.find(c => c.id === conn.to);
            
            if (!fromCard || !toCard) return null;
            
            // Calculate curved path for more realistic string appearance
            const midX = (fromCard.x + toCard.x) / 2 + 140;
            const midY = (fromCard.y + toCard.y) / 2 + 50;
            const controlX = midX + (Math.random() - 0.5) * 30;
            const controlY = midY + (Math.random() - 0.5) * 30 + 20;
            
            return (
              <g key={index}>
                <path
                  d={`M ${fromCard.x + 140} ${fromCard.y + 50} Q ${controlX} ${controlY} ${toCard.x + 140} ${toCard.y + 50}`}
                  stroke="#B91C1C"
                  strokeWidth="2"
                  fill="none"
                  opacity="0.7"
                />
                <path
                  d={`M ${fromCard.x + 140} ${fromCard.y + 50} Q ${controlX} ${controlY} ${toCard.x + 140} ${toCard.y + 50}`}
                  stroke="#DC2626"
                  strokeWidth="1.5"
                  fill="none"
                  opacity="0.9"
                  strokeDasharray="0"
                />
              </g>
            );
          })}
        </svg>

        {/* Cards */}
        {cards.map(card => (
          <div
            key={card.id}
            onMouseDown={(e) => handleMouseDown(e, card.id)}
            style={{
              position: 'absolute',
              left: card.x,
              top: card.y,
              zIndex: draggedCard === card.id ? 50 : 25,
            }}
          >
            <DetectiveCard
              card={card}
              onUpdate={updateCard}
              onDelete={deleteCard}
              onStartConnection={handleStartConnection}
              isConnecting={connectingFrom !== null}
              isDragging={draggedCard === card.id}
              isSelected={selectedItems.includes(card.id)}
              onAvatarDrag={handleAvatarDrag}
            />
          </div>
        ))}
        
        {/* Polaroid Photos */}
        {polaroids.map(polaroid => (
          <div
            key={polaroid.id}
            onMouseDown={(e) => handleMouseDown(e, polaroid.id, 'polaroid')}
            style={{
              position: 'absolute',
              left: polaroid.x,
              top: polaroid.y,
              zIndex: draggedPolaroid === polaroid.id ? 55 : 30,
            }}
          >
            <PolaroidCard
              card={polaroid}
              onUpdate={updatePolaroid}
              onDelete={deletePolaroid}
              isDragging={draggedPolaroid === polaroid.id}
            />
          </div>
        ))}
        
        {/* Sticky Comments */}
        {showComments && comments.map(comment => (
          <div
            key={comment.id}
            onMouseDown={(e) => handleMouseDown(e, comment.id, 'comment')}
            style={{
              position: 'absolute',
              left: comment.x,
              top: comment.y,
              zIndex: draggedComment === comment.id ? 60 : 35,
            }}
          >
            <StickyComment
              comment={comment}
              onUpdate={updateComment}
              onDelete={deleteComment}
              isDragging={draggedComment === comment.id}
            />
          </div>
        ))}
        
        </div> {/* End of Zoomable Content Container */}
        
        {/* Character Details Modal */}
        <CharacterDetailsModal
          isOpen={characterDetailsModal.isOpen}
          character={characterDetailsModal.characterId ? characterDetails[characterDetailsModal.characterId] || null : null}
          onClose={() => setCharacterDetailsModal({ isOpen: false, characterId: null })}
          onUpdate={(updatedCharacter) => {
            setCharacterDetails(prev => ({
              ...prev,
              [updatedCharacter.id]: updatedCharacter
            }));
          }}
        />
      </div>
    </div>
  );
}