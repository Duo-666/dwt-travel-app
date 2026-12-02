import { useState } from 'react';

// Device API 3: Web Share.
// Opens the device's own share menu (messages, email, social apps...). If the
// browser has no share menu, the text is copied to the clipboard instead.
//
// Returns:
//   share({ title, text, files }) - must be called from a click, because browsers
//                                   only open the share menu after a user action
//   isSharing - true while the share menu is open
//   message   - what happened, or '' when there is nothing to say
function useShare() {
  const [isSharing, setIsSharing] = useState(false);
  const [message, setMessage] = useState('');

  async function share({ title, text, files = [] }) {
    setMessage('');

    if (navigator.share) {
      const data = { title, text };
      // Some browsers can share text but not files, so ask first
      if (files.length > 0 && navigator.canShare?.({ ...data, files })) {
        data.files = files;
      }

      setIsSharing(true);
      try {
        await navigator.share(data);
        return;
      } catch (error) {
        // AbortError: the user closed the share menu, which is not a problem
        if (error.name === 'AbortError') return;
        // Anything else: continue below and copy the text instead
      } finally {
        setIsSharing(false);
      }
    }

    try {
      await navigator.clipboard.writeText(text);
      setMessage('The share menu is not available here, so the text was copied. Paste it anywhere.');
    } catch {
      setMessage('This browser can neither share nor copy. Try the installed app on your phone.');
    }
  }

  return { share, isSharing, message };
}

export default useShare;
