import { useState, useEffect, useActionState } from 'react';
import { useFormStatus } from 'react-dom';
import { Button } from '@/components/ui/button';
import { Switch } from '@/components/ui/switch';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { toast } from 'sonner';
import { X, Plus, Save } from 'lucide-react';
import { useSites, type SiteConfig } from '@/lib/storage';
import { i18n } from '#i18n';

function AddButton() {
  const { pending } = useFormStatus();
  return (
    <Button type="submit" disabled={pending}>
      <Plus className="mr-1 h-4 w-4" />
      {pending ? i18n.t('adding') : i18n.t('add')}
    </Button>
  );
}

export function Sites() {
  const { sites: savedSites, updateSites } = useSites();
  const [localSites, setLocalSites] = useState<SiteConfig[]>([]);
  const [hasChanges, setHasChanges] = useState(false);

  useEffect(() => {
    setLocalSites(savedSites);
    setHasChanges(false);
  }, [savedSites]);

  const [, addAction] = useActionState(
    async (_: any, formData: FormData) => {
      const domain = formData.get('domain') as string;
      if (!domain?.trim()) {
        toast.error(i18n.t('domainRequired'));
        return { error: i18n.t('domainRequired') };
      }
      if (localSites.some((s) => s.domain === domain.trim())) {
        toast.error(i18n.t('domainExists'));
        return { error: i18n.t('domainExists') };
      }
      setLocalSites((prev) => [...prev, { domain: domain.trim(), enabled: true }]);
      setHasChanges(true);
      return { success: true };
    },
    null
  );

  const removeSite = (domain: string) => {
    setLocalSites(localSites.filter((s) => s.domain !== domain));
    setHasChanges(true);
  };

  const toggleSite = (domain: string, enabled: boolean) => {
    setLocalSites(
      localSites.map((s) => (s.domain === domain ? { ...s, enabled } : s))
    );
    setHasChanges(true);
  };

  const saveSites = async () => {
    await updateSites(localSites);
    setHasChanges(false);
    toast.success(i18n.t('sitesSaved'));
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle>{i18n.t('sitesTitle')}</CardTitle>
        <CardDescription>{i18n.t('sitesDescription')}</CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        <form action={addAction} className="flex gap-2">
          <input
            type="text"
            name="domain"
            placeholder={i18n.t('domainPlaceholder')}
            className="flex-1 border rounded px-3 py-2 text-sm"
          />
          <AddButton />
        </form>

        {localSites.length === 0 && (
          <p className="text-sm text-muted-foreground">{i18n.t('noSitesAdded')}</p>
        )}

        {localSites.map((site) => (
          <div key={site.domain} className="flex items-center justify-between border-b pb-2">
            <span className="font-mono text-sm">{site.domain}</span>
            <div className="flex items-center gap-3">
              <Switch
                checked={site.enabled}
                onCheckedChange={(checked) => toggleSite(site.domain, checked)}
              />
              <Button
                variant="destructive"
                size="sm"
                onClick={() => removeSite(site.domain)}
              >
                <X className="h-4 w-4" />
              </Button>
            </div>
          </div>
        ))}

        {hasChanges && (
          <Button
            onClick={saveSites}
            className="w-full bg-emerald-600 hover:bg-emerald-700 text-white"
          >
            <Save className="mr-2 h-4 w-4" />
            {i18n.t('saveChanges')}
          </Button>
        )}
      </CardContent>
    </Card>
  );
}