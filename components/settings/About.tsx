import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { i18n } from '#i18n';
import packageJson from '@/package.json';

export function About() {
    return (
        <Card>
            <CardHeader>
                <CardTitle>{i18n.t('aboutTitle')}</CardTitle>
                <CardDescription>{i18n.t('aboutDescription')}</CardDescription>
            </CardHeader>
            <CardContent>
                <p>{i18n.t('aboutVersion', { version: packageJson.version })}</p>
            </CardContent>
        </Card>
    );
}