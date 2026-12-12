import { Component, OnInit } from '@angular/core';
import { PageEvent } from '@angular/material/paginator';
import { from, of, throwError } from 'rxjs';
import { concatMap, map, switchMap, toArray } from 'rxjs/operators';
import { AdminUser, ApiService } from '../../api.service';

@Component({
  selector: 'app-users',
  templateUrl: './users.component.html',
  styleUrls: ['./users.component.css']
})
export class UsersComponent implements OnInit {
  users: AdminUser[] = [];
  totalUsers = 0;
  searchTerm = '';
  pageIndex = 0;
  pageSize = 10;
  loading = false;
  errorMessage = '';
  warningMessage = '';

  constructor(private apiService: ApiService) {}

  get filteredUsers(): AdminUser[] {
    const query = this.searchTerm.trim().toLocaleLowerCase();
    if (!query) {
      return this.users;
    }

    return this.users.filter(user =>
      Object.values(user).some(value =>
        String(value ?? '').toLocaleLowerCase().includes(query)
      )
    );
  }

  get paginatedUsers(): AdminUser[] {
    const startIndex = this.pageIndex * this.pageSize;
    return this.filteredUsers.slice(startIndex, startIndex + this.pageSize);
  }

  ngOnInit(): void {
    this.loadUsers();
  }

  onPageChange(event: PageEvent): void {
    this.pageIndex = event.pageIndex;
    this.pageSize = event.pageSize;
  }

  onSearchChange(): void {
    this.pageIndex = 0;
  }

  loadUsers(): void {
    this.loading = true;
    this.errorMessage = '';
    this.warningMessage = '';

    this.apiService.getAllUsers(1, 100).pipe(
      switchMap(firstPage => {
        if (!firstPage?.success || !Array.isArray(firstPage.users)) {
          return throwError(() => new Error(firstPage?.message || 'The users response was invalid.'));
        }

        const remainingPages = Array.from(
          { length: Math.max(0, firstPage.total_pages - 1) },
          (_, index) => index + 2
        );

        if (remainingPages.length === 0) {
          return of([firstPage]);
        }

        return from(remainingPages).pipe(
          concatMap(page => this.apiService.getAllUsers(page, firstPage.limit)),
          toArray(),
          map(otherPages => [firstPage, ...otherPages])
        );
      }),
      map(pages => {
        const invalidPage = pages.find(page => !page?.success || !Array.isArray(page.users));
        if (invalidPage) {
          throw new Error(invalidPage.message || 'The users response was invalid.');
        }

        return {
          users: pages.reduce((users, page) => users.concat(page.users), [] as AdminUser[]),
          totalUsers: pages[0].total_users
        };
      })
    ).subscribe({
      next: result => {
        this.users = result.users;
        this.totalUsers = result.totalUsers;
        this.pageIndex = Math.min(
          this.pageIndex,
          Math.max(0, Math.ceil(this.filteredUsers.length / this.pageSize) - 1)
        );
        if (result.users.length !== result.totalUsers) {
          this.warningMessage = `The API reports ${result.totalUsers} users but returned ${result.users.length}.`;
        }
        this.loading = false;
      },
      error: (error) => {
        console.error('Unable to load users', error);
        this.users = [];
        this.totalUsers = 0;
        this.errorMessage = error?.error?.message || error?.message || 'Unable to load users. Please try again.';
        this.loading = false;
      }
    });
  }

  formatAddress(user: AdminUser): string {
    return [
      user.house_no,
      user.street_area,
      user.post_office,
      user.landmark,
      user.tehsil,
      user.district,
      user.state,
      user.country
    ]
      .filter(part => part !== null && part !== undefined && String(part).trim() !== '')
      .map(part => String(part).trim())
      .join(', ');
  }
}
