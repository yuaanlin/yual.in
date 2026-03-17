import { Facebook, Linkedin, Share2, Link as LinkIcon } from 'react-feather';
import LineIcon from './LineIcon';
import { useEffect, useState } from 'react';

interface Props {
  url: string;
  title: string;
}

function XIcon({ size, color }: { size: number; color?: string }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill={color || 'currentColor'}
    >
      <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
    </svg>
  );
}

function ShareButtons({ url, title }: Props) {
  const [copied, setCopied] = useState(false);
  const [canShare, setCanShare] = useState(false);

  useEffect(() => {
    setCanShare(typeof navigator !== 'undefined' && !!navigator.share);
  }, []);

  const encodedUrl = encodeURIComponent(url);
  const encodedTitle = encodeURIComponent(title);

  const shareLinks = [
    {
      name: 'X',
      href: `https://twitter.com/intent/tweet?url=${encodedUrl}&text=${encodedTitle}`,
      icon: <XIcon size={16} color="#C9A7A7" />,
    },
    {
      name: 'Facebook',
      href: `https://www.facebook.com/sharer/sharer.php?u=${encodedUrl}`,
      icon: <Facebook size={16} color="#C9A7A7" />,
    },
    {
      name: 'LinkedIn',
      href: `https://www.linkedin.com/sharing/share-offsite/?url=${encodedUrl}`,
      icon: <Linkedin size={16} color="#C9A7A7" />,
    },
    {
      name: 'LINE',
      href: `https://social-plugins.line.me/lineit/share?url=${encodedUrl}`,
      icon: <LineIcon size={18} color="#C9A7A7" />,
    },
  ];

  async function handleCopyLink() {
    try {
      await navigator.clipboard.writeText(url);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // fallback for older browsers
      const textArea = document.createElement('textarea');
      textArea.value = url;
      document.body.appendChild(textArea);
      textArea.select();
      document.execCommand('copy');
      document.body.removeChild(textArea);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  }

  async function handleNativeShare() {
    if (navigator.share) {
      try {
        await navigator.share({ title, url });
      } catch {
        // user cancelled share
      }
    }
  }

  return (
    <div className="flex items-center gap-3">
      {shareLinks.map((link) => (
        <a
          key={link.name}
          href={link.href}
          target="_blank"
          rel="noopener noreferrer"
          title={`分享到 ${link.name}`}
          className="p-2 rounded-full hover:bg-zinc-100 transition"
          onClick={(e) => {
            e.preventDefault();
            window.open(link.href, '_blank', 'width=600,height=400');
          }}
        >
          {link.icon}
        </a>
      ))}
      <button
        onClick={handleCopyLink}
        title="複製連結"
        className="p-2 rounded-full hover:bg-zinc-100 transition"
      >
        <LinkIcon size={16} color={copied ? '#22c55e' : '#C9A7A7'} />
      </button>
      {canShare && (
        <button
          onClick={handleNativeShare}
          title="分享"
          className="p-2 rounded-full hover:bg-zinc-100 transition"
        >
          <Share2 size={16} color="#C9A7A7" />
        </button>
      )}
    </div>
  );
}

export default ShareButtons;
