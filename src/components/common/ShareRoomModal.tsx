import React, { useState, useEffect } from 'react';
import {
  X,
  Copy,
  Check,
  Share2,
  MessageCircle,
  Mail,
  ExternalLink,
  Users,
  Search,
  AlertTriangle,
  Info,
} from 'lucide-react';
import { Button } from './Button';
import { fetchFollowingList } from '../../lib/followService';
import { sendTextMessage, getOrCreateDirectConversation } from '../../lib/messagingService';
import { UserProfile } from '../../types';
import { getAppBaseUrl, buildRoomShareUrl, isRestrictedPreviewUrl } from '../../lib/appConfig';
import { recordVerifiedShare } from '../../lib/economyService';

interface ShareRoomModalProps {
  isOpen: boolean;
  onClose: () => void;
  currentUser: UserProfile;
  room: {
    id: string;
    title: string;
    topic?: string;
    language: string;
    languageFlag?: string;
  };
  initialTab?: 'share' | 'invite';
}

export const ShareRoomModal: React.FC<ShareRoomModalProps> = ({
  isOpen,
  onClose,
  currentUser,
  room,
  initialTab = 'share',
}) => {
  const [activeTab, setActiveTab] = useState<'share' | 'invite'>(initialTab);
  
  useEffect(() => {
    setActiveTab(initialTab);
  }, [initialTab]);

  const [copied, setCopied] = useState(false);
  const [following, setFollowing] = useState<any[]>([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedUsers, setSelectedUsers] = useState<Set<string>>(new Set());
  const [sending, setSending] = useState(false);

  useEffect(() => {
    if (isOpen && activeTab === 'invite') {
      fetchFollowingList(currentUser.uid).then(res => setFollowing(res.items));
    }
  }, [isOpen, activeTab, currentUser.uid]);

  if (!isOpen || !room) return null;

  const baseUrl = getAppBaseUrl();
  const shareUrl = buildRoomShareUrl(room.id);
  const isPreview = isRestrictedPreviewUrl(baseUrl);
  const inviteText = `Join me in this NixTalk voice room: ${room.title}. Let's practise together! ${shareUrl}`;

  const handleCopyLink = async () => {
    try {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        await navigator.clipboard.writeText(shareUrl);
      }
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch (err) {
      console.error('Failed to copy link:', err);
    }
  };

  const handleNativeShare = async () => {
    if (typeof navigator !== 'undefined' && navigator.share) {
      try {
        await navigator.share({
          title: `NixTalk: ${room.title}`,
          text: inviteText,
          url: shareUrl,
        });
      } catch (err: any) {
        if (err?.name !== 'AbortError') {
          console.warn('Native share error:', err);
        }
      }
    }
  };

  const handleSendInvitations = async () => {
    setSending(true);
    try {
      for (const targetUid of selectedUsers) {
        const targetUser = following.find(u => u.uid === targetUid);
        if (!targetUser) continue;
        
        const convId = await getOrCreateDirectConversation(
            { uid: currentUser.uid, displayName: currentUser.displayName || 'Me', email: currentUser.email || '' },
            { uid: targetUser.uid, displayName: targetUser.displayName, email: targetUser.email || '' }
        );
        
        await sendTextMessage(convId, { uid: currentUser.uid, displayName: currentUser.displayName || 'Me' }, inviteText);
        void recordVerifiedShare('person', targetUser.uid, {
          conversationId: convId,
          roomId: room.id,
        }).catch(() => {});
      }
      onClose();
    } catch (err) {
      console.error(err);
    } finally {
      setSending(false);
    }
  };

  const filteredFollowing = following.filter(u => 
    u.displayName.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs animate-in fade-in duration-200">
      <div className="relative w-full max-w-md overflow-hidden rounded-3xl bg-white dark:bg-[#130F35] border border-slate-200 dark:border-[#2B2363] p-6 shadow-2xl space-y-5 animate-in zoom-in-95 duration-200">
        <div className="flex items-center justify-between">
          <h3 className="text-base font-bold text-slate-900 dark:text-white">Share Room</h3>
          <button onClick={onClose} className="p-1.5 rounded-full text-slate-400 hover:bg-slate-100 dark:hover:bg-[#2B2363] cursor-pointer">
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="flex gap-2 border-b border-slate-200 dark:border-[#2B2363]">
          <button onClick={() => setActiveTab('share')} className={`pb-2 text-xs font-bold ${activeTab === 'share' ? 'text-[#7958F5] border-b-2 border-[#7958F5]' : 'text-slate-500'}`}>Share</button>
          <button onClick={() => setActiveTab('invite')} className={`pb-2 text-xs font-bold ${activeTab === 'invite' ? 'text-[#7958F5] border-b-2 border-[#7958F5]' : 'text-slate-500'}`}>Invite Friends</button>
        </div>

        {activeTab === 'share' ? (
          <div className="space-y-4 animate-in fade-in slide-in-from-bottom-2">
             <div className="p-4 rounded-2xl bg-slate-50 dark:bg-[#130F35] border border-slate-100 dark:border-[#2B2363]">
               <h4 className="text-xs font-bold text-slate-900 dark:text-white line-clamp-1">{room.title}</h4>
               <p className="text-[10px] text-slate-500 mt-1 uppercase tracking-wider font-semibold">Active Room Link</p>
               <div className="mt-2 flex items-center gap-2 p-2 rounded-xl bg-white dark:bg-[#18143F] border border-slate-200 dark:border-[#2B2363]">
                 <input 
                   type="text" 
                   readOnly 
                   value={shareUrl} 
                   className="text-xs text-slate-600 dark:text-slate-300 bg-transparent flex-1 truncate select-all focus:outline-none" 
                 />
                 <button 
                   type="button" 
                   onClick={handleCopyLink} 
                   className="p-1 text-[#7958F5] hover:opacity-80 transition-opacity cursor-pointer shrink-0"
                   title="Copy Link"
                 >
                   {copied ? <Check className="w-4 h-4 text-emerald-500" /> : <Copy className="w-4 h-4" />}
                 </button>
               </div>
             </div>

             {isPreview && (
               <div className="p-3.5 rounded-2xl bg-amber-500/10 border border-amber-500/25 space-y-1.5 animate-in fade-in">
                 <div className="flex items-center gap-2">
                   <AlertTriangle className="w-4 h-4 text-amber-500 shrink-0" />
                   <span className="text-xs font-bold text-amber-800 dark:text-amber-200">
                     Development Preview URL Notice
                   </span>
                 </div>
                 <p className="text-[11px] text-amber-700/90 dark:text-amber-300/90 leading-relaxed">
                   This app is currently accessed via an AI Studio preview URL. External visitors without project access will receive a <strong>Google 403</strong> error from Google Cloud. To allow anyone to join, <strong>Publish</strong> the app in AI Studio or configure <code>VITE_PUBLIC_URL</code>.
                 </p>
               </div>
             )}
             
             <Button variant="primary" onClick={handleNativeShare} className="w-full" leftIcon={<Share2 className="w-4 h-4" />}>Device Share</Button>
             
             <div className="grid grid-cols-2 gap-2">
               <Button 
                variant="outline" 
                onClick={() => window.open(`https://wa.me/?text=${encodeURIComponent(inviteText)}`, '_blank')} 
                className="w-full px-2" 
                leftIcon={<MessageCircle className="w-4 h-4 text-[#25D366]" />}
               >
                 WhatsApp
               </Button>
               <Button 
                variant="outline" 
                onClick={() => window.open(`mailto:?subject=${encodeURIComponent(`Join me on NixTalk: ${room.title}`)}&body=${encodeURIComponent(inviteText)}`, '_self')} 
                className="w-full px-2" 
                leftIcon={<Mail className="w-4 h-4 text-slate-500" />}
               >
                 Email
               </Button>
             </div>

             <Button variant="outline" onClick={handleCopyLink} className="w-full" leftIcon={copied ? <Check className="w-4 h-4 text-emerald-500" /> : <Copy className="w-4 h-4" />}>
               {copied ? 'Copied to Clipboard!' : 'Copy Invitation Link'}
             </Button>
          </div>
        ) : (
          <div className="space-y-4">
            <div className="relative">
               <Search className="absolute left-3 top-2.5 w-4 h-4 text-slate-400" />
               <input 
                type="text" 
                placeholder="Search followers..." 
                className="w-full pl-10 pr-4 py-2.5 text-xs rounded-xl bg-slate-50 dark:bg-[#100D2B] border border-slate-200 dark:border-[#2B2363] focus:outline-none focus:ring-2 focus:ring-[#7958F5] transition-all" 
                value={searchQuery}
                onChange={e => setSearchQuery(e.target.value)} 
               />
            </div>
            
            <div className="h-64 overflow-y-auto space-y-1 pr-1 custom-scrollbar">
              {filteredFollowing.length === 0 ? (
                <div className="flex flex-col items-center justify-center h-full text-center p-6 bg-slate-50 dark:bg-[#100D2B] rounded-2xl border border-dashed border-slate-200 dark:border-[#2B2363]">
                  <Users className="w-8 h-8 text-slate-300 mb-2" />
                  <p className="text-xs text-slate-500 font-medium">No followers found matching your search.</p>
                </div>
              ) : (
                filteredFollowing.map(u => {
                  const isSelected = selectedUsers.has(u.uid);
                  return (
                    <button
                      key={u.uid} 
                      className={`w-full flex items-center gap-3 p-2.5 rounded-xl transition-all ${isSelected ? 'bg-[#7958F5]/10 border-[#7958F5]/30' : 'hover:bg-slate-50 dark:hover:bg-[#2B2363]/50 border-transparent'} border`}
                      onClick={() => setSelectedUsers(prev => { 
                        const next = new Set(prev); 
                        if (next.has(u.uid)) next.delete(u.uid); 
                        else next.add(u.uid); 
                        return next;
                      })}
                    >
                      <div className={`w-4 h-4 rounded border flex items-center justify-center transition-colors ${isSelected ? 'bg-[#7958F5] border-[#7958F5]' : 'border-slate-300 dark:border-[#2B2363]'}`}>
                        {isSelected && <Check className="w-3 h-3 text-white" />}
                      </div>
                      <img src={u.photoURL} className="w-8 h-8 rounded-full border border-slate-100 dark:border-[#2B2363]" alt="" />
                      <div className="flex-1 text-left min-w-0">
                        <p className="text-xs font-bold text-slate-900 dark:text-white truncate">{u.displayName}</p>
                        <p className="text-[10px] text-slate-400 truncate">{u.nativeLanguages?.join(', ') || 'Language Partner'}</p>
                      </div>
                    </button>
                  );
                })
              )}
            </div>
            <Button 
              variant="primary" 
              className="w-full" 
              onClick={handleSendInvitations} 
              disabled={selectedUsers.size === 0 || sending}
              isLoading={sending}
            >
              {selectedUsers.size > 0 ? `Send Invitation to ${selectedUsers.size} Friend${selectedUsers.size > 1 ? 's' : ''}` : 'Send Invitation'}
            </Button>
          </div>
        )}
      </div>
    </div>
  );
};
