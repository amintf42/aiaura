import React, { useEffect, useState } from 'react';

const InstallPromptAlert = () => {
  const [deferredPrompt, setDeferredPrompt] = useState(null);
  const [showPrompt, setShowPrompt] = useState(false);

  useEffect(() => {
    const handler = (e) => {
      e.preventDefault();
      setDeferredPrompt(e);
      setShowPrompt(true);
    };

    window.addEventListener('beforeinstallprompt', handler);

    return () => {
      window.removeEventListener('beforeinstallprompt', handler);
    };
  }, []);

  const handleInstallClick = async () => {
    if (!deferredPrompt) return;
    deferredPrompt.prompt();
    const { outcome } = await deferredPrompt.userChoice;
    console.log('User response:', outcome);
    setShowPrompt(false);
  };

  const handleCancelClick = () => {
    setShowPrompt(false);
  };

  if (!showPrompt) return null;

  return (
    <div style={styles.container}>
      <div style={styles.content}>
        <span style={styles.message}>نصب اپلیکیشن AIAURA روی دستگاه شما؟</span>
        <div style={styles.buttons}>
          <button style={styles.installButton} onClick={handleInstallClick}>
            نصب
          </button>
          <button style={styles.cancelButton} onClick={handleCancelClick}>
            ×
          </button>
        </div>
      </div>
    </div>
  );
};

const styles = {
  container: {
    position: 'fixed',
    bottom: 20,
    right: 20,
    zIndex: 1000,
    backgroundColor: '#fff',
    border: '1px solid #ccc',
    borderRadius: '12px',
    boxShadow: '0 4px 12px rgba(0,0,0,0.1)',
    padding: '16px 20px',
    maxWidth: '300px',
    display: 'flex',
    flexDirection: 'column',
    gap: '12px',
    fontFamily: 'inherit',
  },
  content: {
    display: 'flex',
    flexDirection: 'column',
    gap: '12px',
  },
  message: {
    fontSize: '16px',
    fontWeight: '500',
    direction: 'rtl',
    textAlign: 'right',
  },
  buttons: {
    display: 'flex',
    justifyContent: 'flex-end',
    gap: '8px',
  },
  installButton: {
    backgroundColor: '#1976d2',
    color: '#fff',
    border: 'none',
    padding: '6px 12px',
    borderRadius: '6px',
    cursor: 'pointer',
  },
  cancelButton: {
    backgroundColor: '#eee',
    color: '#333',
    border: 'none',
    padding: '6px 12px',
    borderRadius: '6px',
    cursor: 'pointer',
  },
};

export default InstallPromptAlert;
