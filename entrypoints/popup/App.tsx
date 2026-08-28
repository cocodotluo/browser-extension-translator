import { Switch } from '@/components/ui/switch';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Settings } from 'lucide-react';
import { useGlobal } from '@/lib/storage';
import { i18n } from '#i18n';

function App() {
  const { global, setEnabled } = useGlobal();

  return (
    <div className="w-72 bg-slate-50 p-4 space-y-4">
      <div className="flex items-center justify-between">
        <div>
          <span className="text-sm font-medium">{i18n.t('extension')}</span>
          <Badge variant={global.enabled ? 'default' : 'secondary'} className="ml-2">
            {global.enabled ? i18n.t('on') : i18n.t('off')}
          </Badge>
        </div>
        <Switch
          checked={global.enabled}
          onCheckedChange={setEnabled}
        />
      </div>

      <Button
        variant="outline"
        className="w-full"
        onClick={() => browser.runtime.openOptionsPage()}
      >
        <Settings className="mr-2 h-4 w-4" />
        {i18n.t('openSettings')}
      </Button>
    </div>
  );
}

export default App;