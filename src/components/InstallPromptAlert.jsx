import  { useEffect, useState } from 'react';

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
    <div className='fixed top-5 sm:right-5 max-sm:left-1/2 max-sm:-translate-x-1/2 z-50 bg-white rounded-xl border border-gray-100 py-4 px-5 sm:max-w-[350px] w-[300px] flex flex-col gap-3'>
      <div className='flex flex-col gap-3'>
        <span className='text-gray-800 text-sm font-normal '>would you like installition aiaura app?</span>
        <div className='flex justify-between items-center'>
          <button className='bg-blue-400 text-white text-sm cursor-pointer px-3 py-2 rounded-lg' onClick={handleInstallClick}>
            install
          </button>
          <button className='bg-gray-300 border border-gray-100 text-gray-800 text-sm px-3 py-2 cursor-pointer rounded-lg' onClick={handleCancelClick}>
          cancle
          </button>
        </div>
      </div>
    </div>
  );
};



export default InstallPromptAlert;
