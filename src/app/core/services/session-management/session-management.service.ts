// session-management.service.ts

import { Injectable } from '@angular/core';
import { CookieService } from 'ngx-cookie';

@Injectable({
  providedIn: 'root'
})
export class SessionManagementService {
  constructor(private cookieService: CookieService) {}

  generateSessionId(): void {
    const sessionId = this.generateRandomSessionId();
    const cookieOptions = { secure: true, sameSite: 'Strict' };
    this.cookieService.put('sessionId', sessionId , cookieOptions);
  }

  invalidateSessionId(): void {
    this.cookieService.remove('sessionId');
  }

  private generateRandomSessionId(): string {
    // Generate a random session identifier (e.g., using crypto.getRandomValues())
    return 'randomSessionId'; // Replace with actual random session identifier
  }
}
