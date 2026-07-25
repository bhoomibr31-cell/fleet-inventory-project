import { Component, OnInit } from '@angular/core';
import { HttpErrorResponse } from '@angular/common/http';
import { FormsModule } from '@angular/forms';
import { InventoryItem } from './models/inventory-item.model';
import { User } from './models/user.model';
import { AuthService } from './services/auth.service';
import { InventoryService } from './services/inventory.service';

@Component({
  selector: 'app-root',
  imports: [FormsModule],
  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class App implements OnInit {
  title = 'Fleet Inventory';
  currentUser: User | null = null;
  loginEmail = '';
  loginPassword = '';
  registerName = '';
  registerEmail = '';
  registerPassword = '';
  authLoading = false;
  authMessage = '';
  previewItems: InventoryItem[] = [];
  loading = false;
  errorMessage = '';

  constructor(
    private readonly authService: AuthService,
    private readonly inventoryService: InventoryService,
  ) {}

  ngOnInit(): void {
    this.authService.currentUser$.subscribe((user) => {
      this.currentUser = user;
      if (user) {
        this.authMessage = '';
      }
    });

    this.loadPreviewItems();
  }

  login(): void {
    if (!this.loginEmail || !this.loginPassword) {
      this.authMessage = 'Enter email and password to sign in.';
      return;
    }

    this.authLoading = true;
    this.authMessage = '';
    this.authService.login(this.loginEmail, this.loginPassword).subscribe({
      next: () => {
        this.authLoading = false;
        this.loadPreviewItems();
      },
      error: (err: HttpErrorResponse) => {
        this.authLoading = false;
        this.authMessage = err.error?.message || 'Login failed. Check your credentials.';
      },
    });
  }

  register(): void {
    if (!this.registerName || !this.registerEmail || !this.registerPassword) {
      this.authMessage = 'Enter name, email and password to register.';
      return;
    }

    this.authLoading = true;
    this.authMessage = '';
    this.authService
      .register(this.registerName, this.registerEmail, this.registerPassword)
      .subscribe({
        next: () => {
          this.authLoading = false;
          this.loadPreviewItems();
        },
        error: (err: HttpErrorResponse) => {
          this.authLoading = false;
          this.authMessage = err.error?.message || 'Registration failed.';
        },
      });
  }

  logout(): void {
    this.authService.logout();
    this.previewItems = [];
    this.errorMessage = 'Sign in to view inventory items.';
  }

  loadPreviewItems(): void {
    this.loading = true;
    this.errorMessage = '';

    this.inventoryService.getItems('', '', 1, 6).subscribe({
      next: (res) => {
        this.previewItems = res.items;
        this.loading = false;
      },
      error: (err: HttpErrorResponse) => {
        if (err.status === 401) {
          this.errorMessage = 'Sign in first. Inventory endpoints require authentication.';
        } else {
          this.errorMessage =
            err.error?.message || 'Could not load inventory from API. Check backend on port 5000.';
        }
        this.loading = false;
      },
    });
  }
}
