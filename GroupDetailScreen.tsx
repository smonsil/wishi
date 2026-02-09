import React, { useState, useEffect } from 'react';
import { Screen, Gift, Group, GroupMember, Friend } from '../types';
import { MOCK_WISHLIST, CURRENT_USER, MOCK_FRIENDS } from '../constants';

interface GroupDetailScreenProps {
  onNavigate: (screen: Screen) => void;
  group: Group | null;
}

export const GroupDetailScreen: React.FC<GroupDetailScreenProps> = ({ onNavigate, group }) => {
  // Local state to manage group updates (members) locally within the screen
  const [localGroup, setLocalGroup] = useState<Group | null>(group);
  
  const [activeTab, setActiveTab] = useState<'wishlist' | 'participants' | 'chat'>('wishlist');
  const [selectedCategory, setSelectedCategory] = useState('Todo');
  const [gifts, setGifts] = useState<Gift[]>(MOCK_WISHLIST);
  const [showAddMemberModal, setShowAddMemberModal] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');

  // Update local state if prop changes
  useEffect(() => {
      setLocalGroup(group);
  }, [group]);
  
  // Use local group data
  const groupName = localGroup?.name || 'Evento Desconocido';
  const groupType = localGroup?.type || 'other';
  const groupDate = localGroup?.date || 'TBD';
  const groupImage = localGroup?.image;
  const participants = localGroup?.participants || [];
  const location = localGroup?.location;
  const isSurprise = localGroup?.isSurprise;
  const isSurpriseWishlist = localGroup?.isSurpriseWishlist;
  const honoree = localGroup?.honoree;
  // NEW: Check for auto draw property
  const hasAutoDraw = localGroup?.isAutoDraw;

  // Logic: Only accepted members are "Confirmed" and in the chat
  const confirmedMembers = participants.filter(p => p.status === 'accepted');
  const confirmedCount = confirmedMembers.length;

  // Determine if Current User is organizer
  const currentUserRole = participants.find(p => p.id === CURRENT_USER.id)?.role;
  const isOrganizer = localGroup?.role === 'organizer' || currentUserRole === 'admin';

  // Determine if Current User is the Honoree (matches name for now, usually should match ID)
  const isHonoree = honoree === CURRENT_USER.name;

  // Determine if Current User Status is Accepted
  const myMemberStatus = participants.find(p => p.id === CURRENT_USER.id)?.status;
  const isConfirmed = myMemberStatus === 'accepted';

  // If surprise wishlist is active and user is organizer OR HONOREE, logic depends
  // OLD LOGIC: isWishlistHiddenForMe = isOrganizer && isSurpriseWishlist
  // NEW LOGIC: Honoree cannot see anything if isSurpriseWishlist is true.
  const isWishlistHiddenForMe = isOrganizer && isSurpriseWishlist;

  // Determine if Secret Santa widgets should show
  const isSecretSantaGroup = groupType === 'secret_santa';

  // --- ACTIONS ---

  const handleAddMember = (friend: Friend) => {
      if (!localGroup) return;

      const newMember: GroupMember = {
          id: friend.id,
          name: friend.name,
          avatar: friend.avatar,
          role: 'member',
          status: 'pending' // Starts as pending
      };

      const updatedParticipants = [...(localGroup.participants || []), newMember];
      
      setLocalGroup({
          ...localGroup,
          members: updatedParticipants.length,
          participants: updatedParticipants
      });
      setShowAddMemberModal(false);
  };

  const handleRemoveMember = (memberId: string) => {
      if (!localGroup) return;
      
      const updatedParticipants = (localGroup.participants || []).filter(p => p.id !== memberId);
      
      setLocalGroup({
          ...localGroup,
          members: updatedParticipants.length,
          participants: updatedParticipants
      });
  };

  const openMap = () => {
      if (location) {
          window.open(`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(location)}`, '_blank');
      }
  };

  // Filter friends available to add (exclude existing participants)
  const availableFriendsToAdd = MOCK_FRIENDS.filter(
      f => !participants.some(p => p.id === f.id) && 
      (f.name.toLowerCase().includes(searchTerm.toLowerCase()) || f.username.toLowerCase().includes(searchTerm.toLowerCase()))
  );


  const formatDisplayDate = (dateStr: string): string => {
      if (dateStr.match(/^\d{4}-\d{2}-\d{2}$/)) {
          const [y, m, d] = dateStr.split('-').map(Number);
          const date = new Date(y, m - 1, d);
          const months = ['Ene', 'Feb', 'Mar', 'Abr', 'May', 'Jun', 'Jul', 'Ago', 'Sep', 'Oct', 'Nov', 'Dic'];
          return `${d} ${months[date.getMonth()]}`;
      }
      return dateStr;
  };

  const getGroupIcon = () => {
      if (groupType === 'birthday') return 'cake';
      if (groupType === 'wedding') return 'favorite';
      if (groupType === 'secret_santa') return 'redeem';
      return 'celebration';
  };

  // --- Category Logic for Wishlist ---
  const categories = ['Tech', 'Hogar', 'Moda', 'Deportes', 'Otros'];

  const getCategoryForGift = (name: string) => {
      if (name.includes('Reloj') || name.includes('Auriculares')) return 'Tech';
      if (name.includes('Cerveza') || name.includes('Taza')) return 'Hogar';
      if (name.includes('Camiseta') || name.includes('Zapatillas')) return 'Moda';
      return 'Otros';
  };

  const handleReserveGift = (giftId: string) => {
    setGifts(prevGifts => prevGifts.map(gift => {
        if (gift.id === giftId) {
            return {
                ...gift,
                status: 'reserved',
                suggestedBy: CURRENT_USER.name
            };
        }
        return gift;
    }));
  };

  const handleCancelReservation = (giftId: string) => {
    setGifts(prevGifts => prevGifts.map(gift => {
        if (gift.id === giftId) {
            return {
                ...gift,
                status: 'available',
                suggestedBy: undefined
            };
        }
        return gift;
    }));
  };

  const filteredGifts = gifts.filter(gift => {
      if (selectedCategory === 'Todo') return true;
      return getCategoryForGift(gift.name) === selectedCategory;
  });

  const getStatusBadge = (status: GroupMember['status']) => {
      switch(status) {
          case 'accepted':
              return (
                  <div className="flex items-center gap-1 bg-green-100 dark:bg-green-500/20 text-green-600 dark:text-green-300 px-2 py-0.5 rounded-full border border-green-200 dark:border-green-500/30">
                      <span className="material-symbols-outlined text-[10px]">check_circle</span>
                      <span className="text-[10px] font-bold uppercase">Confirmado</span>
                  </div>
              );
          case 'pending':
              return (
                  <div className="flex items-center gap-1 bg-orange-100 dark:bg-orange-500/20 text-orange-600 dark:text-orange-300 px-2 py-0.5 rounded-full border border-orange-200 dark:border-orange-500/30">
                      <span className="material-symbols-outlined text-[10px]">schedule</span>
                      <span className="text-[10px] font-bold uppercase">Pendiente</span>
                  </div>
              );
          case 'rejected':
              return (
                  <div className="flex items-center gap-1 bg-red-100 dark:bg-red-500/20 text-red-600 dark:text-red-300 px-2 py-0.5 rounded-full border border-red-200 dark:border-red-500/30">
                      <span className="material-symbols-outlined text-[10px]">cancel</span>
                      <span className="text-[10px] font-bold uppercase">Rechazado</span>
                  </div>
              );
          default:
              return null;
      }
  };

  return (
    <div className="flex flex-col h-screen bg-transparent pb-24">
      {/* Navbar - Transparent/Glass */}
      <nav className="sticky top-0 z-50 bg-white/70 dark:bg-[#2e1065]/70 backdrop-blur-lg px-4 py-3 border-b border-white/50 dark:border-white/5">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <button onClick={() => onNavigate(Screen.HOME)} className="text-slate-900 dark:text-white">
                <span className="material-symbols-outlined">arrow_back_ios</span>
            </button>
            <h1 className="text-lg font-bold text-slate-900 dark:text-white truncate max-w-[200px]">{groupName}</h1>
          </div>
          <button className="p-2 rounded-full hover:bg-white/20 transition-colors">
            <span className="material-symbols-outlined text-slate-900 dark:text-white">settings</span>
          </button>
        </div>
      </nav>

      <div className="flex-1 overflow-y-auto">
        {/* Header Info */}
        <div className="flex flex-col items-center p-6 text-center pb-2">
            {groupImage && groupImage.startsWith('data:') ? (
                 <div className="size-24 rounded-2xl mb-4 shadow-lg shadow-primary/20 animate-float overflow-hidden border-4 border-white dark:border-white/10">
                     <img src={groupImage} alt={groupName} className="w-full h-full object-cover" />
                 </div>
            ) : (
                <div className="size-24 rounded-2xl bg-gradient-to-br from-primary to-secondary flex items-center justify-center mb-4 shadow-lg shadow-primary/20 animate-float border-4 border-white dark:border-white/10">
                    {groupImage && groupImage.startsWith('http') ? (
                         <img src={groupImage} alt={groupName} className="w-full h-full object-cover rounded-[12px]" />
                    ) : (
                        <span className="material-symbols-outlined text-4xl text-white">{getGroupIcon()}</span>
                    )}
                </div>
            )}
            
            <h2 className="text-2xl font-bold tracking-tight mb-1 text-slate-900 dark:text-white">{groupName}</h2>
            
            {honoree && (
               <div className="flex items-center gap-1.5 bg-gradient-to-r from-primary/10 to-secondary/10 px-3 py-1 rounded-full border border-primary/20 mb-2">
                  <span className="material-symbols-outlined text-sm text-secondary">person_celebrate</span>
                  <span className="text-xs font-bold text-slate-700 dark:text-white">Para: <span className="text-secondary">{honoree}</span></span>
               </div>
            )}

            <div className="flex flex-col items-center gap-2 mt-1">
                <p className="text-sm text-slate-500 dark:text-slate-400 font-medium flex items-center gap-2">
                    <span className="flex items-center gap-1 bg-slate-100 dark:bg-white/10 px-2 py-0.5 rounded-md">
                        <span className="material-symbols-outlined text-xs">calendar_today</span>
                        {formatDisplayDate(groupDate)}
                    </span>
                    <span className="flex items-center gap-1 bg-green-100 dark:bg-green-500/10 text-green-700 dark:text-green-300 px-2 py-0.5 rounded-md border border-green-200 dark:border-green-500/20">
                        <span className="material-symbols-outlined text-xs">check_circle</span>
                        <strong>{confirmedCount}</strong> Confirmados
                    </span>
                </p>

                {/* Location Badge */}
                {location && (
                    <button 
                        onClick={openMap}
                        className="flex items-center gap-1 bg-red-50 dark:bg-red-500/10 text-red-500 px-3 py-1 rounded-full border border-red-100 dark:border-red-500/20 hover:bg-red-100 transition-colors"
                    >
                        <span className="material-symbols-outlined text-sm">location_on</span>
                        <span className="text-xs font-bold">{location}</span>
                    </button>
                )}
            </div>
        </div>

        {/* SECRET SANTA REVEAL WIDGET - ONLY IF AUTO DRAW IS ENABLED */}
        {isSecretSantaGroup && hasAutoDraw && (
            <div className="px-4 mb-6">
                <div 
                    onClick={() => onNavigate(Screen.REVEAL)}
                    className="relative overflow-hidden rounded-2xl bg-gradient-to-r from-primary to-secondary p-0.5 shadow-md hover:shadow-lg transition-shadow cursor-pointer group"
                >
                    <div className="relative bg-white/90 dark:bg-[#2e1065]/90 backdrop-blur-md rounded-[14px] p-4 flex items-center justify-between group-hover:bg-white/80 transition-colors">
                        <div className="flex items-center gap-4">
                            <div className="size-12 rounded-full bg-primary/10 flex items-center justify-center text-primary border border-primary/20">
                                <span className="material-symbols-outlined animate-pulse">visibility</span>
                            </div>
                            <div>
                                <h3 className="text-slate-900 dark:text-white font-bold text-sm">Tu Objetivo</h3>
                                <p className="text-xs text-primary font-bold uppercase tracking-wide">Toca para revelar</p>
                            </div>
                        </div>
                        <span className="material-symbols-outlined text-slate-400 group-hover:text-primary transition-colors">chevron_right</span>
                        
                        {/* Sparkles */}
                        <div className="absolute top-2 right-10 text-yellow-300 animate-twinkle">✦</div>
                        <div className="absolute bottom-2 left-20 text-accent animate-twinkle" style={{animationDelay: '1s'}}>✦</div>
                    </div>
                </div>
            </div>
        )}

        {/* Tabs */}
        <div className="flex border-b border-slate-200 dark:border-white/10 mx-4">
            <button 
            onClick={() => setActiveTab('wishlist')}
            className={`flex-1 py-3 text-sm font-bold uppercase tracking-wide border-b-2 transition-colors ${activeTab === 'wishlist' ? 'border-primary text-primary' : 'border-transparent text-slate-400'}`}
            >
            Regalos
            </button>
            <button 
            onClick={() => setActiveTab('participants')}
            className={`flex-1 py-3 text-sm font-bold uppercase tracking-wide border-b-2 transition-colors ${activeTab === 'participants' ? 'border-primary text-primary' : 'border-transparent text-slate-400'}`}
            >
            Participantes
            </button>
            <button 
            onClick={() => setActiveTab('chat')}
            className={`flex-1 py-3 text-sm font-bold uppercase tracking-wide border-b-2 transition-colors ${activeTab === 'chat' ? 'border-primary text-primary' : 'border-transparent text-slate-400'}`}
            >
            Chat
            </button>
        </div>

        {/* Content */}
        <div className="p-4 space-y-4">
            {activeTab === 'wishlist' && (
            <>
                {/* HONOREE BLOCKING MESSAGE */}
                {isHonoree && isSurpriseWishlist ? (
                    <div className="flex flex-col items-center justify-center py-12 px-6 text-center animate-fade-in">
                         <div className="size-24 bg-gradient-to-tr from-primary to-secondary rounded-full flex items-center justify-center shadow-lg shadow-primary/30 mb-6 relative">
                             <span className="material-symbols-outlined text-5xl text-white">card_giftcard</span>
                             <div className="absolute -top-1 -right-1 bg-white dark:bg-[#2e1065] rounded-full p-1 border-2 border-primary">
                                 <span className="material-symbols-outlined text-xl text-primary">visibility_off</span>
                             </div>
                         </div>
                         <h3 className="text-2xl font-extrabold text-slate-900 dark:text-white mb-2">¡Es una sorpresa!</h3>
                         <p className="text-slate-500 dark:text-slate-400 font-medium leading-relaxed max-w-xs">
                             Como eres el homenajeado, no puedes ver la lista de regalos ni saber quién ha reservado qué. ¡Tendrás que esperar! 🤫
                         </p>
                    </div>
                ) : (
                    <>
                        <div className="flex items-center justify-between py-1">
                            <h3 className="text-lg font-bold text-slate-900 dark:text-white">Ideas de regalos</h3>
                        </div>

                        {/* Categories Filter - Horizontal Scroll */}
                        <div className="flex gap-2 overflow-x-auto hide-scrollbar pb-2 -mx-2 px-2 mb-2">
                            <button
                                onClick={() => setSelectedCategory('Todo')}
                                className={`flex h-8 shrink-0 items-center justify-center rounded-lg px-4 text-xs font-bold transition-all ${
                                    selectedCategory === 'Todo'
                                    ? 'bg-slate-900 dark:bg-white text-white dark:text-slate-900 shadow-md'
                                    : 'bg-white/50 dark:bg-white/5 text-slate-500 border border-white/50 dark:border-white/10'
                                }`}
                            >
                                Todo
                            </button>
                            {categories.map(cat => (
                                <button
                                    key={cat}
                                    onClick={() => setSelectedCategory(cat)}
                                    className={`flex h-8 shrink-0 items-center justify-center rounded-lg px-4 text-xs font-bold transition-all ${
                                        selectedCategory === cat
                                        ? 'bg-slate-900 dark:bg-white text-white dark:text-slate-900 shadow-md'
                                        : 'bg-white/50 dark:bg-white/5 text-slate-500 border border-white/50 dark:border-white/10'
                                    }`}
                                >
                                    {cat}
                                </button>
                            ))}
                        </div>

                        {filteredGifts.length === 0 ? (
                            <div className="flex flex-col items-center justify-center py-10 opacity-60">
                                <span className="material-symbols-outlined text-4xl mb-2 text-slate-400">filter_none</span>
                                <p className="text-sm font-bold text-slate-500">No hay regalos en esta categoría</p>
                            </div>
                        ) : (
                            filteredGifts.map((gift) => {
                                // Logic: If user is organizer and surprise wishlist is active, they see the item as available (no reserved badge)
                                // This prevents them from knowing if it's bought or who bought it.
                                
                                const isReserved = gift.status === 'reserved';
                                const showAsReserved = isReserved && !isWishlistHiddenForMe;
                                
                                return (
                                <div key={gift.id} className={`rounded-xl overflow-hidden shadow-sm backdrop-blur-md border transition-all animate-fade-in ${showAsReserved ? 'bg-white/40 dark:bg-white/5 border-slate-100 dark:border-white/5 opacity-80' : 'glass-card bg-white/60 dark:bg-white/5 border-white/50 dark:border-white/10'}`}>
                                    <div className="flex p-4 gap-4">
                                    <div className="w-24 h-24 rounded-lg bg-slate-50 dark:bg-white/5 shrink-0 bg-cover bg-center shadow-inner" style={{backgroundImage: `url('${gift.image}')`}}></div>
                                    <div className="flex-1 flex flex-col justify-between">
                                        <div>
                                        <div className="flex justify-between items-start">
                                            <h4 className="font-bold text-md leading-tight text-slate-900 dark:text-white">{gift.name}</h4>
                                            <span className={`material-symbols-outlined text-lg ${showAsReserved ? 'text-primary' : 'text-slate-300'}`}>
                                            {showAsReserved ? 'check_circle' : 'bookmark'}
                                            </span>
                                        </div>
                                        <p className={`font-bold text-lg mt-1 ${showAsReserved ? 'text-slate-400' : 'text-primary'}`}>${gift.price}</p>
                                        </div>
                                        <div className="flex items-center gap-2 mt-2">
                                        {!showAsReserved ? (
                                            <span className="px-2 py-0.5 rounded-full bg-accent/20 text-teal-700 dark:text-accent text-[10px] font-bold uppercase border border-accent/30">Disponible</span>
                                        ) : (
                                            <span className="px-2 py-0.5 rounded-full bg-slate-200 dark:bg-white/10 text-slate-600 dark:text-slate-400 text-[10px] font-bold uppercase">Reservado</span>
                                        )}
                                        <span className="text-[10px] text-slate-400 font-medium ml-auto">
                                            {getCategoryForGift(gift.name)}
                                        </span>
                                        </div>
                                    </div>
                                    </div>
                                    
                                    {!showAsReserved ? (
                                    <div className="px-4 pb-4">
                                        <button 
                                            onClick={() => handleReserveGift(gift.id)}
                                            // If hidden for me, maybe disable reserving? Or allow it? 
                                            // Usually organizer creates the list, so they shouldn't reserve their own gifts.
                                            disabled={isWishlistHiddenForMe}
                                            className={`w-full bg-gradient-to-r from-primary to-secondary py-3 rounded-xl text-white font-bold text-sm hover:opacity-90 transition-opacity shadow-lg shadow-primary/20 active:scale-95 transform ${isWishlistHiddenForMe ? 'opacity-50 cursor-not-allowed' : ''}`}
                                        >
                                            {isWishlistHiddenForMe ? 'Tu lista de deseos' : 'Reservar este regalo'}
                                        </button>
                                    </div>
                                    ) : (
                                    <div className="px-4 pb-4 flex items-center justify-between">
                                        <div className="flex items-center gap-2">
                                            <div className="w-6 h-6 rounded-full bg-secondary flex items-center justify-center text-[10px] text-white">
                                                {gift.suggestedBy === CURRENT_USER.name ? 'TÚ' : (gift.suggestedBy ? gift.suggestedBy[0] : 'U')}
                                            </div>
                                            <p className="text-xs text-slate-500 dark:text-slate-300 font-medium italic">
                                                Reservado por {gift.suggestedBy === CURRENT_USER.name ? 'Ti' : gift.suggestedBy}
                                            </p>
                                        </div>
                                        
                                        {/* Allow cancelling if I reserved it */}
                                        {gift.suggestedBy === CURRENT_USER.name && (
                                            <button 
                                                onClick={() => handleCancelReservation(gift.id)}
                                                className="text-[10px] font-bold text-red-400 hover:text-red-500 bg-red-50 dark:bg-red-500/10 px-2 py-1 rounded-lg border border-red-100 dark:border-red-500/20"
                                            >
                                                Cancelar
                                            </button>
                                        )}
                                    </div>
                                    )}
                                </div>
                            )})
                        )}
                    </>
                )}
            </>
            )}

            {/* NEW PARTICIPANTS TAB CONTENT */}
            {activeTab === 'participants' && (
                <div className="space-y-4">
                    <div className="flex items-center justify-between mb-2">
                        <h3 className="text-lg font-bold text-slate-900 dark:text-white flex items-center gap-2">
                            Miembros 
                            <span className="bg-slate-100 dark:bg-white/10 text-slate-600 dark:text-slate-300 text-xs px-2 py-0.5 rounded-full">{participants.length}</span>
                        </h3>
                        <button 
                            onClick={() => setShowAddMemberModal(true)}
                            className="text-primary font-bold text-xs flex items-center gap-1 hover:text-secondary transition-colors"
                        >
                            <span className="material-symbols-outlined text-sm">person_add</span> Invitar
                        </button>
                    </div>

                    {participants.length === 0 ? (
                        <div className="flex flex-col items-center justify-center py-10 opacity-60">
                            <span className="material-symbols-outlined text-4xl mb-2 text-slate-400">group_off</span>
                            <p className="text-sm font-bold text-slate-500">No hay participantes aún</p>
                        </div>
                    ) : (
                        <div className="space-y-3">
                            {participants.map((member) => (
                                <div key={member.id} className="flex items-center gap-3 p-3 rounded-2xl bg-white/60 dark:bg-white/5 border border-white/50 dark:border-white/10 shadow-sm animate-fade-in group">
                                    <div className="relative">
                                        <div className="size-12 rounded-full overflow-hidden border-2 border-white dark:border-white/10">
                                            <img src={member.avatar} alt={member.name} className="w-full h-full object-cover" />
                                        </div>
                                        {member.role === 'admin' && (
                                            <div className="absolute -bottom-1 -right-1 bg-gold text-white rounded-full p-0.5 border-2 border-white dark:border-slate-800 shadow-sm" title="Admin">
                                                <span className="material-symbols-outlined text-[10px] font-bold block">star</span>
                                            </div>
                                        )}
                                    </div>
                                    <div className="flex-1 min-w-0">
                                        <h4 className="font-bold text-slate-900 dark:text-white text-sm truncate">{member.name}</h4>
                                        <div className="flex items-center gap-2 mt-0.5">
                                            <span className="text-[10px] text-slate-500 dark:text-slate-400 font-medium bg-slate-100 dark:bg-white/10 px-1.5 py-0.5 rounded">
                                                {member.role === 'admin' ? 'Organizador' : 'Miembro'}
                                            </span>
                                        </div>
                                    </div>
                                    <div className="flex flex-col items-end gap-1">
                                        {getStatusBadge(member.status)}
                                        
                                        {/* REMOVE BUTTON */}
                                        {member.id !== CURRENT_USER.id && (
                                            <button 
                                                onClick={() => handleRemoveMember(member.id)}
                                                className="text-[10px] font-bold text-red-400 hover:text-red-500 flex items-center gap-0.5 opacity-0 group-hover:opacity-100 transition-opacity"
                                            >
                                                <span className="material-symbols-outlined text-[12px]">delete</span>
                                                Eliminar
                                            </button>
                                        )}
                                    </div>
                                </div>
                            ))}
                        </div>
                    )}
                </div>
            )}

            {activeTab === 'chat' && (
            <div className="flex flex-col h-full">
                {/* UNCONFIRMED MEMBER BLOCKING */}
                {!isConfirmed ? (
                     <div className="flex flex-col h-64 justify-center items-center text-slate-400 p-8 text-center animate-fade-in">
                        <div className="size-24 rounded-full bg-orange-100 dark:bg-orange-500/10 flex items-center justify-center mb-6 border-2 border-orange-200 dark:border-orange-500/20">
                            <span className="material-symbols-outlined text-5xl text-orange-500">lock_clock</span>
                        </div>
                        <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-2">Asistencia Pendiente</h3>
                        <p className="text-sm text-slate-500 dark:text-slate-400 max-w-xs mb-6">
                            Debes confirmar tu asistencia al evento para poder unirte a la conversación.
                        </p>
                        <button 
                            // In a real app, this would trigger a status update API call
                            onClick={() => {
                                alert("En una app real, esto confirmaría tu asistencia.");
                            }}
                            className="px-6 py-3 bg-gradient-to-r from-primary to-secondary text-white rounded-xl font-bold text-sm shadow-lg active:scale-95 transition-transform"
                        >
                            Confirmar Asistencia
                        </button>
                    </div>
                ) : (
                    /* CONFIRMED MEMBERS LOGIC */
                    <>
                        {isSurprise && isHonoree ? (
                            /* SURPRISE MODE PLACEHOLDER FOR HONOREE (Using same flag logic as Organizer before, but specific for Honoree now) */
                            <div className="flex flex-col h-64 justify-center items-center text-slate-400 p-8 text-center animate-fade-in">
                                <div className="size-24 rounded-full bg-secondary/10 flex items-center justify-center mb-6 border-2 border-secondary/20">
                                    <span className="material-symbols-outlined text-5xl text-secondary">visibility_off</span>
                                </div>
                                <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-2">¡Shhh! Es una sorpresa</h3>
                                <p className="text-sm text-slate-500 dark:text-slate-400 max-w-xs">
                                    Este grupo está en modo sorpresa. ¡No puedes ver los mensajes para no arruinar el secreto!
                                </p>
                                <div className="mt-6 px-4 py-2 bg-yellow-50 dark:bg-yellow-500/10 rounded-lg border border-yellow-200 dark:border-yellow-500/20">
                                    <p className="text-xs font-bold text-yellow-700 dark:text-yellow-400 flex items-center gap-1">
                                        <span className="material-symbols-outlined text-sm">lock</span>
                                        Chat bloqueado para el homenajeado
                                    </p>
                                </div>
                            </div>
                        ) : (
                            /* REGULAR CHAT */
                            <>
                                {/* Chat Header with Participants */}
                                <div className="mb-4 bg-white/50 dark:bg-white/5 rounded-2xl p-3 border border-white/40 dark:border-white/10">
                                    <p className="text-[10px] font-bold uppercase tracking-widest text-slate-500 mb-2 ml-1">En el chat ({confirmedCount})</p>
                                    <div className="flex -space-x-2 overflow-x-auto py-1 px-1">
                                        {confirmedMembers.length > 0 ? (
                                            confirmedMembers.map(m => (
                                                <div key={m.id} className="size-8 rounded-full border-2 border-white dark:border-slate-800 relative group cursor-pointer" title={m.name}>
                                                    <img src={m.avatar} alt={m.name} className="w-full h-full rounded-full object-cover" />
                                                    <div className="absolute inset-0 bg-green-500/20 rounded-full border border-green-500/50"></div>
                                                </div>
                                            ))
                                        ) : (
                                            <p className="text-xs text-slate-400 italic pl-1">Nadie ha confirmado aún...</p>
                                        )}
                                    </div>
                                </div>

                                <div className="flex flex-col h-64 justify-center items-center text-slate-400">
                                    <div className="size-20 rounded-full bg-white/30 flex items-center justify-center mb-4">
                                        <span className="material-symbols-outlined text-4xl text-primary/50">forum</span>
                                    </div>
                                    <p className="text-sm font-bold">Chat del Evento</p>
                                    <p className="text-xs mt-2 text-center max-w-[200px] text-slate-500">Solo los miembros confirmados pueden participar en esta conversación.</p>
                                    <button className="mt-4 px-6 py-2 bg-primary text-white rounded-full font-bold text-xs shadow-lg shadow-primary/30">
                                        Iniciar Conversación
                                    </button>
                                </div>
                            </>
                        )}
                    </>
                )}
            </div>
            )}
        </div>
      </div>

      {/* ADD MEMBER MODAL */}
      {showAddMemberModal && (
          <div className="fixed inset-0 z-[60] flex items-end sm:items-center justify-center bg-black/40 backdrop-blur-sm animate-fade-in">
              <div className="w-full max-w-md bg-white dark:bg-[#1e293b] rounded-t-[2rem] sm:rounded-[2rem] p-6 shadow-2xl animate-float relative h-[80vh] sm:h-auto flex flex-col">
                  <div className="flex justify-between items-center mb-4 shrink-0">
                      <h3 className="text-lg font-bold text-slate-900 dark:text-white">Añadir Participantes</h3>
                      <button onClick={() => setShowAddMemberModal(false)} className="p-2 bg-slate-100 dark:bg-white/5 rounded-full hover:bg-slate-200 transition-colors">
                          <span className="material-symbols-outlined text-slate-600 dark:text-white">close</span>
                      </button>
                  </div>
                  
                  {/* Search in Modal */}
                  <div className="relative mb-4 shrink-0">
                      <span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 text-lg">search</span>
                      <input 
                          type="text" 
                          value={searchTerm}
                          onChange={(e) => setSearchTerm(e.target.value)}
                          placeholder="Buscar amigos..." 
                          className="w-full h-12 bg-slate-50 dark:bg-white/5 border border-slate-200 dark:border-white/10 rounded-xl pl-10 pr-4 text-slate-900 dark:text-white font-medium focus:outline-none focus:ring-2 focus:ring-primary/50 transition-all"
                      />
                  </div>

                  <div className="flex-1 overflow-y-auto space-y-2 pr-1">
                      {availableFriendsToAdd.length > 0 ? (
                          availableFriendsToAdd.map(friend => (
                              <div key={friend.id} className="flex items-center justify-between p-3 rounded-2xl bg-slate-50 dark:bg-white/5 border border-slate-100 dark:border-white/5">
                                  <div className="flex items-center gap-3">
                                      <div className="size-10 rounded-full overflow-hidden">
                                          <img src={friend.avatar} alt={friend.name} className="w-full h-full object-cover" />
                                      </div>
                                      <div>
                                          <h4 className="font-bold text-slate-900 dark:text-white text-sm">{friend.name}</h4>
                                          <p className="text-xs text-slate-500 dark:text-slate-400">{friend.username}</p>
                                      </div>
                                  </div>
                                  <button 
                                      onClick={() => handleAddMember(friend)}
                                      className="px-3 py-1.5 bg-primary text-white text-xs font-bold rounded-lg shadow-sm hover:bg-primary/90 transition-colors"
                                  >
                                      Añadir
                                  </button>
                              </div>
                          ))
                      ) : (
                          <div className="text-center py-8 text-slate-400">
                              <p className="text-xs">No se encontraron amigos para añadir.</p>
                          </div>
                      )}
                  </div>
              </div>
          </div>
      )}
    </div>
  );
};