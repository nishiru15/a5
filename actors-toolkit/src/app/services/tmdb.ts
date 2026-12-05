import { Injectable, inject } from '@angular/core';
import { HttpClient, HttpHeaders, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';
import { TMDB_TOKEN } from '../tmdb-token';


export interface PersonResult{
    id: number;
    name:string;
    profile_path: string| null;
    known_for_department: string;
    known_for: {title ? : string; name ?:  string }[];
}

export interface PeopleResponse{
    page: number;
    total_pages: number;
    total_results: number;
    results: PersonResult[];
}

export interface PersonDetails{
    id: number;
    name: string;
    biography: string;
    birthday: string| null;
    deathday: string| null;
    place_of_birth: string | null;
    profile_path: string| null;
    known_for_department: string;
}

export interface Credit{
    id: number;
    credit_id: string;
    media_type: 'movie'| 'tv';
    title? : string;           
    name?: string;            
    character?: string;
    release_date? : string;    
    first_air_date? : string;  
}

export interface CreditsResponse{
    cast: Credit[];
}

@Injectable({providedIn: 'root' })

export class Tmdb{
    private http= inject(HttpClient);
    private baseUrl= 'https://api.themoviedb.org/3';
    private headers = new HttpHeaders({ Authorization: `Bearer ${TMDB_TOKEN}` });


    searchPeople(query : string,page = 1): Observable<PeopleResponse>{
        const params= new HttpParams()
        .set('query', query)
        .set('page',page)
        .set( 'include_adult', false);
        return this.http.get<PeopleResponse>(`${this.baseUrl}/search/person`, {headers: this.headers, params});
    }

    popularPeople(page = 1): Observable<PeopleResponse>{
        const params= new HttpParams().set('page', page);
        return this.http.get<PeopleResponse>(`${this.baseUrl}/person/popular`, {headers: this.headers, params});
    }

    getPerson(id: number): Observable<PersonDetails>{
        return this.http.get<PersonDetails>(`${this.baseUrl}/person/${id}`, {headers: this.headers});
    }

     getCredits(id: number): Observable<CreditsResponse>{
        return this.http.get<CreditsResponse>(`${this.baseUrl}/person/${id}/combined_credits`,{headers: this.headers});
    } 

    imageUrl(path: string| null, size ='w185'){
        return path ? `https://image.tmdb.org/t/p/${size}${path}` : '';
    }
}