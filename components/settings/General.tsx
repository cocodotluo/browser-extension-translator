import { Switch } from '@/components/ui/switch';
import { Badge } from '@/components/ui/badge';
import { Separator } from '@/components/ui/separator';
import {
    Tooltip,
    TooltipContent,
    TooltipTrigger,
} from '@/components/ui/tooltip';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { useGlobal } from '@/lib/storage';
import { i18n } from '#i18n';

export function General() {
    const { global, setEnabled } = useGlobal();

    return (
        <Card>
            <CardHeader>
                <CardTitle>{i18n.t('generalTitle')}</CardTitle>
                <CardDescription>{i18n.t('generalDescription')}</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
                <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                        <span className="font-medium">{i18n.t('extensionEnable')}</span>
                        <Badge variant={global.enabled ? 'default' : 'secondary'}>
                            {global.enabled ? i18n.t('enabled') : i18n.t('disabled')}
                        </Badge>
                    </div>
                    <Tooltip>
                        <TooltipTrigger>
                            <Switch checked={global.enabled} onCheckedChange={setEnabled} />
                        </TooltipTrigger>
                        <TooltipContent>
                            <p>{global.enabled ? i18n.t('disableExtension') : i18n.t('enableExtension')}</p>
                        </TooltipContent>
                    </Tooltip>
                </div>
                <Separator />
                <p className="text-sm text-muted-foreground">
                    {i18n.t('toggleDescription')}
                </p>
            </CardContent>
        </Card>
    );
}