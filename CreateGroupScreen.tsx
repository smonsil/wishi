import React, { useState, useRef, useEffect } from 'react';
import { Screen, Group, Friend, FriendList, GroupMember, User } from '../types';
import { MOCK_FRIENDS, CURRENT_USER } from '../constants';

interface CreateGroupScreenProps {
  onNavigate: (screen: Screen) => void;
  onAddGroup: (group: Group) => void;
  initialData?: Partial<Group> | null;
  friendLists: FriendList[]; // Passed from App
  allFriends: Friend[]; // Need to know details to add them
}

export const CreateGroupScreen: React.FC<CreateGroupScreenProps> = ({ onNavigate, onAddGroup, initialData, friendLists, allFriends }) => {
  const [selectedType, setSelectedType] = useState<'birthday' | 'secret_santa' | 'wedding' | 'other'>('secret_santa');
  const [customEventName, setCustomEventName] = useState('');
  const [customIcon, setCustomIcon] = useState('celebration');
  const [groupImage, setGroupImage] = useState<string | null>(null);
  const [groupName, setGroupName] = useState('');
  
  // Honoree State
  const [honoree, setHonoree] = useState(''); 
  const [selectedHonoreeUser, setSelectedHonoreeUser] = useState<Friend | User | null>(null);
  const [showHonoreeSuggestions, setShowHonoreeSuggestions] = useState(false);

  const [groupDate, setGroupDate] = useState('');
  const [location, setLocation] = useState('');
  const [isGettingLocation, setIsGettingLocation] = useState(false);

  // Toggles (Hidden from UI but functional logic)
  const [isAutoDraw, setIsAutoDraw] = useState(false);
  const [isSurprise, setIsSurprise] = useState(false);
  const [isSurpriseWishlist, setIsSurpriseWishlist] = useState(false); 
  
  // Participants management
  const [invitedFriends, setInvitedFriends] = useState<Friend[]>([]);
  const [showAddParticipantModal, setShowAddParticipantModal] = useState(false);
  const [participantSearchTerm, setParticipantSearchTerm] = useState('');

  const fileInputRef = useRef<HTMLInputElement>(null);

  // Scroll to top on mount
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  // Effect to populate form if initialData is provided
  useEffect(() => {
    if (initialData) {
        if (initialData.name) setGroupName(initialData.name);
        if (initialData.type) setSelectedType(initialData.type as any);
        if (initialData.date) setGroupDate(initialData.date);
        if (initialData.image) setGroupImage(initialData.image);
        if (initialData.location) setLocation(initialData.location);
        if (initialData.honoree) setHonoree(initialData.honoree);
        if (initialData.isSurprise) setIsSurprise(initialData.isSurprise);
        if (initialData.isSurpriseWishlist) setIsSurpriseWishlist(initialData.isSurpriseWishlist);
    }
  }, [initialData]);

  const handleImageUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setGroupImage(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const triggerFileInput = () => {
    fileInputRef.current?.click();
  };

  const handleGetLocation = () => {
    if (!navigator.geolocation) {
        alert('Geolocalización no soportada por su navegador');
        return;
    }
    setIsGettingLocation(true);
    navigator.geolocation.getCurrentPosition(
        (position) => {
            // Simulate reverse geocoding
            const { latitude, longitude } = position.coords;
            console.log(latitude, longitude);
            setTimeout(() => {
                setLocation('Gran Vía, 28, Madrid'); // Mock result
                setIsGettingLocation(false);
            }, 1000);
        },
        () => {
            alert('No se pudo obtener la ubicación');
            setIsGettingLocation(false);
        }
    );
  };

  // Import all friends from a list
  const importFriendList = (list: FriendList) => {
    const friendsToAdd = allFriends.filter(f => list.memberIds.includes(f.id));
    
    // Merge avoiding duplicates
    const uniqueFriends = [...invitedFriends];
    friendsToAdd.forEach(f => {
        if (!uniqueFriends.find(existing => existing.id === f.id)) {
            uniqueFriends.push(f);
        }
    });
    setInvitedFriends(uniqueFriends);
  };

  const removeFriend = (id: string) => {
    setInvitedFriends(invitedFriends.filter(f => f.id !== id));
  };

  // Add specific friend from Modal
  const handleAddParticipant = (friend: Friend) => {
      if (!invitedFriends.find(f => f.id === friend.id)) {
          setInvitedFriends([...invitedFriends, friend]);
      }
      // Keep modal open to add more or close it? Let's keep it open but maybe show feedback
      // For this UX, closing is often cleaner or showing a checkmark. 
      // Let's close it for single add, or keep open. Let's keep open for bulk add feel.
  };

  const isFriendInvited = (id: string) => invitedFriends.some(f => f.id === id);

  const handleCreateGroup = () => {
    if (!groupName) return;

    // Build the participants list with status
    const participants: GroupMember[] = [
        // Admin (Current User)
        {
            id: CURRENT_USER.id,
            name: CURRENT_USER.name,
            avatar: CURRENT_USER.avatar,
            role: 'admin',
            status: 'accepted'
        },
        // Invited Members (Pending)
        ...invitedFriends.map(f => ({
            id: f.id,
            name: f.name,
            avatar: f.avatar,
            role: 'member' as const,
            status: 'pending' as const
        }))
    ];

    // Construct new group
    const newGroup: Group = {
        id: `g${Date.now()}`,
        name: groupName,
        type: selectedType === 'other' ? 'birthday' : selectedType as any,
        date: groupDate || 'TBD',
        members: participants.length, 
        image: groupImage || 'https://via.placeholder.com/150',
        role: 'organizer',
        participants: participants, // Add the participants list
        location: location,
        isSurprise: isSurprise,
        isSurpriseWishlist: isSurpriseWishlist,
        honoree: honoree,
        isAutoDraw: isAutoDraw
    };

    onAddGroup(newGroup);
    onNavigate(Screen.ALL_GROUPS);
  };

  // Logic for Honoree Selection
  const handleSelectHonoree = (user: Friend | User) => {
      setHonoree(user.name);
      setSelectedHonoreeUser(user);
      setShowHonoreeSuggestions(false);

      // Auto-Activate Surprise Features if Honoree is Self
      if (user.id === CURRENT_USER.id) {
          setIsSurprise(true);
          setIsSurpriseWishlist(true);
      } else {
          // If not self, usually standard settings (can be manually adjusted if we had buttons, but defaults to false now)
          setIsSurprise(false);
          setIsSurpriseWishlist(false);
      }
  };

  const handleClearHonoree = () => {
      setHonoree('');
      setSelectedHonoreeUser(null);
      setIsSurprise(false);
      setIsSurpriseWishlist(false);
  };

  // Icons for custom events
  const availableIcons = [
    { id: 'celebration', icon: 'celebration', color: 'text-purple-500' },
    { id: 'baby', icon: 'child_care', color: 'text-blue-400' },
    { id: 'school', icon: 'school', color: 'text-indigo-500' },
    { id: 'sport', icon: 'sports_soccer', color: 'text-emerald-500' },
    { id: 'travel', icon: 'flight', color: 'text-sky-500' },
    { id: 'food', icon: 'restaurant', color: 'text-orange-500' },
    { id: 'party', icon: 'nightlife', color: 'text-fuchsia-500' },
    { id: 'pets', icon: 'pets', color: 'text-amber-600' },
    { id: 'game', icon: 'videogame_asset', color: 'text-rose-500' },
    { id: 'music', icon: 'music_note', color: 'text-pink-500' },
    { id: 'summer', icon: 'beach_access', color: 'text-cyan-500' },
    { id: 'gym', icon: 'fitness_center', color: 'text-red-500' },
    { id: 'cinema', icon: 'movie', color: 'text-slate-600' },
    { id: 'art', icon: 'palette', color: 'text-violet-500' },
    { id: 'coffee', icon: 'local_cafe', color: 'text-amber-700' },
    { id: 'luxury', icon: 'diamond', color: 'text-cyan-400' }
  ];

  const getCustomIconColor = () => {
    return availableIcons.find(i => i.icon === customIcon)?.color || 'text-accent';
  };

  // Filter friends for honoree suggestion
  const filteredHonoreeFriends = allFriends.filter(f => 
      f.name.toLowerCase().includes(honoree.toLowerCase())
  );

  // Filter friends for participants modal
  const filteredParticipantsToAdd = allFriends.filter(f => 
    f.name.toLowerCase().includes(participantSearchTerm.toLowerCase()) || 
    f.username.toLowerCase().includes(participantSearchTerm.toLowerCase())
  );

  return (
    <div className="flex flex-col min-h-screen pb-24 relative overflow-x-hidden">
      {/* Background Decor */}
      <div className="absolute top-0 left-0 w-full h-64 bg-gradient-to-b from-primary/10 to-transparent pointer-events-none"></div>

      {/* Header */}
      <div className="flex items-center p-4 pt-6 justify-between relative z-10">
        <button 
          onClick={() => onNavigate(Screen.HOME)} 
          className="size-10 rounded-full bg-white/60 dark:bg-white/10 backdrop-blur-md flex items-center justify-center text-slate-800 dark:text-white border border-white/50 shadow-sm"
        >
          <span className="material-symbols-outlined pl-1">arrow_back_ios</span>
        </button>
        <h2 className="text-lg font-bold text-slate-900 dark:text-white">Nuevo Evento</h2>
        <div className="size-10"></div> {/* Spacer */}
      </div>

      <div className="px-6 mt-2 flex-1 relative z-10">
        <h1 className="text-3xl font-extrabold text-slate-900 dark:text-white mb-6 leading-tight">
          Vamos a organizar<br />
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-secondary">algo mágico.</span>
        </h1>

        {/* Form */}
        <div className="space-y-6">
          
          {/* Group Avatar / Image Upload */}
          <div className="flex justify-center">
            <input 
                type="file" 
                ref={fileInputRef} 
                accept="image/*" 
                onChange={handleImageUpload} 
                className="hidden" 
            />
            <div 
                onClick={triggerFileInput}
                className="relative group cursor-pointer"
            >
                <div className={`size-28 rounded-full flex items-center justify-center overflow-hidden transition-all duration-300 ${groupImage ? 'border-4 border-white dark:border-white/10 shadow-xl' : 'bg-white/40 dark:bg-white/5 border-2 border-dashed border-slate-300 dark:border-white/20 hover:bg-white/60'}`}>
                    {groupImage ? (
                        <img src={groupImage} alt="Group" className="w-full h-full object-cover" />
                    ) : (
                        <div className="flex flex-col items-center text-slate-400 dark:text-slate-500">
                             <span className="material-symbols-outlined text-3xl mb-1">add_a_photo</span>
                             <span className="text-[9px] font-bold uppercase tracking-widest">Foto</span>
                        </div>
                    )}
                </div>
                <button className="absolute bottom-0 right-0 bg-primary text-white p-2 rounded-full shadow-lg border-2 border-white dark:border-[#2e1065] hover:scale-110 transition-transform">
                    <span className="material-symbols-outlined text-lg">photo_camera</span>
                </button>
            </div>
          </div>

          {/* Group Name & Honoree */}
          <div className="space-y-4">
              <div className="space-y-2">
                <label className="text-xs font-bold uppercase tracking-widest text-slate-500 ml-1">Nombre del Grupo</label>
                <input 
                  type="text" 
                  value={groupName}
                  onChange={(e) => setGroupName(e.target.value)}
                  placeholder="Ej: Cumpleaños sorpresa" 
                  className="w-full h-14 bg-white/60 dark:bg-white/5 border border-white/50 dark:border-white/10 rounded-2xl px-4 text-slate-900 dark:text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-primary/50 transition-all backdrop-blur-md shadow-sm font-semibold"
                />
              </div>

              {/* Honoree Input with Search - UPDATED UI */}
              <div className="space-y-2 relative z-20">
                <label className="text-xs font-bold uppercase tracking-widest text-slate-500 ml-1 flex items-center gap-1">
                    <span className="material-symbols-outlined text-sm">person_celebrate</span>
                    Homenajeado (Opcional)
                </label>
                <div className="relative">
                    {/* If selected user exists, show Pill UI instead of Input */}
                    {selectedHonoreeUser ? (
                        <div className="w-full h-14 bg-secondary/10 border border-secondary/30 rounded-2xl px-2 flex items-center justify-between animate-fade-in backdrop-blur-md">
                             <div className="flex items-center gap-3">
                                 <div className="size-10 rounded-full border border-secondary/50 overflow-hidden ml-1">
                                     <img src={selectedHonoreeUser.avatar} alt="Honoree" className="w-full h-full object-cover" />
                                 </div>
                                 <div>
                                     <p className="text-sm font-bold text-slate-900 dark:text-white leading-tight">{selectedHonoreeUser.name}</p>
                                     <p className="text-[10px] text-secondary font-bold">Seleccionado</p>
                                 </div>
                             </div>
                             <button 
                                onClick={handleClearHonoree}
                                className="p-2 mr-1 hover:bg-black/5 dark:hover:bg-white/10 rounded-full transition-colors"
                             >
                                 <span className="material-symbols-outlined text-slate-500 text-lg">close</span>
                             </button>
                        </div>
                    ) : (
                        // Standard Input
                        <>
                            <input 
                                type="text" 
                                value={honoree}
                                onChange={(e) => {
                                    setHonoree(e.target.value);
                                    setShowHonoreeSuggestions(true);
                                }}
                                onFocus={() => setShowHonoreeSuggestions(true)}
                                onBlur={() => setTimeout(() => setShowHonoreeSuggestions(false), 200)}
                                placeholder="¿Para quién es la sorpresa?" 
                                className="w-full h-14 bg-white/60 dark:bg-white/5 border border-white/50 dark:border-white/10 rounded-2xl px-4 text-slate-900 dark:text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-secondary/50 transition-all backdrop-blur-md shadow-sm font-semibold"
                            />
                            
                            {/* Suggestions Dropdown */}
                            {showHonoreeSuggestions && (
                                <div className="absolute top-full left-0 right-0 mt-2 bg-white/90 dark:bg-[#1e293b]/95 backdrop-blur-xl border border-white/20 dark:border-white/10 rounded-2xl shadow-xl max-h-60 overflow-y-auto animate-fade-in z-50">
                                    {/* Option: Current User */}
                                    <button 
                                        onMouseDown={() => handleSelectHonoree(CURRENT_USER)}
                                        className="w-full text-left p-3 hover:bg-secondary/10 transition-colors flex items-center gap-3 border-b border-slate-100 dark:border-white/5"
                                    >
                                        <div className="size-8 rounded-full border border-secondary/30 overflow-hidden">
                                            <img src={CURRENT_USER.avatar} alt="Me" className="w-full h-full object-cover" />
                                        </div>
                                        <div>
                                            <p className="text-sm font-bold text-slate-900 dark:text-white">Yo ({CURRENT_USER.name})</p>
                                            <p className="text-[10px] text-secondary">Organizador</p>
                                        </div>
                                    </button>

                                    {/* Friend Suggestions */}
                                    {filteredHonoreeFriends.length > 0 ? (
                                        filteredHonoreeFriends.map(friend => (
                                            <button 
                                                key={friend.id}
                                                onMouseDown={() => handleSelectHonoree(friend)}
                                                className="w-full text-left p-3 hover:bg-primary/10 transition-colors flex items-center gap-3"
                                            >
                                                <div className="size-8 rounded-full border border-slate-200 dark:border-white/10 overflow-hidden">
                                                    <img src={friend.avatar} alt={friend.name} className="w-full h-full object-cover" />
                                                </div>
                                                <div>
                                                    <p className="text-sm font-bold text-slate-900 dark:text-white">{friend.name}</p>
                                                    <p className="text-[10px] text-slate-500">{friend.username}</p>
                                                </div>
                                            </button>
                                        ))
                                    ) : (
                                        honoree && (
                                            <div className="p-3 text-center text-xs text-slate-400 italic">
                                                Usar "{honoree}" como nombre libre
                                            </div>
                                        )
                                    )}
                                </div>
                            )}
                        </>
                    )}
                </div>
              </div>

              {/* SURPRISE TOGGLES SECTION REMOVED */}
          </div>

          {/* Group Type Selector */}
          <div className="space-y-2">
            <label className="text-xs font-bold uppercase tracking-widest text-slate-500 ml-1">Tipo de Evento</label>
            <div className="grid grid-cols-2 gap-3">
              {[
                { id: 'secret_santa', label: 'Amigo Invisible', icon: 'featured_seasonal_and_gifts', color: 'text-primary' },
                { id: 'birthday', label: 'Cumpleaños', icon: 'cake', color: 'text-orange-400' },
                { id: 'wedding', label: 'Boda / Evento', icon: 'favorite', color: 'text-secondary' },
                // Dynamic 'Other' button that updates based on selection
                { 
                  id: 'other', 
                  label: selectedType === 'other' && customEventName ? customEventName : 'Otro / Personalizar', 
                  icon: selectedType === 'other' ? customIcon : 'edit_square', 
                  color: selectedType === 'other' ? getCustomIconColor() : 'text-accent' 
                }
              ].map((type) => (
                <button
                  key={type.id}
                  onClick={() => setSelectedType(type.id as any)}
                  className={`relative p-4 rounded-2xl border transition-all duration-300 flex flex-col items-center gap-2 overflow-hidden ${
                    selectedType === type.id 
                      ? 'bg-white/80 dark:bg-white/10 border-primary shadow-lg shadow-primary/10 scale-[1.02]' 
                      : 'bg-white/40 dark:bg-white/5 border-transparent hover:bg-white/60'
                  }`}
                >
                  <span className={`material-symbols-outlined text-3xl ${type.color} transition-colors duration-300`}>{type.icon}</span>
                  <span className={`text-xs font-bold truncate max-w-full ${selectedType === type.id ? 'text-slate-900 dark:text-white' : 'text-slate-500'}`}>{type.label}</span>
                  
                  {selectedType === type.id && (
                    <div className="absolute top-2 right-2 size-2 bg-primary rounded-full animate-pulse"></div>
                  )}
                </button>
              ))}
            </div>

            {/* CUSTOM EVENT CONFIGURATION */}
            {selectedType === 'other' && (
              <div className="mt-4 p-5 rounded-3xl bg-white/40 dark:bg-white/5 border border-white/50 dark:border-white/10 animate-fade-in backdrop-blur-md shadow-sm">
                <div className="space-y-5">
                  <div className="space-y-2">
                    <label className="text-[10px] font-bold uppercase tracking-widest text-slate-500 flex items-center gap-1">
                      <span className="material-symbols-outlined text-sm">edit</span> Nombre del tipo
                    </label>
                    <input 
                      type="text" 
                      value={customEventName}
                      onChange={(e) => setCustomEventName(e.target.value)}
                      placeholder="Ej: Baby Shower, Graduación..." 
                      className="w-full h-12 bg-white/70 dark:bg-white/10 border border-white/50 dark:border-white/10 rounded-xl px-4 text-slate-900 dark:text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-accent/50 transition-all font-semibold text-sm"
                    />
                  </div>

                  <div className="space-y-2">
                    <label className="text-[10px] font-bold uppercase tracking-widest text-slate-500 flex items-center gap-1">
                      <span className="material-symbols-outlined text-sm">palette</span> Elige un icono
                    </label>
                    <div className="grid grid-cols-4 gap-3">
                      {availableIcons.map((item) => (
                        <button
                          key={item.id}
                          onClick={() => setCustomIcon(item.icon)}
                          className={`aspect-square rounded-2xl flex items-center justify-center transition-all duration-200 border ${
                            customIcon === item.icon 
                              ? 'bg-white/80 dark:bg-white/20 border-primary shadow-md scale-105' 
                              : 'bg-white/40 dark:bg-white/5 border-transparent hover:bg-white/60'
                          }`}
                        >
                          <span className={`material-symbols-outlined text-2xl ${item.color}`}>{item.icon}</span>
                        </button>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* Date, Budget, Location Row */}
          <div className="space-y-4">
             <div className="flex gap-4">
                <div className="flex-1 space-y-2">
                  <label className="text-xs font-bold uppercase tracking-widest text-slate-500 ml-1">Fecha</label>
                  <div className="relative">
                    <input 
                        type="date"
                        value={groupDate}
                        onChange={(e) => setGroupDate(e.target.value)} 
                        className="w-full h-14 bg-white/60 dark:bg-white/5 border border-white/50 dark:border-white/10 rounded-2xl px-4 text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-primary/50 transition-all backdrop-blur-md shadow-sm font-semibold"
                    />
                  </div>
                </div>
                <div className="flex-1 space-y-2">
                   <label className="text-xs font-bold uppercase tracking-widest text-slate-500 ml-1">Presupuesto</label>
                   <div className="relative">
                     <span className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 font-bold">€</span>
                     <input 
                        type="number" 
                        placeholder="20"
                        className="w-full h-14 bg-white/60 dark:bg-white/5 border border-white/50 dark:border-white/10 rounded-2xl pl-8 pr-4 text-slate-900 dark:text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-primary/50 transition-all backdrop-blur-md shadow-sm font-semibold"
                    />
                   </div>
                </div>
             </div>

             {/* Location Input with GPS */}
             <div className="space-y-2">
                 <label className="text-xs font-bold uppercase tracking-widest text-slate-500 ml-1">Ubicación / Celebración</label>
                 <div className="flex gap-2">
                    <div className="relative flex-1">
                        <input 
                            type="text" 
                            value={location}
                            onChange={(e) => setLocation(e.target.value)}
                            placeholder="Ej: Calle Mayor, 10" 
                            className="w-full h-14 bg-white/60 dark:bg-white/5 border border-white/50 dark:border-white/10 rounded-2xl pl-10 pr-4 text-slate-900 dark:text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-primary/50 transition-all backdrop-blur-md shadow-sm font-semibold"
                        />
                        <span className="absolute left-3 top-1/2 -translate-y-1/2 material-symbols-outlined text-slate-400">location_on</span>
                    </div>
                    <button 
                        onClick={handleGetLocation}
                        disabled={isGettingLocation}
                        className="size-14 rounded-2xl bg-white/60 dark:bg-white/5 border border-white/50 dark:border-white/10 flex items-center justify-center text-primary hover:bg-white/80 transition-colors shadow-sm"
                        title="Usar mi ubicación"
                    >
                        <span className={`material-symbols-outlined ${isGettingLocation ? 'animate-spin' : ''}`}>
                            {isGettingLocation ? 'refresh' : 'my_location'}
                        </span>
                    </button>
                 </div>
             </div>
          </div>

          {/* Invite Friends Section */}
          <div className="space-y-3">
             <div className="flex justify-between items-end">
                <label className="text-xs font-bold uppercase tracking-widest text-slate-500 ml-1">Participantes</label>
             </div>

             {/* Friend Lists (Circles) Quick Chips */}
             {friendLists.length > 0 && (
                 <div className="flex gap-2 overflow-x-auto hide-scrollbar pb-2">
                    <span className="text-[10px] font-bold text-slate-400 self-center shrink-0 mr-1">Importar de:</span>
                    {friendLists.map(list => (
                        <button
                            key={list.id}
                            onClick={() => importFriendList(list)}
                            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-bold whitespace-nowrap transition-all border ${list.color} bg-opacity-10 border-current hover:bg-opacity-20`}
                        >
                            <span className="material-symbols-outlined text-[14px]">{list.icon}</span>
                            {list.name}
                        </button>
                    ))}
                 </div>
             )}

             <div className="flex gap-2 overflow-x-auto pb-2 -mx-2 px-2 hide-scrollbar">
                {/* Me */}
                <div className="flex flex-col items-center gap-1 shrink-0">
                    <div className="size-14 rounded-full border-2 border-primary p-0.5">
                        <img src={CURRENT_USER.avatar} className="w-full h-full rounded-full object-cover" />
                    </div>
                    <span className="text-[10px] font-bold text-primary">Tú (Admin)</span>
                </div>
                
                {/* Invited Friends */}
                {invitedFriends.map(friend => (
                    <div key={friend.id} className="flex flex-col items-center gap-1 shrink-0 relative group">
                         <div className="size-14 rounded-full border-2 border-white dark:border-white/10 p-0.5 bg-white/50 dark:bg-white/5">
                            <img src={friend.avatar} className="w-full h-full rounded-full object-cover" />
                         </div>
                         <span className="text-[10px] font-bold text-slate-500 truncate w-14 text-center">{friend.name.split(' ')[0]}</span>
                         
                         {/* Remove Button */}
                         <button 
                            onClick={() => removeFriend(friend.id)}
                            className="absolute -top-1 -right-1 size-5 bg-red-500 text-white rounded-full flex items-center justify-center border border-white opacity-0 group-hover:opacity-100 transition-opacity"
                         >
                             <span className="material-symbols-outlined text-[12px] font-bold">close</span>
                         </button>
                    </div>
                ))}

                {/* Add Button - OPENS MODAL */}
                <div className="flex flex-col items-center gap-1 shrink-0">
                     <button 
                        onClick={() => setShowAddParticipantModal(true)}
                        className="size-14 rounded-full border-2 border-dashed border-slate-300 dark:border-white/20 flex items-center justify-center text-slate-400 hover:text-primary hover:border-primary transition-colors bg-white/30 dark:bg-white/5"
                     >
                         <span className="material-symbols-outlined text-2xl">add</span>
                     </button>
                     <span className="text-[10px] font-bold text-slate-400">Añadir</span>
                </div>
             </div>
          </div>

          {/* Settings Toggles */}
          <div className="bg-white/50 dark:bg-white/5 rounded-2xl p-4 border border-white/50 dark:border-white/10 space-y-4 backdrop-blur-sm">
             {/* Auto Draw Toggle */}
             <div className="flex items-center justify-between cursor-pointer" onClick={() => setIsAutoDraw(!isAutoDraw)}>
                <div className="flex items-center gap-3">
                    <div className={`size-10 rounded-full flex items-center justify-center transition-colors ${isAutoDraw ? 'bg-primary/20 text-primary' : 'bg-slate-200 dark:bg-white/5 text-slate-400'}`}>
                        <span className="material-symbols-outlined">shuffle</span>
                    </div>
                    <div>
                        <p className={`text-sm font-bold transition-colors ${isAutoDraw ? 'text-primary' : 'text-slate-900 dark:text-white'}`}>Sorteo Automático</p>
                        <p className="text-[10px] text-slate-500">Asignar regalos aleatoriamente</p>
                    </div>
                </div>
                {/* Switch */}
                <div className={`relative inline-block w-12 h-6 transition duration-200 ease-in-out rounded-full border-2 ${isAutoDraw ? 'bg-primary border-primary' : 'bg-slate-200 dark:bg-white/10 border-slate-300 dark:border-white/10'}`}>
                     <span className={`absolute left-0 inline-block w-5 h-5 bg-white rounded-full shadow transform transition-transform duration-200 ${isAutoDraw ? 'translate-x-6' : 'translate-x-0'}`}></span>
                </div>
             </div>
          </div>

        </div>
      </div>

      {/* Footer Action */}
      <div className="fixed bottom-0 left-0 right-0 p-6 bg-gradient-to-t from-white/90 via-white/80 to-transparent dark:from-[#2e1065] dark:via-[#2e1065]/80 z-20">
        <button 
          onClick={handleCreateGroup}
          disabled={!groupName}
          className={`w-full h-14 rounded-2xl font-bold shadow-lg transition-transform flex items-center justify-center gap-2 text-lg ${!groupName ? 'bg-slate-300 dark:bg-white/10 text-white/50 cursor-not-allowed' : 'bg-gradient-to-r from-primary to-secondary text-white shadow-primary/30 active:scale-95'}`}
        >
          <span className="material-symbols-outlined">check</span>
          Crear Grupo
        </button>
      </div>

      {/* ADD PARTICIPANT MODAL */}
      {showAddParticipantModal && (
          <div className="fixed inset-0 z-[60] flex items-end sm:items-center justify-center bg-black/40 backdrop-blur-sm animate-fade-in">
              <div className="w-full max-w-md bg-white dark:bg-[#1e293b] rounded-t-[2rem] sm:rounded-[2rem] p-6 shadow-2xl animate-float relative h-[80vh] sm:h-auto flex flex-col">
                  <div className="flex justify-between items-center mb-4 shrink-0">
                      <h3 className="text-lg font-bold text-slate-900 dark:text-white">Seleccionar Invitados</h3>
                      <button onClick={() => setShowAddParticipantModal(false)} className="p-2 bg-slate-100 dark:bg-white/5 rounded-full hover:bg-slate-200 transition-colors">
                          <span className="material-symbols-outlined text-slate-600 dark:text-white">close</span>
                      </button>
                  </div>
                  
                  {/* Search in Modal */}
                  <div className="relative mb-4 shrink-0">
                      <span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 text-lg">search</span>
                      <input 
                          type="text" 
                          value={participantSearchTerm}
                          onChange={(e) => setParticipantSearchTerm(e.target.value)}
                          placeholder="Buscar entre tus amigos..." 
                          className="w-full h-12 bg-slate-50 dark:bg-white/5 border border-slate-200 dark:border-white/10 rounded-xl pl-10 pr-4 text-slate-900 dark:text-white font-medium focus:outline-none focus:ring-2 focus:ring-primary/50 transition-all"
                      />
                  </div>

                  <div className="flex-1 overflow-y-auto space-y-2 pr-1">
                      {filteredParticipantsToAdd.length > 0 ? (
                          filteredParticipantsToAdd.map(friend => {
                              const isAdded = isFriendInvited(friend.id);
                              return (
                                <div 
                                    key={friend.id} 
                                    className={`flex items-center justify-between p-3 rounded-2xl border transition-all ${isAdded ? 'bg-primary/5 border-primary/20' : 'bg-slate-50 dark:bg-white/5 border-slate-100 dark:border-white/5'}`}
                                >
                                    <div className="flex items-center gap-3">
                                        <div className="size-10 rounded-full overflow-hidden">
                                            <img src={friend.avatar} alt={friend.name} className="w-full h-full object-cover" />
                                        </div>
                                        <div>
                                            <h4 className={`font-bold text-sm ${isAdded ? 'text-primary' : 'text-slate-900 dark:text-white'}`}>{friend.name}</h4>
                                            <p className="text-xs text-slate-500 dark:text-slate-400">{friend.username}</p>
                                        </div>
                                    </div>
                                    
                                    {isAdded ? (
                                        <button 
                                            onClick={() => removeFriend(friend.id)}
                                            className="px-3 py-1.5 bg-white border border-primary text-primary text-xs font-bold rounded-lg shadow-sm"
                                        >
                                            Quitar
                                        </button>
                                    ) : (
                                        <button 
                                            onClick={() => handleAddParticipant(friend)}
                                            className="px-3 py-1.5 bg-primary text-white text-xs font-bold rounded-lg shadow-sm hover:bg-primary/90 transition-colors"
                                        >
                                            Añadir
                                        </button>
                                    )}
                                </div>
                              );
                          })
                      ) : (
                          <div className="text-center py-8 text-slate-400">
                              <p className="text-xs">No se encontraron amigos.</p>
                          </div>
                      )}
                  </div>
                  
                  <div className="pt-4 mt-2 border-t border-slate-100 dark:border-white/5 shrink-0">
                      <button 
                        onClick={() => setShowAddParticipantModal(false)}
                        className="w-full h-12 bg-gradient-to-r from-primary to-secondary text-white rounded-xl font-bold shadow-lg"
                      >
                          Listo ({invitedFriends.length})
                      </button>
                  </div>
              </div>
          </div>
      )}
    </div>
  );
};