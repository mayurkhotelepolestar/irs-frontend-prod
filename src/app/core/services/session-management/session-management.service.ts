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
    this.cookieService.put('sessionId', sessionId);
  }

  invalidateSessionId(): void {
    this.cookieService.remove('sessionId');
  }

  private generateRandomSessionId(): string {
    // Generate a random session identifier (e.g., using crypto.getRandomValues())
    return 'randomSessionId'; // Replace with actual random session identifier
  }
}
