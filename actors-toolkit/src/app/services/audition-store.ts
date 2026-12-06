import { Injectable, signal } from '@angular/core';
export type AuditionStatus = 'Submitted'| 'Auditioned'| 'Callback'| 'Booked'| 'Not cast';
export type ProjectType = 'Film' | 'TV'| 'Theater'| 'Commercial'| 'Student film'| 'Other';

export interface Audition{
    id: string;
    role: string;
    project: string;
    type: ProjectType;
    date: string;            
    castingDirector: string;
    status: AuditionStatus;
    notes: string;
}
export const STATUSES: AuditionStatus[] = ['Submitted', 'Auditioned', 'Callback','Booked', 'Not cast'];
export const PROJECT_TYPES: ProjectType[] = ['Film', 'TV', 'Theater', 'Commercial', 'Student film', 'Other'];
const STORAGE_KEY = 'actors-toolkit.auditions';

@Injectable({providedIn:'root'})
export class AuditionStore {
    private readonly list= signal<Audition[]>(this.load());
    readonly auditions= this.list.asReadonly();

    add(data: Omit<Audition, 'id'>){
        this.save([...this.list(), { ...data, id: crypto.randomUUID()}]);
    }

    update(updated: Audition){
        this.save(this.list().map(a =>(a.id=== updated.id? updated:a)));
    }

    remove(id: string){
        this.save(this.list().filter(a=> a.id!== id));
    }    
    private save(newList: Audition[]){
        this.list.set(newList);
        try{
            localStorage.setItem(STORAGE_KEY, JSON.stringify(newList));
        } 
        catch{
            console.warn('Could not save auditions to local storage');
        }
    }
    private load(): Audition[]{
        try{
            const saved= localStorage.getItem(STORAGE_KEY);
            return (saved? JSON.parse(saved):[]);
        } 
        catch{
            return [];
        }
    }

}

