import { Injectable } from '@angular/core';
import {
  createUserWithEmailAndPassword,
  onAuthStateChanged,
  signInWithEmailAndPassword,
  signOut,
  updateProfile,
  User
} from 'firebase/auth';
import { BehaviorSubject } from 'rxjs';
import { environment } from '../../environments/environment';
import { firebaseAuth } from '../firebase';

@Injectable({ providedIn: 'root' })
export class AuthService {
  private readonly userSubject = new BehaviorSubject<User | null>(firebaseAuth.currentUser);
  private resolveInitialized: () => void = () => undefined;

  readonly user$ = this.userSubject.asObservable();
  readonly initialized = new Promise<void>((resolve) => {
    this.resolveInitialized = resolve;
  });

  constructor() {
    onAuthStateChanged(firebaseAuth, (user) => {
      this.userSubject.next(user);
      this.resolveInitialized();
    });
  }

  get currentUser(): User | null {
    return firebaseAuth.currentUser;
  }

  // Create the cloud authentication account, then save its non-secret profile in Firestore.
  async register(email: string, password: string, displayName: string): Promise<void> {
    const credential = await createUserWithEmailAndPassword(
      firebaseAuth,
      email.trim(),
      password
    );
    await updateProfile(credential.user, { displayName: displayName.trim() });
    this.userSubject.next(firebaseAuth.currentUser);
    await this.saveProfile(credential.user, displayName.trim());
  }

  // Sign in through Firebase Auth and ensure the user's profile document exists.
  async login(email: string, password: string): Promise<void> {
    const credential = await signInWithEmailAndPassword(
      firebaseAuth,
      email.trim(),
      password
    );
    this.userSubject.next(credential.user);
    await this.saveProfile(credential.user, credential.user.displayName || '');
  }

  async logout(): Promise<void> {
    await signOut(firebaseAuth);
    this.userSubject.next(null);
  }

  private async saveProfile(user: User, displayName: string): Promise<void> {
    const token = await user.getIdToken();
    const response = await fetch(environment.apiBaseUrl + '/auth/profile', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: 'Bearer ' + token
      },
      body: JSON.stringify({ displayName })
    });

    if (!response.ok) {
      throw new Error('Your account is signed in, but its RecoveryFit profile could not be saved. Check the API setup and try again.');
    }
  }
}
