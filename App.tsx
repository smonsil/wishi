
import React, { useState, useEffect } from 'react';
import { Screen, Group, Friend, FriendList, Gift, AppNotification, GroupMember } from './types';
import { MOCK_GROUPS, MOCK_FRIENDS, MOCK_WISHLIST, CURRENT_USER } from './constants';

// Screens
import { LoginScreen } from './screens/LoginScreen';
import { OnboardingScreen } from './screens/OnboardingScreen';
import { HomeScreen } from './screens/HomeScreen';
import { ProfileScreen } from './screens/ProfileScreen';
import { CreateGroupScreen } from './screens/CreateGroupScreen';
import { GroupDetailScreen } from './screens/GroupDetailScreen';
import { GroupTransparencyScreen } from './screens/GroupTransparencyScreen';
import { ScanProductScreen } from './screens/ScanProductScreen';
import { WishlistScreen } from './screens/WishlistScreen';
import { FriendsScreen } from './screens/FriendsScreen';
import { NotificationsScreen } from './screens/NotificationsScreen';
import { WarrantyWalletScreen } from './screens/WarrantyWalletScreen';
import { HelpCenterScreen } from './screens/HelpCenterScreen';
import { CreateFriendListScreen } from './screens/CreateFriendListScreen';
import { MemoriesScreen } from './screens/MemoriesScreen';
import { AchievementsScreen } from './screens/AchievementsScreen';
import { SecretSantaRevealScreen } from './screens/SecretSantaRevealScreen';
import { SecretSantaDashboardScreen } from './screens/SecretSantaDashboardScreen';
import { StatsScreen } from './screens/StatsScreen';
import { GiftsHistoryScreen } from './screens/GiftsHistoryScreen';
import { LegalScreen } from './screens/LegalScreen';
import { MagicImportScreen } from './screens/MagicImportScreen';
import { AddParticipantsScreen } from './screens/AddParticipantsScreen';
import { AllGroupsScreen } from './screens/AllGroupsScreen';
import { AddFriendScreen } from './screens/AddFriendScreen';
import { FriendDetailScreen } from './screens/FriendDetailScreen';
import { FriendListDetailScreen } from './screens/FriendListDetailScreen';
import { AllFriendListsScreen } from './screens/AllFriendListsScreen';
import { ThankYouListScreen } from './screens/ThankYouListScreen';
import { ThankYouEditorScreen } from './screens/ThankYouEditorScreen';
import { AlternativeSearchScreen } from './screens/AlternativeSearchScreen';
import { CalendarScreen } from './screens/CalendarScreen';
import { CalendarDayDetailScreen } from './screens/CalendarDayDetailScreen';
import { WelcomeTutorialScreen } from './screens/WelcomeTutorialScreen';

// Components
import { Navigation } from './components/Navigation';
import { CookieConsent } from './components/CookieConsent';

const App: React.FC = () => {
  const [currentScreen, setCurrentScreen] = useState<Screen>(Screen.LOGIN);
  const [previousScreen, setPreviousScreen] = useState<Screen>(Screen.LOGIN);
  
  // Data State
  const [groups, setGroups] = useState<Group[]>(MOCK_GROUPS);
  const [friends, setFriends] = useState<Friend[]>(MOCK_FRIENDS);
  const [wishlist, setWishlist] = useState<Gift[]>(MOCK_WISHLIST);
  const [friendLists, setFriendLists] = useState<FriendList[]>([
      { id: 'fl1', name: 'Oficina', icon: 'work', memberIds: ['f2', 'f4'], color: 'bg-slate-100 text-slate-500' },
      { id: 'fl2', name: 'Gimnasio', icon: 'fitness_center', memberIds: ['f2'], color: 'bg-red-100 text-red-500' }
  ]);
  const [notifications, setNotifications] = useState<AppNotification[]>([
      { id: 1, type: 'price_down', title: 'Bajada de Precio', message: 'Los auriculares Sony han bajado de 120€ a 99€.', time: '2h', read: false, icon: 'trending_down', color: 'text-emerald-500', bg: 'bg-emerald-100', targetScreen: Screen.WISHLIST },
      { id: 2, type: 'chat', title: 'Nuevo Mensaje', message: 'Ana: ¿A qué hora quedamos?', time: '10m', read: true, icon: 'chat', color: 'text-blue-500', bg: 'bg-blue-100', targetScreen: Screen.GROUP_DETAIL }
  ]);

  // Selection State
  const [selectedGroup, setSelectedGroup] = useState<Group | null>(null);
  const [selectedFriend, setSelectedFriend] = useState<Friend | null>(null);
  const [selectedFriendList, setSelectedFriendList] = useState<FriendList | null>(null);
  const [selectedThankYouGift, setSelectedThankYouGift] = useState<Gift | null>(null);
  const [giftForSearch, setGiftForSearch] = useState<Gift | null>(null);
  const [selectedCalendarDate, setSelectedCalendarDate] = useState<Date>(new Date());
  
  // Flow State
  const [giftHistoryFilter, setGiftHistoryFilter] = useState<'given' | 'received'>('given');
  const [legalInitialTab, setLegalInitialTab] = useState<'terms' | 'privacy' | 'data'>('terms');
  const [pendingGroupDetailGift, setPendingGroupDetailGift] = useState<Gift | null>(null);
  const [createGroupPrefill, setCreateGroupPrefill] = useState<Partial<Group> | null>(null);
  
  // NEW: State for passing image from Scan to Wishlist Form
  const [draftWishlistImage, setDraftWishlistImage] = useState<string | null>(null);

  const safeNavigate = (screen: Screen) => {
      setPreviousScreen(currentScreen);
      setCurrentScreen(screen);
      window.scrollTo(0, 0);
  };

  // --- Handlers ---

  const handleGroupSelect = (group: Group) => {
      setSelectedGroup(group);
      safeNavigate(Screen.GROUP_DETAIL);
  };

  const handleFriendSelect = (friend: Friend, fromScreen: Screen) => {
      setSelectedFriend(friend);
      setPreviousScreen(fromScreen);
      safeNavigate(Screen.FRIEND_DETAIL);
  };

  const handleFriendListSelect = (list: FriendList) => {
      setSelectedFriendList(list);
      safeNavigate(Screen.FRIEND_LIST_DETAIL);
  };

  const handleAddGroup = (group: Group) => {
      setGroups([group, ...groups]);
      setCreateGroupPrefill(null); // Clear draft
  };

  const handleDeleteGroup = (id: string) => {
      setGroups(groups.filter(g => g.id !== id));
      if (currentScreen === Screen.GROUP_DETAIL) safeNavigate(Screen.HOME);
  };

  const handleLeaveGroup = (id: string) => {
      handleDeleteGroup(id); // For demo, leaving is same as deleting from local view
  };

  const handleUpdateGroup = (updatedGroup: Group) => {
      setGroups(groups.map(g => g.id === updatedGroup.id ? updatedGroup : g));
      if (selectedGroup?.id === updatedGroup.id) {
          setSelectedGroup(updatedGroup);
      }
  };

  const handleAddGift = (gift: Gift) => {
      setWishlist([gift, ...wishlist]);
  };

  const handleDeleteGift = (id: string) => {
      setWishlist(wishlist.filter(g => g.id !== id));
  };

  const handleStartAlternativeSearch = (gift: Gift) => {
      setGiftForSearch(gift);
      safeNavigate(Screen.ALTERNATIVE_SEARCH);
  };

  const handleSaveAlternative = (gift: Gift) => {
      // If we are in Group Detail context (pending gift logic)
      if (previousScreen === Screen.GROUP_DETAIL && selectedGroup) {
          setPendingGroupDetailGift(gift);
          safeNavigate(Screen.GROUP_DETAIL);
      } else {
          // Standard wishlist add
          handleAddGift(gift);
          safeNavigate(Screen.WISHLIST);
      }
      setGiftForSearch(null);
  };

  const handleCancelSearch = () => {
      safeNavigate(previousScreen);
      setGiftForSearch(null);
  };

  // NEW: Handle Manual Scan (Image -> Wishlist Form)
  const handleManualScan = (image: string) => {
      setDraftWishlistImage(image);
      safeNavigate(Screen.WISHLIST);
  };

  const handleDeleteNotification = (id: number) => {
      setNotifications(notifications.filter(n => n.id !== id));
  };

  const handleClearNotifications = () => {
      setNotifications([]);
  };

  const handleMarkAsRead = (id: number) => {
      setNotifications(notifications.map(n => n.id === id ? { ...n, read: true } : n));
  };

  const handleAddNotification = (notification: AppNotification) => {
      setNotifications([notification, ...notifications]);
  };

  const handleCreateFriendList = (list: FriendList) => {
      setFriendLists([...friendLists, list]);
  };

  const handleDeleteFriendList = (id: string) => {
      setFriendLists(friendLists.filter(l => l.id !== id));
  };

  const handleDeleteFriend = (id: string) => {
      setFriends(friends.filter(f => f.id !== id));
  };

  const handleCreateBirthdayForFriend = (friend: Friend) => {
      const newGroup: Group = {
          id: `g_${Date.now()}`,
          name: `Cumple de ${friend.name}`,
          type: 'birthday',
          date: friend.birthday || 'TBD', // Should parse '14 Feb' to next date
          members: 1,
          image: friend.avatar,
          role: 'organizer',
          participants: [{ id: friend.id, name: friend.name, avatar: friend.avatar, role: 'member', status: 'accepted' }],
          honoree: friend.name
      };
      setGroups([newGroup, ...groups]);
      handleGroupSelect(newGroup);
  };

  const handleReveal = () => {
      // Demo logic for Secret Santa reveal
      if (selectedGroup) {
          // If no target is assigned yet, assign a random one for the demo
          let target = selectedGroup.myTarget;
          
          if (!target && selectedGroup.participants) {
              // STRICTLY FILTER: Only use users who are actually in the participants list of this group
              const candidates = selectedGroup.participants.filter(p => p.id !== CURRENT_USER.id);
              
              if (candidates.length > 0) {
                  // Deterministic randomness based on group id for demo consistency or just random
                  const randomIndex = Math.floor(Math.random() * candidates.length);
                  const winner = candidates[randomIndex];
                  
                  // Try to find the full friend object to ensure we have all data (like interests)
                  // Search in ALL FRIENDS list using the ID from the participant
                  const friendObj = friends.find(f => f.id === winner.id);
                  
                  // Construct target object (hydrate missing data if needed)
                  target = friendObj || {
                      ...winner,
                      username: '@' + winner.name.toLowerCase().replace(/\s/g, ''),
                      status: 'offline',
                      mutualGroups: 1,
                      friendshipLevel: 50,
                      birthday: '01 Ene'
                  } as Friend;
              }
          }

          if (target) {
              const updatedGroup = { ...selectedGroup, isTargetRevealed: true, myTarget: target };
              handleUpdateGroup(updatedGroup);
              safeNavigate(Screen.SECRET_SANTA_DASHBOARD);
          } else {
              // Fallback if no valid participants
              alert("No hay suficientes participantes en el grupo para realizar el sorteo.");
          }
      }
  };

  const handleOpenGiftHistory = (filter: 'given' | 'received') => {
      setGiftHistoryFilter(filter);
      safeNavigate(Screen.GIFTS_HISTORY);
  };

  const handleOpenLegal = (tab: 'terms' | 'privacy') => {
      setLegalInitialTab(tab);
      safeNavigate(Screen.LEGAL);
  };

  const handleUpdateGroupDraft = (draft: Partial<Group>) => {
      setCreateGroupPrefill(draft);
  };

  const handleUpdateGroupParticipants = (selectedFriends: Friend[]) => {
      if (createGroupPrefill) {
          const newParticipants: GroupMember[] = selectedFriends.map(f => ({
              id: f.id,
              name: f.name,
              avatar: f.avatar,
              role: 'member',
              status: 'pending'
          }));
          
          // Merge avoiding duplicates (simple check by ID)
          const existingIds = new Set(createGroupPrefill.participants?.map(p => p.id));
          const merged = [...(createGroupPrefill.participants || [])];
          newParticipants.forEach(p => {
              if (!existingIds.has(p.id)) merged.push(p);
          });

          setCreateGroupPrefill({
              ...createGroupPrefill,
              participants: merged,
              members: merged.length
          });
      }
  };

  const handleNavigateToMemberProfile = (memberId: string) => {
      const friend = friends.find(f => f.id === memberId);
      if (friend) {
          handleFriendSelect(friend, Screen.GROUP_DETAIL);
      } else {
          alert("Perfil de usuario no disponible en demo.");
      }
  };

  const handleSelectThankYouGift = (gift: Gift) => {
      setSelectedThankYouGift(gift);
      safeNavigate(Screen.THANK_YOU_EDITOR);
  };

  const handleSelectCalendarDate = (date: Date) => {
      setSelectedCalendarDate(date);
      safeNavigate(Screen.CALENDAR_DAY);
  };

  // Render Logic
  const renderScreen = () => {
    switch (currentScreen) {
      case Screen.LOGIN: return <LoginScreen onNavigate={setCurrentScreen} />;
      case Screen.ONBOARDING: return <OnboardingScreen onNavigate={safeNavigate} />;
      case Screen.WELCOME_TUTORIAL: return <WelcomeTutorialScreen onNavigate={safeNavigate} />;
      case Screen.HOME: return <HomeScreen onNavigate={safeNavigate} groups={groups} friendLists={friendLists} onGroupSelect={handleGroupSelect} onFriendSelect={(f) => handleFriendSelect(f, Screen.HOME)} onFriendListSelect={handleFriendListSelect} notifications={notifications} onDeleteNotification={handleDeleteNotification} onClearNotifications={handleClearNotifications} onMarkAsRead={handleMarkAsRead} />;
      case Screen.GROUP_DETAIL: return <GroupDetailScreen onNavigate={safeNavigate} group={selectedGroup} onSearchAlternative={handleStartAlternativeSearch} pendingGift={pendingGroupDetailGift} onConsumePendingGift={() => setPendingGroupDetailGift(null)} onDeleteGroup={handleDeleteGroup} onLeaveGroup={handleLeaveGroup} onUpdateGroup={handleUpdateGroup} onMemberSelect={handleNavigateToMemberProfile} />;
      case Screen.GROUP_TRANSPARENCY: return <GroupTransparencyScreen onNavigate={safeNavigate} group={selectedGroup} onUpdateGroup={handleUpdateGroup} />;
      case Screen.REVEAL: return <SecretSantaRevealScreen onNavigate={safeNavigate} onReveal={handleReveal} />;
      case Screen.SECRET_SANTA_DASHBOARD: 
          if (!selectedGroup || !selectedGroup.myTarget) {
              // Redirect to home if invalid state
              return <HomeScreen onNavigate={safeNavigate} groups={groups} friendLists={friendLists} />;
          }
          return <SecretSantaDashboardScreen onNavigate={safeNavigate} group={selectedGroup} target={selectedGroup.myTarget} />;
      case Screen.PROFILE: return <ProfileScreen onNavigate={safeNavigate} onOpenGiftHistory={handleOpenGiftHistory} onOpenLegal={handleOpenLegal} onAddNotification={handleAddNotification} />;
      case Screen.STATS: return <StatsScreen onNavigate={safeNavigate} />;
      case Screen.ACHIEVEMENTS: return <AchievementsScreen onNavigate={safeNavigate} />;
      case Screen.GIFTS_HISTORY: return <GiftsHistoryScreen onNavigate={safeNavigate} initialFilter={giftHistoryFilter} />;
      case Screen.WARRANTY_WALLET: return <WarrantyWalletScreen onNavigate={safeNavigate} />;
      case Screen.HELP_CENTER: return <HelpCenterScreen onNavigate={safeNavigate} />;
      case Screen.LEGAL: return <LegalScreen onNavigate={safeNavigate} initialTab={legalInitialTab} />;
      case Screen.WISHLIST: return <WishlistScreen onNavigate={safeNavigate} gifts={wishlist} onAddGift={handleAddGift} onSearchAlternative={handleStartAlternativeSearch} onDeleteGift={handleDeleteGift} initialImage={draftWishlistImage} onConsumeImage={() => setDraftWishlistImage(null)} />;
      case Screen.SCAN_PRODUCT: return <ScanProductScreen onNavigate={safeNavigate} onAddGift={handleAddGift} onManualScan={handleManualScan} />;
      case Screen.MAGIC_IMPORT: return <MagicImportScreen onNavigate={safeNavigate} onAddGift={handleAddGift} />; 
      case Screen.CREATE_GROUP: return <CreateGroupScreen onNavigate={safeNavigate} onAddGroup={handleAddGroup} initialData={createGroupPrefill} friendLists={friendLists} allFriends={friends} onUpdateDraft={handleUpdateGroupDraft} onGroupSelect={handleGroupSelect} />;
      case Screen.ADD_PARTICIPANTS: return <AddParticipantsScreen onNavigate={safeNavigate} allFriends={friends} currentParticipants={createGroupPrefill?.participants || []} onSave={handleUpdateGroupParticipants} />;
      case Screen.ALL_GROUPS: return <AllGroupsScreen onNavigate={safeNavigate} groups={groups} onDeleteGroup={handleDeleteGroup} onGroupSelect={handleGroupSelect} />;
      case Screen.FRIENDS: return <FriendsScreen onNavigate={safeNavigate} onFriendSelect={(f) => handleFriendSelect(f, Screen.FRIENDS)} onCreateBirthday={handleCreateBirthdayForFriend} friends={friends} onDeleteFriend={handleDeleteFriend} />;
      case Screen.ADD_FRIEND: return <AddFriendScreen onNavigate={safeNavigate} />;
      case Screen.FRIEND_DETAIL: return <FriendDetailScreen onNavigate={safeNavigate} friend={selectedFriend} onBack={() => safeNavigate(previousScreen)} onCreateBirthday={handleCreateBirthdayForFriend} groups={groups} onGroupSelect={handleGroupSelect} />;
      case Screen.CREATE_FRIEND_LIST: return <CreateFriendListScreen onNavigate={safeNavigate} onCreateList={handleCreateFriendList} />;
      case Screen.FRIEND_LIST_DETAIL: return <FriendListDetailScreen onNavigate={safeNavigate} friendList={selectedFriendList} onFriendSelect={(f) => handleFriendSelect(f, Screen.FRIEND_LIST_DETAIL)} onBack={() => safeNavigate(Screen.HOME)} />;
      case Screen.ALL_FRIEND_LISTS: return <AllFriendListsScreen onNavigate={safeNavigate} friendLists={friendLists} onFriendListSelect={handleFriendListSelect} onDeleteFriendList={handleDeleteFriendList} />;
      case Screen.NOTIFICATIONS: return <NotificationsScreen onNavigate={safeNavigate} notifications={notifications} onDeleteNotification={handleDeleteNotification} onClearNotifications={handleClearNotifications} onMarkAsRead={handleMarkAsRead} />;
      case Screen.THANK_YOU_LIST: return <ThankYouListScreen onNavigate={safeNavigate} gifts={wishlist} onSelectGift={handleSelectThankYouGift} />;
      case Screen.THANK_YOU_EDITOR: return <ThankYouEditorScreen onNavigate={safeNavigate} gift={selectedThankYouGift} />;
      case Screen.MEMORIES: return <MemoriesScreen onNavigate={safeNavigate} groups={groups} gifts={wishlist} />;
      case Screen.ALTERNATIVE_SEARCH: return <AlternativeSearchScreen onNavigate={safeNavigate} originalGift={giftForSearch} onSaveAlternative={handleSaveAlternative} onCancel={handleCancelSearch} />;
      case Screen.CALENDAR: return <CalendarScreen onNavigate={safeNavigate} groups={groups} friends={friends} onSelectDate={handleSelectCalendarDate} />;
      case Screen.CALENDAR_DAY: return <CalendarDayDetailScreen onNavigate={safeNavigate} date={selectedCalendarDate} groups={groups} friends={friends} onGroupSelect={handleGroupSelect} onFriendSelect={(f) => handleFriendSelect(f, Screen.CALENDAR_DAY)} />;
      default: return <HomeScreen onNavigate={safeNavigate} groups={groups} friendLists={friendLists} />;
    }
  };

  return (
    <>
      {renderScreen()}
      
      {/* Global Navigation Bar - Conditionally rendered based on screen */}
      {(currentScreen === Screen.HOME || 
        currentScreen === Screen.WISHLIST || 
        currentScreen === Screen.PROFILE || 
        currentScreen === Screen.MEMORIES) && (
          <Navigation currentScreen={currentScreen} onNavigate={safeNavigate} />
      )}

      {/* Global Components */}
      <CookieConsent />
    </>
  );
};

export default App;
