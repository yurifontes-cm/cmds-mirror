import {CmGlobalPathResult} from './models';

export const fetchGlobalPathData = async (clientId: string) => {
    try {
        const res = await fetch(`/cm-api/clients/${clientId}/search/global-paths/all`);

        if (!res.ok) {
            throw new Error(res.statusText);
        }

        const json = await res.json();

        return json.data as CmGlobalPathResult[];
    } catch (e) {
        console.log('e', e);
        return {};
    }
};
