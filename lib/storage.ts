import { storage } from '#imports';
import { useState, useEffect, useCallback } from 'react';

export interface SiteConfig {
    domain: string;
    enabled: boolean;
}

export interface GlobalSettings {
    enabled: boolean;
}

const defaultGlobal: GlobalSettings = { enabled: true };
const defaultSites: SiteConfig[] = [];

const globalStorage = storage.defineItem<GlobalSettings>('local:global', {
    defaultValue: defaultGlobal,
});

const sitesStorage = storage.defineItem<SiteConfig[]>('local:sites', {
    defaultValue: defaultSites,
});

export function watchGlobal(callback: (global: GlobalSettings) => void) {
    return storage.watch<GlobalSettings>('local:global', (newValue) => {
        if (newValue) callback(newValue);
    });
}

export function watchSites(callback: (sites: SiteConfig[]) => void) {
    return storage.watch<SiteConfig[]>('local:sites', (newValue) => {
        if (newValue) callback(newValue);
    });
}

export function useGlobal() {
    const [global, setGlobal] = useState<GlobalSettings>(defaultGlobal);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        globalStorage.getValue().then(setGlobal).catch(() => { }).finally(() => setLoading(false));
        const unwatch = watchGlobal(setGlobal);
        return unwatch;
    }, []);

    const setEnabled = useCallback(async (enabled: boolean) => {
        const newGlobal = { enabled };
        setGlobal(newGlobal);
        await globalStorage.setValue(newGlobal);
    }, []);

    return { global, loading, setEnabled };
}

export function useSites() {
    const [sites, setSites] = useState<SiteConfig[]>(defaultSites);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        sitesStorage.getValue().then(setSites).catch(() => { }).finally(() => setLoading(false));
        const unwatch = watchSites(setSites);
        return unwatch;
    }, []);

    const updateSites = useCallback(async (newSites: SiteConfig[]) => {
        setSites(newSites);
        await sitesStorage.setValue(newSites);
    }, []);

    const addSite = useCallback(async (domain: string) => {
        if (sites.some(s => s.domain === domain)) {
            throw new Error('Domain already exists');
        }
        const newSites = [...sites, { domain, enabled: true }];
        await updateSites(newSites);
    }, [sites, updateSites]);

    const removeSite = useCallback(async (domain: string) => {
        const newSites = sites.filter(s => s.domain !== domain);
        await updateSites(newSites);
    }, [sites, updateSites]);

    const toggleSite = useCallback(async (domain: string, enabled: boolean) => {
        const newSites = sites.map(s =>
            s.domain === domain ? { ...s, enabled } : s
        );
        await updateSites(newSites);
    }, [sites, updateSites]);

    return { sites, loading, addSite, removeSite, toggleSite, updateSites };
}