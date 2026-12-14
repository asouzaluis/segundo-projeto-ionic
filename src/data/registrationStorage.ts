export interface Registration { 
    name: string;
    email: string;
    phone: string; 
} 

const STORAGE_KEY = 'registration';

export function getRegistrations(): Registration[] { 
    const data = localStorage.getItem(STORAGE_KEY);
    if (!data) return [];
    try { 
        return JSON.parse(data) as Registration[];
    } catch { 
        return []; 
    } 
} 

export function saveRegistration(registration: Registration): void { 
    const currentRegistrations = getRegistrations(); 
    const updatedRegistrations = [...currentRegistrations, registration]; 
    localStorage.setItem(STORAGE_KEY, JSON.stringify(updatedRegistrations)); 
}