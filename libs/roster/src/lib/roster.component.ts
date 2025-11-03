import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { HttpClient } from '@angular/common/http';
import { RouterLink } from '@angular/router';

interface RosterUser {
  username: string;
  profileUrl: string;
  totalArticles: number;
  totalFavorites: number;
  firstArticleDate: string;
}

@Component({
  selector: 'cdt-roster',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './roster.component.html',
  styleUrls: ['./roster.component.scss'],
})
export class RosterComponent implements OnInit {
  roster: RosterUser[] = [];
  isLoading = true;

  constructor(private http: HttpClient) {}

  ngOnInit() {
    // ✅ Backend returns an array directly, not { roster: [...] }
    this.http.get<RosterUser[]>('/api/roster').subscribe({
      next: (res) => {
        this.roster = res ?? [];
        this.isLoading = false;
      },
      error: (err) => {
        console.error('API error:', err);
        this.isLoading = false;
      },
    });
  }
}