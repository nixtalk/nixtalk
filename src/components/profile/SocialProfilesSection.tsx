import React, { useState } from 'react';
import { ExternalLink, Edit2, Plus, Trash2, AlertCircle, Check, Globe } from 'lucide-react';
import { UserSocialLinks, SocialLinkItem } from '../../types';
import {
  SocialPlatform,
  SOCIAL_PLATFORMS,
  normalizeSocialLink,
  validateSocialUrl,
  hasSocialLinks,
} from '../../lib/socialLinks';
import { Button } from '../common/Button';
import { Modal } from '../common/Modal';

// High-fidelity SVG icons for YouTube, Instagram, and TikTok
export const YouTubeIcon: React.FC<{ className?: string }> = ({ className = 'w-4 h-4' }) => (
  <svg className={className} viewBox="0 0 24 24" fill="currentColor">
    <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
  </svg>
);

export const InstagramIcon: React.FC<{ className?: string }> = ({ className = 'w-4 h-4' }) => (
  <svg className={className} viewBox="0 0 24 24" fill="currentColor">
    <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
  </svg>
);

export const TikTokIcon: React.FC<{ className?: string }> = ({ className = 'w-4 h-4' }) => (
  <svg className={className} viewBox="0 0 24 24" fill="currentColor">
    <path d="M12.525.02c1.31-.02 2.61-.01 3.91-.02.08 1.53.63 3.09 1.75 4.17 1.12 1.11 2.7 1.62 4.24 1.79v4.03c-1.44-.05-2.89-.35-4.2-.97-.57-.26-1.1-.59-1.62-.93-.01 2.92.01 5.84-.02 8.75-.08 1.4-.54 2.79-1.35 3.94-1.31 1.92-3.58 3.17-5.91 3.21-1.43.08-2.86-.31-4.08-1.03-2.02-1.19-3.44-3.37-3.65-5.71-.02-.5-.03-1-.01-1.49.18-1.9 1.12-3.72 2.58-4.96 1.66-1.44 3.98-2.13 6.15-1.72.02 1.48-.04 2.96-.04 4.44-.99-.32-2.15-.23-3.02.37-.63.41-1.11 1.04-1.36 1.75-.21.51-.24 1.07-.14 1.61.24 1.64 1.82 3.02 3.5 2.87 1.12-.01 2.19-.66 2.77-1.61.19-.33.4-.67.41-1.06.1-1.79.06-3.57.07-5.36.01-4.03-.01-8.05.02-12.07z" />
  </svg>
);

export const PlatformIcon: React.FC<{ platform: SocialPlatform; className?: string }> = ({
  platform,
  className = 'w-4 h-4',
}) => {
  switch (platform) {
    case 'youtube':
      return <YouTubeIcon className={className} />;
    case 'instagram':
      return <InstagramIcon className={className} />;
    case 'tiktok':
      return <TikTokIcon className={className} />;
    default:
      return <Globe className={className} />;
  }
};

interface SocialProfilesSectionProps {
  socialLinks?: UserSocialLinks;
  isOwner?: boolean;
  onUpdateSocialLinks?: (updated: UserSocialLinks) => Promise<void> | void;
}

export const SocialProfilesSection: React.FC<SocialProfilesSectionProps> = ({
  socialLinks = {},
  isOwner = false,
  onUpdateSocialLinks,
}) => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isSaving, setIsSaving] = useState(false);
  const [saveError, setSaveError] = useState<string | null>(null);

  // Draft form state for the editor modal
  const [youtubeInput, setYoutubeInput] = useState(
    socialLinks.youtube?.url || socialLinks.youtube?.handle || ''
  );
  const [instagramInput, setInstagramInput] = useState(
    socialLinks.instagram?.url || socialLinks.instagram?.handle || ''
  );
  const [tiktokInput, setTiktokInput] = useState(
    socialLinks.tiktok?.url || socialLinks.tiktok?.handle || ''
  );

  const [fieldErrors, setFieldErrors] = useState<Record<SocialPlatform, string | null>>({
    youtube: null,
    instagram: null,
    tiktok: null,
  });

  const handleOpenModal = () => {
    setYoutubeInput(socialLinks.youtube?.url || socialLinks.youtube?.handle || '');
    setInstagramInput(socialLinks.instagram?.url || socialLinks.instagram?.handle || '');
    setTiktokInput(socialLinks.tiktok?.url || socialLinks.tiktok?.handle || '');
    setFieldErrors({ youtube: null, instagram: null, tiktok: null });
    setSaveError(null);
    setIsModalOpen(true);
  };

  const handleClearField = (platform: SocialPlatform) => {
    if (platform === 'youtube') setYoutubeInput('');
    if (platform === 'instagram') setInstagramInput('');
    if (platform === 'tiktok') setTiktokInput('');
    setFieldErrors(prev => ({ ...prev, [platform]: null }));
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!onUpdateSocialLinks) return;

    const errors: Record<SocialPlatform, string | null> = {
      youtube: null,
      instagram: null,
      tiktok: null,
    };

    const nextLinks: UserSocialLinks = {};

    // Validate YouTube
    if (youtubeInput.trim()) {
      const res = normalizeSocialLink('youtube', youtubeInput);
      if (!res.valid) {
        errors.youtube = res.error || 'Invalid YouTube handle or URL';
      } else {
        nextLinks.youtube = { handle: res.handle, url: res.url };
      }
    }

    // Validate Instagram
    if (instagramInput.trim()) {
      const res = normalizeSocialLink('instagram', instagramInput);
      if (!res.valid) {
        errors.instagram = res.error || 'Invalid Instagram username or URL';
      } else {
        nextLinks.instagram = { handle: res.handle, url: res.url };
      }
    }

    // Validate TikTok
    if (tiktokInput.trim()) {
      const res = normalizeSocialLink('tiktok', tiktokInput);
      if (!res.valid) {
        errors.tiktok = res.error || 'Invalid TikTok handle or URL';
      } else {
        nextLinks.tiktok = { handle: res.handle, url: res.url };
      }
    }

    if (errors.youtube || errors.instagram || errors.tiktok) {
      setFieldErrors(errors);
      return;
    }

    setIsSaving(true);
    setSaveError(null);

    try {
      await onUpdateSocialLinks(nextLinks);
      setIsModalOpen(false);
    } catch (err: any) {
      console.error('Failed to save social links:', err);
      setSaveError(err?.message || 'Failed to update social profiles. Please try again.');
    } finally {
      setIsSaving(false);
    }
  };

  const platforms: SocialPlatform[] = ['youtube', 'instagram', 'tiktok'];
  const hasAnyLink = hasSocialLinks(socialLinks);

  return (
    <section className="p-4 sm:p-6 rounded-2xl bg-white dark:bg-[#18143F] border border-slate-200 dark:border-[#2B2363] space-y-3.5">
      <div className="flex items-center justify-between gap-3">
        <h3 className="text-sm font-bold text-[#25213D] dark:text-white">
          Social Links
        </h3>

        {isOwner && hasAnyLink && (
          <Button
            variant="ghost"
            size="sm"
            leftIcon={<Edit2 className="w-3.5 h-3.5" />}
            onClick={handleOpenModal}
            className="text-xs text-[#7655F6] dark:text-[#a085ff]"
          >
            Edit Links
          </Button>
        )}
      </div>

      {hasAnyLink ? (
        <div className="divide-y divide-slate-100 dark:divide-[#2B2363] sm:divide-y-0 sm:grid sm:grid-cols-3 sm:gap-3">
          {platforms.map(platform => {
            const item: SocialLinkItem | undefined = socialLinks[platform];
            if (!item || !item.url || !validateSocialUrl(item.url, platform)) {
              return null;
            }

            const config = SOCIAL_PLATFORMS[platform];

            return (
              <a
                key={platform}
                href={item.url}
                target="_blank"
                rel="noopener noreferrer"
                className="group py-3 sm:p-3 sm:rounded-xl sm:bg-slate-50 sm:dark:bg-[#130F35] sm:border sm:border-slate-200/80 sm:dark:border-[#2B2363] hover:border-[#7655F6]/50 transition-colors flex items-center justify-between gap-3 text-left min-h-[48px]"
                aria-label={`${config.name} profile: ${item.handle}`}
              >
                <div className="flex items-center gap-3 min-w-0">
                  <div
                    className="w-9 h-9 rounded-xl flex items-center justify-center shrink-0"
                    style={{
                      backgroundColor: config.brandBg,
                      color: config.brandColor,
                    }}
                  >
                    <PlatformIcon platform={platform} className="w-4 h-4" />
                  </div>
                  <div className="min-w-0">
                    <span className="text-[11px] font-medium text-slate-500 dark:text-slate-400 block">
                      {config.name}
                    </span>
                    <span className="text-xs font-semibold text-[#25213D] dark:text-white truncate block">
                      {item.handle}
                    </span>
                  </div>
                </div>
                <ExternalLink className="w-4 h-4 text-slate-400 group-hover:text-[#7655F6] shrink-0 transition-colors" />
              </a>
            );
          })}
        </div>
      ) : (
        <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
          <p className="text-xs text-slate-500 dark:text-slate-400">
            {isOwner
              ? 'Share your YouTube, Instagram, or TikTok.'
              : 'No social links added yet.'}
          </p>
          {isOwner && (
            <Button
              variant="outline"
              size="sm"
              leftIcon={<Plus className="w-4 h-4 text-[#7655F6]" />}
              onClick={handleOpenModal}
              className="text-xs"
            >
              Add Social Links
            </Button>
          )}
        </div>
      )}

      {/* Manage / Edit Social Links Modal */}
      {isOwner && (
        <Modal
          isOpen={isModalOpen}
          onClose={() => setIsModalOpen(false)}
          title="Manage Social Profiles"
        >
          <form onSubmit={handleSave} className="space-y-4">
            <p className="text-xs text-slate-500 dark:text-slate-400">
              Enter your username (e.g. <span className="font-mono text-[11px]">@YourHandle</span>) or paste a full profile URL. Links are displayed publicly on your NixTalk profile.
            </p>

            {saveError && (
              <div className="p-3 rounded-xl bg-rose-50 dark:bg-rose-950/40 border border-rose-200 dark:border-rose-900/50 text-xs text-rose-700 dark:text-rose-300 flex items-center gap-2">
                <AlertCircle className="w-4 h-4 shrink-0" />
                <span>{saveError}</span>
              </div>
            )}

            {/* YouTube Input */}
            <div className="space-y-1.5">
              <div className="flex items-center justify-between">
                <label className="text-xs font-semibold text-slate-700 dark:text-slate-300 flex items-center gap-1.5">
                  <span className="text-[#FF0000]">
                    <YouTubeIcon className="w-4 h-4" />
                  </span>
                  YouTube Channel
                </label>
                {youtubeInput && (
                  <button
                    type="button"
                    onClick={() => handleClearField('youtube')}
                    className="text-[11px] text-slate-400 hover:text-rose-500 flex items-center gap-1 cursor-pointer"
                  >
                    <Trash2 className="w-3 h-3" />
                    <span>Remove</span>
                  </button>
                )}
              </div>
              <input
                type="text"
                placeholder={SOCIAL_PLATFORMS.youtube.placeholder}
                value={youtubeInput}
                onChange={e => {
                  setYoutubeInput(e.target.value);
                  if (fieldErrors.youtube) {
                    setFieldErrors(prev => ({ ...prev, youtube: null }));
                  }
                }}
                className={`w-full text-xs px-3.5 py-2.5 rounded-xl bg-slate-100 dark:bg-[#130F35] border ${
                  fieldErrors.youtube ? 'border-rose-500' : 'border-slate-200 dark:border-[#2B2363]'
                } text-slate-900 dark:text-white focus:outline-none focus:border-[#7958F5]`}
              />
              {fieldErrors.youtube ? (
                <p className="text-[11px] text-rose-500">{fieldErrors.youtube}</p>
              ) : youtubeInput.trim() ? (
                <p className="text-[10px] text-slate-400 font-mono truncate">
                  Preview: {normalizeSocialLink('youtube', youtubeInput).url || 'Validating...'}
                </p>
              ) : null}
            </div>

            {/* Instagram Input */}
            <div className="space-y-1.5">
              <div className="flex items-center justify-between">
                <label className="text-xs font-semibold text-slate-700 dark:text-slate-300 flex items-center gap-1.5">
                  <span className="text-[#E1306C]">
                    <InstagramIcon className="w-4 h-4" />
                  </span>
                  Instagram Profile
                </label>
                {instagramInput && (
                  <button
                    type="button"
                    onClick={() => handleClearField('instagram')}
                    className="text-[11px] text-slate-400 hover:text-rose-500 flex items-center gap-1 cursor-pointer"
                  >
                    <Trash2 className="w-3 h-3" />
                    <span>Remove</span>
                  </button>
                )}
              </div>
              <input
                type="text"
                placeholder={SOCIAL_PLATFORMS.instagram.placeholder}
                value={instagramInput}
                onChange={e => {
                  setInstagramInput(e.target.value);
                  if (fieldErrors.instagram) {
                    setFieldErrors(prev => ({ ...prev, instagram: null }));
                  }
                }}
                className={`w-full text-xs px-3.5 py-2.5 rounded-xl bg-slate-100 dark:bg-[#130F35] border ${
                  fieldErrors.instagram ? 'border-rose-500' : 'border-slate-200 dark:border-[#2B2363]'
                } text-slate-900 dark:text-white focus:outline-none focus:border-[#7958F5]`}
              />
              {fieldErrors.instagram ? (
                <p className="text-[11px] text-rose-500">{fieldErrors.instagram}</p>
              ) : instagramInput.trim() ? (
                <p className="text-[10px] text-slate-400 font-mono truncate">
                  Preview: {normalizeSocialLink('instagram', instagramInput).url || 'Validating...'}
                </p>
              ) : null}
            </div>

            {/* TikTok Input */}
            <div className="space-y-1.5">
              <div className="flex items-center justify-between">
                <label className="text-xs font-semibold text-slate-700 dark:text-slate-300 flex items-center gap-1.5">
                  <span className="text-[#00F2FE]">
                    <TikTokIcon className="w-4 h-4" />
                  </span>
                  TikTok Profile
                </label>
                {tiktokInput && (
                  <button
                    type="button"
                    onClick={() => handleClearField('tiktok')}
                    className="text-[11px] text-slate-400 hover:text-rose-500 flex items-center gap-1 cursor-pointer"
                  >
                    <Trash2 className="w-3 h-3" />
                    <span>Remove</span>
                  </button>
                )}
              </div>
              <input
                type="text"
                placeholder={SOCIAL_PLATFORMS.tiktok.placeholder}
                value={tiktokInput}
                onChange={e => {
                  setTiktokInput(e.target.value);
                  if (fieldErrors.tiktok) {
                    setFieldErrors(prev => ({ ...prev, tiktok: null }));
                  }
                }}
                className={`w-full text-xs px-3.5 py-2.5 rounded-xl bg-slate-100 dark:bg-[#130F35] border ${
                  fieldErrors.tiktok ? 'border-rose-500' : 'border-slate-200 dark:border-[#2B2363]'
                } text-slate-900 dark:text-white focus:outline-none focus:border-[#7958F5]`}
              />
              {fieldErrors.tiktok ? (
                <p className="text-[11px] text-rose-500">{fieldErrors.tiktok}</p>
              ) : tiktokInput.trim() ? (
                <p className="text-[10px] text-slate-400 font-mono truncate">
                  Preview: {normalizeSocialLink('tiktok', tiktokInput).url || 'Validating...'}
                </p>
              ) : null}
            </div>

            <div className="pt-3 border-t border-slate-200 dark:border-[#2B2363] flex items-center justify-end gap-2">
              <Button
                type="button"
                variant="ghost"
                size="sm"
                onClick={() => setIsModalOpen(false)}
                disabled={isSaving}
              >
                Cancel
              </Button>
              <Button
                type="submit"
                variant="primary"
                size="sm"
                isLoading={isSaving}
                leftIcon={<Check className="w-3.5 h-3.5" />}
              >
                Save Social Profiles
              </Button>
            </div>
          </form>
        </Modal>
      )}
    </section>
  );
};
