import { useState } from 'react';
import {
  SidebarProvider,
  SidebarTrigger,
} from '@/components/ui/sidebar';
import { Toaster } from '@/components/ui/sonner';
import { General } from '@/components/settings/General';
import { Sites } from '@/components/settings/Sites';
import { About } from '@/components/settings/About';
import { OptionsSidebar } from '@/components/settings/OptionsSidebar';

type MenuKey = 'general' | 'sites' | 'about';

export default function Options() {
  const [activeMenu, setActiveMenu] = useState<MenuKey>('general');

  const renderContent = () => {
    switch (activeMenu) {
      case 'general':
        return <General />;
      case 'sites':
        return <Sites />;
      case 'about':
        return <About />;
      default:
        return null;
    }
  };

  return (
    <SidebarProvider>
      <div className="flex min-h-screen w-full bg-slate-50">
        <OptionsSidebar activeMenu={activeMenu} onMenuChange={setActiveMenu} />
        <main className="flex-1 p-6">
          <div className="flex items-center justify-between mb-4">
            <SidebarTrigger />
          </div>
          {renderContent()}
        </main>
      </div>
      <Toaster position="top-right" />
    </SidebarProvider>
  );
}