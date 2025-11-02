import { Component, OnInit } from '@angular/core';
import { HttpClient } from '@angular/common/http';

interface RosterUser {
  username: string;
  profileUrl: string;
  totalArticles: number;
  totalFavorites: number;
  firstArticleDate: string;
}

@Component({
  selector: 'realworld-roster',
  templateUrl: './roster.component.html',
  styleUrls: [],
  providers: [],
  imports: [],
  standalone: true,
})
export class RosterComponent implements OnInit {
  roster: RosterUser[] = [];

  constructor(private http: HttpClient) {}

  ngOnInit() {
    this.http.get<{ roster: RosterUser[] }>('/api/roster').subscribe(data => this.roster = data.roster);
  }
}
