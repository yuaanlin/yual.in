import { useEffect, useState } from 'react';
import { Facebook, Linkedin, Link as LinkIcon, Check } from 'react-feather';
import LineIcon from './LineIcon';

interface Props {
  url: string;
  title: string;
}

function XIcon({ size }: { size: number }) {
  return <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor">
    <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
  </svg>;
}

function ShareButtons({ url, title }: Props) {
  const [copied, setCopied] = useState(false);
  const [canShare, setCanShare] = useState(false);

  useEffect(() => {
    setCanShare(typeof navigator !== 'undefined' && !!navigator.share);
  }, []);

  const encodedUrl = encodeURIComponent(url);
  const encodedTitle = encodeURIComponent(title);

  const shareLinks = {
    facebook: `https://www.facebook.com/sharer/sharer.php?u=${encodedUrl}`,
    x: `https://x.com/intent/tweet?url=${encodedUrl}&text=${encodedTitle}`,
    linkedin: `https://www.linkedin.com/sharing/share-offsite/?url=${encodedUrl}`,
    line: `https://social-plugins.line.me/lineit/share?url=${encodedUrl}`,
  };

  function handleCopyLink() {
    navigator.clipboard.writeText(url).then(() => {
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    });
  }

  function handleNativeShare() {
    if (navigator.share) {
      navigator.share({ title, url });
    }
  }

  const buttonClass =
    'w-10 h-10 flex items-center justify-center rounded-full ' +
    'bg-zinc-100 hover:bg-zinc-200 transition text-zinc-600 hover:text-zinc-800';

  return <div className="flex items-center gap-3 flex-wrap">
    <p className="text-sm font-bold opacity-60 mr-1">分享至</p>
    <a
      href={shareLinks.facebook}
      target="_blank"
      rel="noopener noreferrer"
      className={buttonClass}
      title="分享到 Facebook">
      <Facebook size={18} />
    </a>
    <a
      href={shareLinks.x}
      target="_blank"
      rel="noopener noreferrer"
      className={buttonClass}
      title="分享到 X">
      <XIcon size={16} />
    </a>
    <a
      href={shareLinks.line}
      target="_blank"
      rel="noopener noreferrer"
      className={buttonClass}
      title="分享到 LINE">
      <LineIcon color="currentColor" size={20} />
    </a>
    <a
      href={shareLinks.linkedin}
      target="_blank"
      rel="noopener noreferrer"
      className={buttonClass}
      title="分享到 LinkedIn">
      <Linkedin size={18} />
    </a>
    <button
      onClick={handleCopyLink}
      className={buttonClass}
      title="複製連結">
      {copied ? <Check size={18} /> : <LinkIcon size={18} />}
    </button>
    {canShare && <button
      onClick={handleNativeShare}
      className={buttonClass}
      title="更多分享選項">
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none"
        stroke="currentColor" strokeWidth="2" strokeLinecap="round"
        strokeLinejoin="round">
        <circle cx="18" cy="5" r="3" />
        <circle cx="6" cy="12" r="3" />
        <circle cx="18" cy="19" r="3" />
        <line x1="8.59" y1="13.51" x2="15.42" y2="17.49" />
        <line x1="15.41" y1="6.51" x2="8.59" y2="10.49" />
      </svg>
    </button>}
  </div>;
}

export default ShareButtons;
