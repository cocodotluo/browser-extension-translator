import { Button } from '@/components/ui/button';
import {
    Sidebar,
    SidebarContent,
    SidebarHeader,
    SidebarMenu,
    SidebarMenuItem,
} from '@/components/ui/sidebar';
import { Settings, Info, Globe } from 'lucide-react';
import { i18n } from '#i18n';

type MenuKey = 'general' | 'sites' | 'about';

interface OptionsSidebarProps {
    activeMenu: MenuKey;
    onMenuChange: (menu: MenuKey) => void;
}

export function OptionsSidebar({ activeMenu, onMenuChange }: OptionsSidebarProps) {
    return (
        <Sidebar collapsible="icon">
            <SidebarHeader />
            <SidebarContent>
                <SidebarMenu className="gap-2">
                    <SidebarMenuItem>
                        <Button
                            variant={activeMenu === 'general' ? 'secondary' : 'ghost'}
                            className="w-full justify-start px-4 py-3"
                            onClick={() => onMenuChange('general')}
                        >
                            <Settings className="mr-2 h-4 w-4" />
                            {i18n.t('menuGeneral')}
                        </Button>
                    </SidebarMenuItem>
                    <SidebarMenuItem>
                        <Button
                            variant={activeMenu === 'sites' ? 'secondary' : 'ghost'}
                            className="w-full justify-start px-4 py-3"
                            onClick={() => onMenuChange('sites')}
                        >
                            <Globe className="mr-2 h-4 w-4" />
                            {i18n.t('menuSites')}
                        </Button>
                    </SidebarMenuItem>
                    <SidebarMenuItem>
                        <Button
                            variant={activeMenu === 'about' ? 'secondary' : 'ghost'}
                            className="w-full justify-start px-4 py-3"
                            onClick={() => onMenuChange('about')}
                        >
                            <Info className="mr-2 h-4 w-4" />
                            {i18n.t('menuAbout')}
                        </Button>
                    </SidebarMenuItem>
                </SidebarMenu>
            </SidebarContent>
        </Sidebar>
    );
}