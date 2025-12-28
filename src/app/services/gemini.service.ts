// import { Injectable } from '@angular/core';
// import { HttpClient, HttpHeaders } from '@angular/common/http';
// import { Observable } from 'rxjs';

// @Injectable({
//   providedIn: 'root',
// })
// export class GeminiService {
//   private apiUrl =
//     'https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent?key=AIzaSyCJ2mhd4xP3KcA0bqmZqsadJPQcrYm9eQg';

//   constructor(private http: HttpClient) {}

//   generate(prompt: string): Observable<any> {
//     const body = {
//       contents: [
//         {
//           parts: [{ text: prompt }],
//         },
//       ],
//     };

//     return this.http.post(this.apiUrl, body);
//   }
// }
