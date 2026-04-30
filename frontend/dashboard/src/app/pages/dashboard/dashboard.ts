import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { DashboardService } from '../../services/dashboard.service';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './dashboard.html'
})
export class DashboardComponent implements OnInit {

  data: any;

  constructor(
    private dashboardService: DashboardService,
    private cdr: ChangeDetectorRef
  ) {}

  ngOnInit(): void {
    this.dashboardService.getDashboard().subscribe({
      next: (res) => {
        console.log("Dados recebidos:", res);
        this.data = res;
        this.cdr.detectChanges(); // 👈 FORÇA ATUALIZAÇÃO
      },
      error: (err) => {
        console.error("Erro ao buscar dados:", err);
      }
    });
  }
}